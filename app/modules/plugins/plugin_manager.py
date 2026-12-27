
from __future__ import annotations

from typing import Any


class PluginManager:
    """Manage OpenCode plugins."""

    def __init__(self, config_manager):
        self.config = config_manager

    def list_plugins(self) -> list:
        plugins = self.config.get("plugins", []) or []

        if not isinstance(plugins, list):
            raise ValueError("OpenCode plugins configuration must be a list.")

        return plugins

    def add_plugin(self, package: str) -> list:
        package = package.strip()

        if not package:
            raise ValueError("Plugin package or path is required.")

        plugins = self.list_plugins()

        if package in plugins:
            raise ValueError("Plugin is already registered.")

        plugins.append(package)
        self.config.set("plugins", plugins)

        return plugins

    def add_plugin_with_options(
        self,
        package: str,
        options: dict[str, Any],
    ) -> list:
        package = package.strip()

        if not package:
            raise ValueError("Plugin package or path is required.")

        if not isinstance(options, dict):
            raise ValueError("Plugin options must be a dictionary.")

        plugins = self.list_plugins()

        entry = {
            "package": package,
            "options": options,
        }

        if entry in plugins:
            raise ValueError("Plugin is already registered.")

        plugins.append(entry)
        self.config.set("plugins", plugins)

        return plugins

    def disable_plugin(self, plugin_id: str) -> list:
        plugin_id = plugin_id.strip()

        if not plugin_id:
            raise ValueError("Plugin ID is required.")

        directive = f"-{plugin_id}"
        plugins = self.list_plugins()

        if directive not in plugins:
            plugins.append(directive)
            self.config.set("plugins", plugins)

        return plugins

    def enable_plugin(self, plugin_id: str) -> list:
        plugin_id = plugin_id.strip()

        if not plugin_id:
            raise ValueError("Plugin ID is required.")

        directive = f"-{plugin_id}"
        plugins = self.list_plugins()

        plugins = [item for item in plugins if item != directive]

        # Re-adding the package is not required for every plugin.
        self.config.set("plugins", plugins)
        return plugins

    def remove_plugin(self, package: str) -> bool:
        plugins = self.list_plugins()

        updated = [
            item for item in plugins
            if not (
                item == package
                or (
                    isinstance(item, dict)
                    and item.get("package") == package
                )
            )
        ]

        if len(updated) == len(plugins):
            return False

        self.config.set("plugins", updated)
        return True
