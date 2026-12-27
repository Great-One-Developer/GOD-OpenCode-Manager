from __future__ import annotations

import re
import os

from typing import Any


class ProviderManager:
    """Manage OpenCode OpenAI-compatible providers."""

    PACKAGE = "@ai-sdk/openai-compatible"

    def __init__(self, config_manager):
        self.config = config_manager

    @staticmethod
    def _validate_provider_id(provider_id: str) -> str:
        provider_id = str(provider_id).strip().lower()

        if not re.fullmatch(r"[a-z0-9][a-z0-9_-]{1,48}", provider_id):
            raise ValueError("Invalid provider ID.")

        return provider_id

    @staticmethod
    def _validate_models(models: list | dict) -> dict:
        if isinstance(models, list):
            normalized = {}

            for item in models:
                if not isinstance(item, dict):
                    raise ValueError("Each model must be an object.")

                model_id = str(item.get("id", "")).strip()
                model_name = str(item.get("name", "")).strip()

                if not model_id:
                    raise ValueError("Model ID is required.")

                if model_id in normalized:
                    raise ValueError(
                        f"Duplicate model ID: {model_id}"
                    )

                normalized[model_id] = {
                    "name": model_name or model_id
                }

            models = normalized

        if not isinstance(models, dict) or not models:
            raise ValueError("At least one model is required.")

        result = {}

        for model_id, model_data in models.items():
            model_id = str(model_id).strip()

            if not model_id:
                raise ValueError("Model ID cannot be empty.")

            if isinstance(model_data, str):
                model_name = model_data.strip()
            elif isinstance(model_data, dict):
                model_name = str(
                    model_data.get("name", model_id)
                ).strip()
            else:
                raise ValueError(
                    f"Invalid configuration for model '{model_id}'."
                )

            result[model_id] = {
                "name": model_name or model_id
            }

        return result

    @staticmethod
    def _validate_base_url(base_url: str) -> str:
        base_url = str(base_url).strip().rstrip("/")

        if not base_url.startswith(("https://", "http://")):
            raise ValueError("Base URL must start with HTTP or HTTPS.")

        return base_url

    @staticmethod
    def _resolve_api_key(data: dict) -> str:
        api_key = str(data.get("api_key", "")).strip()

        if api_key:
            return api_key

        env_name = str(data.get("api_key_env", "")).strip()

        if env_name:
            if not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", env_name):
                raise ValueError("Invalid environment variable name.")

            return os.environ.get(env_name, "")

        return ""

    def list_providers(self) -> dict:
        return self.config.get_providers()

    def get_provider(self, provider_id: str) -> dict | None:
        return self.list_providers().get(provider_id)

    def add_provider(self, provider_id: str, data: dict) -> dict:
        provider_id = self._validate_provider_id(provider_id)

        if not isinstance(data, dict):
            raise ValueError("Provider data must be an object.")

        name = str(data.get("name", "")).strip()
        base_url = self._validate_base_url(data.get("base_url", ""))
        models = self._validate_models(data.get("models", []))
        api_key = self._resolve_api_key(data)

        if not name:
            raise ValueError("Provider name is required.")

        if provider_id in self.list_providers():
            raise ValueError(
                f"Provider '{provider_id}' already exists."
            )

        provider = {
            "npm": self.PACKAGE,
            "name": name,
            "options": {
                "baseURL": base_url
            },
            "models": models
        }

        if api_key:
            provider["options"]["apiKey"] = api_key

        self.config.add_provider(provider_id, provider)

        return provider

    def update_provider(self, provider_id: str, data: dict) -> dict:
        provider_id = self._validate_provider_id(provider_id)

        providers = self.list_providers().copy()

        if provider_id not in providers:
            raise KeyError(
                f"Provider '{provider_id}' not found."
            )

        current = providers[provider_id].copy()
        options = current.get("options", {}).copy()

        if "name" in data:
            name = str(data["name"]).strip()

            if not name:
                raise ValueError("Provider name is required.")

            current["name"] = name

        if "base_url" in data:
            options["baseURL"] = self._validate_base_url(
                data["base_url"]
            )

        if "api_key" in data:
            api_key = str(data["api_key"]).strip()

            if api_key:
                options["apiKey"] = api_key

        elif "api_key_env" in data:
            env_name = str(data["api_key_env"]).strip()

            if env_name:
                if not re.fullmatch(
                    r"[A-Za-z_][A-Za-z0-9_]*",
                    env_name
                ):
                    raise ValueError(
                        "Invalid environment variable name."
                    )

                env_value = os.environ.get(env_name)

                if env_value:
                    options["apiKey"] = env_value

        if "models" in data:
            current["models"] = self._validate_models(
                data["models"]
            )

        current["options"] = options
        current["npm"] = self.PACKAGE

        providers[provider_id] = current
        self.config.update_section("provider", providers)

        return current

    def remove_provider(self, provider_id: str) -> bool:
        provider_id = self._validate_provider_id(provider_id)
        return self.config.remove_provider(provider_id)