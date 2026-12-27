
from __future__ import annotations

from typing import Any
from urllib.parse import urlparse


class MCPManager:
    """Manage local and remote MCP servers."""

    def __init__(self, config_manager):
        self.config = config_manager

    def _get_mcp_section(self) -> dict:
        return self.config.get("mcp", {}) or {}

    def list_servers(self) -> dict:
        return self._get_mcp_section().get("servers", {}) or {}

    def get_server(self, server_id: str) -> dict | None:
        return self.list_servers().get(server_id)

    def _save_servers(self, servers: dict) -> None:
        mcp_config = self._get_mcp_section()
        mcp_config["servers"] = servers
        self.config.update_section("mcp", mcp_config)

    @staticmethod
    def _validate_id(server_id: str) -> str:
        server_id = server_id.strip()
        if not server_id:
            raise ValueError("Server ID is required.")
        if len(server_id) > 64:
            raise ValueError("Server ID is too long.")
        return server_id

    def add_local_server(
        self,
        server_id: str,
        command: list[str],
        environment: dict[str, str] | None = None,
        cwd: str | None = None,
    ) -> dict:
        server_id = self._validate_id(server_id)

        if not isinstance(command, list) or not command:
            raise ValueError("Command must be a non-empty list.")

        if not all(isinstance(item, str) and item.strip() for item in command):
            raise ValueError("Every command item must be a non-empty string.")

        servers = self.list_servers()

        if server_id in servers:
            raise ValueError(f"MCP server '{server_id}' already exists.")

        server = {
            "type": "local",
            "command": command,
        }

        if environment:
            if not all(
                isinstance(k, str) and isinstance(v, str)
                for k, v in environment.items()
            ):
                raise ValueError("Environment values must be strings.")
            server["environment"] = environment

        if cwd:
            server["cwd"] = cwd

        servers[server_id] = server
        self._save_servers(servers)
        return server

    def add_remote_server(
        self,
        server_id: str,
        url: str,
        headers: dict[str, str] | None = None,
        oauth: bool | None = None,
    ) -> dict:
        server_id = self._validate_id(server_id)
        url = url.strip()

        parsed = urlparse(url)
        if parsed.scheme not in ("http", "https") or not parsed.netloc:
            raise ValueError("A valid HTTP or HTTPS URL is required.")

        servers = self.list_servers()

        if server_id in servers:
            raise ValueError(f"MCP server '{server_id}' already exists.")

        server = {
            "type": "remote",
            "url": url,
        }

        if headers:
            if not all(
                isinstance(k, str) and isinstance(v, str)
                for k, v in headers.items()
            ):
                raise ValueError("Headers must contain string values.")
            server["headers"] = headers

        if oauth is not None:
            server["oauth"] = oauth

        servers[server_id] = server
        self._save_servers(servers)
        return server

    def update_server(self, server_id: str, data: dict) -> dict:
        servers = self.list_servers()

        if server_id not in servers:
            raise KeyError(f"MCP server '{server_id}' not found.")

        current = servers[server_id]

        if "disabled" in data:
            current["disabled"] = bool(data["disabled"])

        if current.get("type") == "remote" and "url" in data:
            url = str(data["url"]).strip()
            parsed = urlparse(url)
            if parsed.scheme not in ("http", "https") or not parsed.netloc:
                raise ValueError("Invalid remote MCP URL.")
            current["url"] = url

        if current.get("type") == "local" and "command" in data:
            command = data["command"]
            if not isinstance(command, list) or not command:
                raise ValueError("Command must be a non-empty list.")
            current["command"] = command

        if "headers" in data:
            current["headers"] = data["headers"]

        if "environment" in data:
            current["environment"] = data["environment"]

        if "cwd" in data:
            current["cwd"] = data["cwd"]

        servers[server_id] = current
        self._save_servers(servers)
        return current

    def set_enabled(self, server_id: str, enabled: bool) -> dict:
        return self.update_server(server_id, {"disabled": not enabled})

    def remove_server(self, server_id: str) -> bool:
        servers = self.list_servers()

        if server_id not in servers:
            return False

        del servers[server_id]
        self._save_servers(servers)
        return True
