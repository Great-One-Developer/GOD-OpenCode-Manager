
"""
GOD OpenCode Manager
OpenCode Detection Module
"""

import os
import shutil
import subprocess
from pathlib import Path
from typing import Optional


class OpenCodeDetector:

    CONFIG_CANDIDATES = [
        Path.home() / ".config" / "opencode" / "opencode.json",
        Path(os.environ.get("APPDATA", "")) / "opencode" / "opencode.json",
        Path.home() / ".opencode" / "opencode.json",
    ]

    EXECUTABLE_NAMES = [
        "opencode.exe",
        "opencode.cmd",
        "opencode.bat",
        "opencode",
    ]

    @classmethod
    def find_executable(cls) -> Optional[Path]:
        """Find OpenCode executable through PATH."""

        for name in cls.EXECUTABLE_NAMES:
            result = shutil.which(name)

            if result:
                return Path(result).resolve()

        return None

    @classmethod
    def find_config(cls) -> Optional[Path]:
        """Find an existing OpenCode configuration file."""

        for path in cls.CONFIG_CANDIDATES:
            if path.is_file():
                return path

        return None

    @classmethod
    def get_config_directory(cls) -> Path:
        """Return the preferred global configuration directory."""

        existing = cls.find_config()

        if existing:
            return existing.parent

        return Path.home() / ".config" / "opencode"

    @classmethod
    def get_version(cls) -> Optional[str]:
        """Read installed OpenCode CLI version."""

        executable = cls.find_executable()

        if not executable:
            return None

        try:
            result = subprocess.run(
                [str(executable), "--version"],
                capture_output=True,
                text=True,
                timeout=10,
                check=False
            )

            if result.returncode == 0:
                return result.stdout.strip() or result.stderr.strip()

        except (OSError, subprocess.TimeoutExpired):
            pass

        return None

    @classmethod
    def detect(cls) -> dict:
        """Collect OpenCode installation information."""

        executable = cls.find_executable()
        config = cls.find_config()

        return {
            "installed": executable is not None,
            "executable": str(executable) if executable else None,
            "version": cls.get_version() if executable else None,
            "config_exists": config is not None,
            "config_path": str(config) if config else None,
            "config_directory": str(cls.get_config_directory()),
        }
