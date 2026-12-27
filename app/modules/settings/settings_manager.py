
from __future__ import annotations


class SettingsManager:
    """Manage selected general OpenCode configuration settings."""

    ALLOWED_SETTINGS = {
        "model",
        "default_agent",
        "small_model",
    }

    def __init__(self, config_manager):
        self.config = config_manager

    def get_all(self) -> dict:
        return {
            key: self.config.get(key)
            for key in self.ALLOWED_SETTINGS
        }

    def get(self, key: str):
        self._validate_key(key)
        return self.config.get(key)

    def set(self, key: str, value) -> None:
        self._validate_key(key)

        if value is not None:
            if not isinstance(value, str) or not value.strip():
                raise ValueError("Setting value must be a non-empty string.")

            value = value.strip()

        self.config.set(key, value)

    def reset(self, key: str) -> None:
        self._validate_key(key)
        self.config.remove(key)

    @classmethod
    def _validate_key(cls, key: str) -> None:
        if key not in cls.ALLOWED_SETTINGS:
            raise ValueError(f"Unsupported setting: {key}")
