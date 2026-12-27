
"""
GOD OpenCode Manager
Main Application Entry Point
"""

from __future__ import annotations

# import logging
# import sys
# from pathlib import Path
# import time
# import webview
# import ctypes
# from ctypes import wintypes
import logging
import sys
import time
import ctypes

from pathlib import Path
from ctypes import wintypes

import webview

# --------------------------------------------------
# Project Paths
# --------------------------------------------------

if getattr(sys, "frozen", False):
    PROJECT_ROOT = Path(sys._MEIPASS)
else:
    PROJECT_ROOT = Path(__file__).resolve().parent.parent

APP_DIR = PROJECT_ROOT / "app"

FRONTEND_DIR = PROJECT_ROOT / "frontend"
FRONTEND_ENTRY = FRONTEND_DIR / "index.html"

RESOURCES_DIR = PROJECT_ROOT / "resources"

APP_ICON = RESOURCES_DIR / "icons" / "app.ico"

APP_BACKGROUND = (
    RESOURCES_DIR / "images" / "backgrounds" / "app-background.png"
)
# --------------------------------------------------
# Application Imports
# --------------------------------------------------

from app.core.backup_manager import BackupManager
from app.core.config_manager import ConfigManager
from app.core.opencode_detector import OpenCodeDetector
from app.api.bridge import ApiBridge
# from core.backup_manager import BackupManager
# from core.config_manager import ConfigManager
# from core.opencode_detector import OpenCodeDetector
# from api.bridge import ApiBridge


# --------------------------------------------------
# Application Configuration
# --------------------------------------------------

APP_NAME = "GOD OpenCode Manager"
APP_VERSION = "1.0.0"

WINDOW_WIDTH = 1280
WINDOW_HEIGHT = 820

MIN_WINDOW_WIDTH = 960
MIN_WINDOW_HEIGHT = 640

DEBUG = False


# --------------------------------------------------
# Logging
# --------------------------------------------------

logging.basicConfig(
    level=logging.DEBUG if DEBUG else logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
)

logger = logging.getLogger(APP_NAME)


# --------------------------------------------------
# Application Initialization
# --------------------------------------------------

def initialize_application() -> ApiBridge:
    """
    Initialize application services and return the API bridge.
    """

    logger.info("Initializing %s...", APP_NAME)

    # Detect OpenCode configuration.
    config_path = OpenCodeDetector.find_config()

    if config_path:
        logger.info("OpenCode configuration found: %s", config_path)
    else:
        logger.warning(
            "OpenCode configuration was not found. "
            "The application will use its default configuration path."
        )

    # Create a shared backup manager.
    backup_manager = BackupManager()

    # Initialize configuration manager.
    config_manager = ConfigManager(
        config_path=str(config_path) if config_path else None,
        backup_manager=backup_manager,
    )

    # Load current configuration.
    config_manager.load()

    # Create the frontend/backend communication bridge.
    bridge = ApiBridge(
        config_manager=config_manager,
        backup_manager=backup_manager,
    )

    logger.info("Application services initialized successfully.")

    return bridge


# --------------------------------------------------
# Frontend Validation
# --------------------------------------------------

def validate_frontend() -> None:
    """
    Ensure the frontend entry point exists.
    """

    if not FRONTEND_ENTRY.is_file():
        raise FileNotFoundError(
            f"Frontend entry point not found: {FRONTEND_ENTRY}"
        )

# --------------------------------------------------
# Windows Icon Management
# --------------------------------------------------

_icon_handles = []

def apply_windows_icon(hwnd: int) -> None:
    """
    Apply separate high-quality icons for the Windows
    title bar and taskbar.
    """

    if sys.platform != "win32":
        return

    user32 = ctypes.windll.user32

    # Windows API constants
    IMAGE_ICON = 1
    LR_LOADFROMFILE = 0x0010

    WM_SETICON = 0x0080
    ICON_SMALL = 0
    ICON_BIG = 1

    # Define correct Windows API types.
    user32.LoadImageW.restype = wintypes.HANDLE
    user32.LoadImageW.argtypes = [
        wintypes.HINSTANCE,
        wintypes.LPCWSTR,
        wintypes.UINT,
        ctypes.c_int,
        ctypes.c_int,
        wintypes.UINT,
    ]

    user32.SendMessageW.restype = ctypes.c_ssize_t
    user32.SendMessageW.argtypes = [
        wintypes.HWND,
        wintypes.UINT,
        ctypes.c_size_t,
        ctypes.c_ssize_t,
    ]

    # Load separate icon sizes.
    icon_small = user32.LoadImageW(
        None,
        str(APP_ICON.resolve()),
        IMAGE_ICON,
        16,
        16,
        LR_LOADFROMFILE,
    )

    icon_big = user32.LoadImageW(
        None,
        str(APP_ICON.resolve()),
        IMAGE_ICON,
        32,
        32,
        LR_LOADFROMFILE,
    )

    if not icon_small or not icon_big:
        raise ctypes.WinError(ctypes.get_last_error())

    # Keep handles alive during application lifetime.
    _icon_handles.extend([icon_small, icon_big])

    # Apply icons independently.
    user32.SendMessageW(
        hwnd,
        WM_SETICON,
        ICON_SMALL,
        icon_small,
    )

    user32.SendMessageW(
        hwnd,
        WM_SETICON,
        ICON_BIG,
        icon_big,
    )

    logger.info("Windows application icons applied successfully.")
# --------------------------------------------------
# Main Window
# --------------------------------------------------

def create_main_window(bridge: ApiBridge) -> None:
    """
    Create and display the main application window.
    """

    logger.info("Creating application window...")

    if not APP_ICON.is_file():
        raise FileNotFoundError(
            f"Application icon not found: {APP_ICON}"
        )

    if sys.platform == "win32":
        ctypes.windll.shell32.SetCurrentProcessExplicitAppUserModelID(
            "GOD.OpenCodeManager.1"
        )

    webview.create_window(
        title=APP_NAME,
        url=FRONTEND_ENTRY.as_uri(),
        js_api=bridge,
        width=WINDOW_WIDTH,
        height=WINDOW_HEIGHT,
        min_size=(MIN_WINDOW_WIDTH, MIN_WINDOW_HEIGHT),
        resizable=True,
        background_color="#080719",
    )

    if sys.platform == "win32":

        def set_window_icon():
            try:
                user32 = ctypes.windll.user32

                user32.FindWindowW.restype = wintypes.HWND
                user32.FindWindowW.argtypes = [
                    wintypes.LPCWSTR,
                    wintypes.LPCWSTR,
                ]

                hwnd = None

                for _ in range(50):
                    hwnd = user32.FindWindowW(
                        None,
                        APP_NAME,
                    )

                    if hwnd:
                        break

                    time.sleep(0.1)

                if not hwnd:
                    raise RuntimeError(
                        "Application window handle not found."
                    )

                apply_windows_icon(hwnd)

            except Exception:
                logger.exception(
                    "Failed to set application icon."
                )

        webview.start(
            func=set_window_icon,
            debug=DEBUG,
        )

    else:
        webview.start(debug=DEBUG)
# --------------------------------------------------
# Application Entry Point
# --------------------------------------------------

def main() -> int:
    """
    Start GOD OpenCode Manager.
    """

    try:
        logger.info("Starting %s v%s", APP_NAME, APP_VERSION)

        validate_frontend()

        bridge = initialize_application()

        create_main_window(bridge)

        logger.info("Application closed.")

        return 0

    except Exception:
        logger.exception("Application startup failed.")
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
