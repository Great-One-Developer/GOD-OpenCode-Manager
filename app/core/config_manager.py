
from __future__ import annotations

import json
import os
import tempfile

from pathlib import Path
from typing import Any, Optional

from app.core.backup_manager import BackupManager, BackupError
from app.core.opencode_detector import OpenCodeDetector


class ConfigError(Exception):
    """Raised when OpenCode configuration operations fail."""


class ConfigManager:

    def __init__(
        self,
        config_path: str | Path | None = None,
        backup_manager: Optional[BackupManager] = None
    ):
        self.config_path = (
            Path(config_path)
            if config_path
            else self._detect_config_path()
        )

        self.backup_manager = backup_manager or BackupManager()
        self._config: dict[str, Any] = {}

    # ------------------------------------------
    # Paths
    # ------------------------------------------

    @staticmethod
    def _detect_config_path() -> Path:
        detected = OpenCodeDetector.find_config()

        if detected:
            return Path(detected)

        appdata = os.environ.get("APPDATA")

        if appdata:
            return Path(appdata) / "opencode" / "opencode.json"

        return Path.home() / ".config" / "opencode" / "opencode.json"

    # ------------------------------------------
    # Configuration
    # ------------------------------------------

    def load(self) -> dict:
        if not self.config_path.exists():
            self._config = {}
            return self._config

        try:
            with self.config_path.open("r", encoding="utf-8") as file:
                data = json.load(file)

            self.validate(data)
            self._config = data

            return self._config

        except json.JSONDecodeError as exc:
            raise ConfigError(
                f"Invalid JSON configuration: {exc}"
            ) from exc

        except OSError as exc:
            raise ConfigError(
                f"Unable to read configuration: {exc}"
            ) from exc

    def validate(self, data: dict) -> bool:
        if not isinstance(data, dict):
            raise ConfigError(
                "Configuration must be a JSON object."
            )

        providers = data.get("provider", {})

        if not isinstance(providers, dict):
            raise ConfigError(
                "'provider' must be an object."
            )

        for provider_id, provider_data in providers.items():

            if not isinstance(provider_data, dict):
                raise ConfigError(
                    f"Provider '{provider_id}' must be an object."
                )

            options = provider_data.get("options", {})

            if not isinstance(options, dict):
                raise ConfigError(
                    f"Options of provider '{provider_id}' must be an object."
                )

            models = provider_data.get("models", {})

            if not isinstance(models, dict):
                raise ConfigError(
                    f"Models of provider '{provider_id}' must be an object."
                )

            for model_id, model_data in models.items():
                if not isinstance(model_data, dict):
                    raise ConfigError(
                        f"Model '{model_id}' must be an object."
                    )

        return True

    def save(self) -> Path:
        self.validate(self._config)

        self.config_path.parent.mkdir(
            parents=True,
            exist_ok=True
        )

        # Create a backup before replacing an existing config.
        if self.config_path.is_file():
            try:
                self.backup_manager.create_backup(
                    str(self.config_path)
                )
            except BackupError as exc:
                raise ConfigError(
                    f"Unable to create backup: {exc}"
                ) from exc

        temporary_path = None

        try:
            with tempfile.NamedTemporaryFile(
                mode="w",
                encoding="utf-8",
                suffix=".tmp",
                prefix="opencode-",
                dir=self.config_path.parent,
                delete=False
            ) as file:

                json.dump(
                    self._config,
                    file,
                    ensure_ascii=False,
                    indent=2
                )

                file.write("\n")
                temporary_path = Path(file.name)

            temporary_path.replace(self.config_path)

            return self.config_path

        except OSError as exc:
            if temporary_path and temporary_path.exists():
                temporary_path.unlink(missing_ok=True)

            raise ConfigError(
                f"Unable to save configuration: {exc}"
            ) from exc

    def get(self, key: str, default: Any = None) -> Any:
        return self._config.get(key, default)

    def set(self, key: str, value: Any) -> None:
        self._config[key] = value

    def replace_config(self, data: dict) -> None:
        self.validate(data)
        self._config = data.copy()

    def update_section(self, section: str, data: dict) -> None:
        if not isinstance(data, dict):
            raise ConfigError(
                f"Section '{section}' must be an object."
            )

        self._config[section] = data

    # ------------------------------------------
    # Providers
    # ------------------------------------------

    def get_providers(self) -> dict:
        return self._config.get("provider", {}) or {}

    def add_provider(
        self,
        provider_id: str,
        provider_config: dict
    ) -> None:

        providers = self.get_providers().copy()

        if provider_id in providers:
            raise ConfigError(
                f"Provider '{provider_id}' already exists."
            )

        providers[provider_id] = provider_config
        self._config["provider"] = providers

    def remove_provider(self, provider_id: str) -> bool:

        providers = self.get_providers().copy()

        if provider_id not in providers:
            return False

        del providers[provider_id]
        self._config["provider"] = providers

        selected_model = self._config.get("model", "")

        if isinstance(selected_model, str):
            if selected_model.startswith(provider_id + "/"):
                self._config.pop("model", None)

        return True

    # ------------------------------------------
    # MCP
    # ------------------------------------------

    def get_mcp_servers(self) -> dict:
        return self._config.get("mcp", {}) or {}

    def add_mcp_server(
        self,
        server_id: str,
        server_config: dict
    ) -> None:

        servers = self.get_mcp_servers().copy()

        if server_id in servers:
            raise ConfigError(
                f"MCP server '{server_id}' already exists."
            )

        servers[server_id] = server_config
        self._config["mcp"] = servers

    def remove_mcp_server(self, server_id: str) -> bool:

        servers = self.get_mcp_servers().copy()

        if server_id not in servers:
            return False

        del servers[server_id]
        self._config["mcp"] = servers

        return True
