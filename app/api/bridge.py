"""
GOD OpenCode Manager
API Bridge

Connects the JavaScript frontend to the Python backend.
"""

from typing import Optional
from app.modules.plugins.plugin_manager import PluginManager
from app.core.config_manager import ConfigManager, ConfigError
from app.core.opencode_detector import OpenCodeDetector
from app.core.backup_manager import BackupManager
from app.modules.providers.provider_manager import ProviderManager
import os
from pathlib import Path
import webview

class BridgeError(Exception):
    """Raised when a bridge operation fails."""


class ApiBridge:

    def __init__(
        self,
        config_manager: Optional[ConfigManager] = None,
        backup_manager: Optional[BackupManager] = None
    ):
        self.config = config_manager or ConfigManager()
        self.backups = backup_manager or BackupManager()
        self.providers = ProviderManager(self.config)
        self.plugins = PluginManager(self.config)

    # ------------------------------------------
    # Helpers
    # ------------------------------------------

    def _load_config(self):
        try:
            self.config.load()
        except ConfigError as exc:
            raise BridgeError(str(exc)) from exc

    @staticmethod
    def _normalize_provider_payload(
        provider_id,
        provider_config=None
    ):
        if isinstance(provider_id, dict):
            payload = provider_id.copy()

            provider_id = payload.pop("provider_id", None)

            if not provider_id:
                raise BridgeError("Provider ID is required.")

            return provider_id, payload

        if not provider_id:
            raise BridgeError("Provider ID is required.")

        if not isinstance(provider_config, dict):
            raise BridgeError("Provider configuration is required.")

        return provider_id, provider_config

    # ------------------------------------------
    # Application
    # ------------------------------------------

    def get_app_info(self) -> dict:
        return {
            "name": "GOD OpenCode Manager",
            "version": "1.0.0",
            "opencode": OpenCodeDetector.detect()
        }

    # ------------------------------------------
    # Configuration
    # ------------------------------------------

    def get_config(self) -> dict:
        self._load_config()
        return self.config._config.copy()

    def save_config(self, data: dict) -> dict:
        try:
            self.config.replace_config(data)
            path = self.config.save()

            return {
                "success": True,
                "path": str(path)
            }

        except ConfigError as exc:
            raise BridgeError(str(exc)) from exc

    # ------------------------------------------
    # Providers
    # ------------------------------------------

    def get_providers(self) -> dict:
        self._load_config()
        return self.providers.list_providers()

    def get_provider(self, provider_id: str) -> dict:
        self._load_config()

        provider = self.providers.get_provider(provider_id)

        if provider is None:
            raise BridgeError("Provider not found.")

        return provider

    def add_provider(
        self,
        provider_id,
        provider_config=None
    ) -> dict:

        try:
            provider_id, provider_config = (
                self._normalize_provider_payload(
                    provider_id,
                    provider_config
                )
            )

            self._load_config()

            provider = self.providers.add_provider(
                provider_id,
                provider_config
            )

            path = self.config.save()

            return {
                "success": True,
                "provider_id": provider_id,
                "provider": provider,
                "path": str(path)
            }

        except (ConfigError, ValueError, KeyError) as exc:
            raise BridgeError(str(exc)) from exc

    def update_provider(
        self,
        provider_id: str,
        data: dict
    ) -> dict:

        try:
            self._load_config()

            provider = self.providers.update_provider(
                provider_id,
                data
            )

            path = self.config.save()

            return {
                "success": True,
                "provider_id": provider_id,
                "provider": provider,
                "path": str(path)
            }

        except (ConfigError, ValueError, KeyError) as exc:
            raise BridgeError(str(exc)) from exc

    def remove_provider(self, provider_id: str) -> dict:

        try:
            self._load_config()

            if not self.providers.remove_provider(provider_id):
                raise BridgeError("Provider not found.")

            path = self.config.save()

            return {
                "success": True,
                "path": str(path)
            }

        except ConfigError as exc:
            raise BridgeError(str(exc)) from exc

    # ------------------------------------------
    # MCP
    # ------------------------------------------

    def get_mcp_servers(self) -> dict:
        self._load_config()
        return self.config.get_mcp_servers()

    def add_mcp_server(
        self,
        server_id: str,
        server_config: dict
    ) -> dict:

        try:
            self._load_config()

            self.config.add_mcp_server(
                server_id,
                server_config
            )

            path = self.config.save()

            return {
                "success": True,
                "path": str(path)
            }

        except ConfigError as exc:
            raise BridgeError(str(exc)) from exc

    def remove_mcp_server(self, server_id: str) -> dict:

        try:
            self._load_config()

            if not self.config.remove_mcp_server(server_id):
                raise BridgeError("MCP server not found.")

            path = self.config.save()

            return {
                "success": True,
                "path": str(path)
            }

        except ConfigError as exc:
            raise BridgeError(str(exc)) from exc

    # ------------------------------------------
    # Plugins
    # ------------------------------------------

    def get_plugins(self) -> list:
        self._load_config()
        return self.plugins.list_plugins()
    def add_plugin(self, package: str) -> dict:
        try:
            self._load_config()

            plugins = self.plugins.add_plugin(package)
            path = self.config.save()

            return {
                "success": True,
                "plugins": plugins,
                "path": str(path)
            }

        except (ConfigError, ValueError) as exc:
            raise BridgeError(str(exc)) from exc
    def remove_plugin(self, package: str) -> dict:
        try:
            self._load_config()

            if not self.plugins.remove_plugin(package):
                raise BridgeError("Plugin not found.")

            path = self.config.save()

            return {
                "success": True,
                "plugins": self.plugins.list_plugins(),
                "path": str(path)
            }

        except (ConfigError, ValueError) as exc:
            raise BridgeError(str(exc)) from exc
    def select_plugin_folder(self):
        try:
            result = webview.windows[0].create_file_dialog(
                webview.FOLDER_DIALOG,
                allow_multiple=False
            )

            if not result:
                return None

            return str(result[0])

        except Exception as exc:
            raise BridgeError(
                f"Could not select plugin folder: {exc}"
            ) from exc

    def open_plugin_folder(self):
        try:
            plugin_dir = (
                Path.home()
                / ".config"
                / "opencode"
                / "plugins"
            )

            plugin_dir.mkdir(parents=True, exist_ok=True)
            os.startfile(str(plugin_dir))

            return {
                "success": True,
                "path": str(plugin_dir)
            }

        except Exception as exc:
            raise BridgeError(
                f"Could not open plugin folder: {exc}"
            ) from exc
    # ------------------------------------------
    # Backups
    # ------------------------------------------

    def get_backups(self) -> list:
        return [
            {
                "name": path.name,
                "path": str(path)
            }
            for path in self.backups.list_backups()
        ]