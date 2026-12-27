
"""
GOD OpenCode Manager
Backup Management Module
"""

import shutil
from datetime import datetime
from pathlib import Path
from typing import Optional


class BackupError(Exception):
    """Raised when a backup operation fails."""


class BackupManager:

    def __init__(self, backup_directory: Optional[str] = None):

        if backup_directory:
            self.backup_directory = Path(backup_directory)
        else:
            self.backup_directory = (
                Path.home()
                / ".god-opencode-manager"
                / "backups"
            )

        self.backup_directory.mkdir(
            parents=True,
            exist_ok=True
        )

    def create_backup(self, source_path: str) -> Path:
        """Create a timestamped backup of a configuration file."""

        source = Path(source_path)

        if not source.is_file():
            raise BackupError(
                f"Configuration file not found: {source}"
            )

        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S_%f")

        backup_name = f"{source.stem}_{timestamp}{source.suffix}.bak"
        destination = self.backup_directory / backup_name

        try:
            shutil.copy2(source, destination)
        except OSError as exc:
            raise BackupError(
                f"Could not create backup: {exc}"
            ) from exc

        return destination

    def list_backups(self) -> list[Path]:
        """Return available backups, newest first."""

        if not self.backup_directory.exists():
            return []

        return sorted(
            self.backup_directory.glob("*.bak"),
            key=lambda path: path.stat().st_mtime,
            reverse=True
        )

    def restore_backup(
        self,
        backup_path: str,
        destination_path: str
    ) -> Path:
        """Restore a backup to the specified destination."""

        backup = Path(backup_path)
        destination = Path(destination_path)

        if not backup.is_file():
            raise BackupError("Backup file does not exist.")

        if backup.suffix != ".bak":
            raise BackupError("Invalid backup file extension.")

        if not backup.resolve().is_relative_to(
            self.backup_directory.resolve()
        ):
            raise BackupError("Backup is outside the backup directory.")

        destination.parent.mkdir(
            parents=True,
            exist_ok=True
        )

        try:
            temporary = destination.with_name(
                destination.name + ".restore.tmp"
            )

            shutil.copy2(backup, temporary)
            temporary.replace(destination)

        except OSError as exc:
            raise BackupError(
                f"Could not restore backup: {exc}"
            ) from exc

        return destination
