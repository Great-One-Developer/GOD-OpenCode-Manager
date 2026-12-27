
"""
GOD OpenCode Manager
Core Security Module
"""

import ctypes
import os
import platform
from ctypes import wintypes


class SecurityError(Exception):
    """Raised when a security operation fails."""


class WindowsDataProtection:
    """
    Encrypts and decrypts sensitive data using Windows DPAPI.

    Encrypted data is protected for the current Windows user.
    """

    @staticmethod
    def _require_windows():
        if platform.system() != "Windows":
            raise SecurityError("Windows DPAPI is only available on Windows.")

    @staticmethod
    def _transform(data: bytes, decrypt: bool = False) -> bytes:
        WindowsDataProtection._require_windows()

        if not isinstance(data, bytes):
            raise TypeError("Data must be bytes.")

        if not data:
            return b""

        class DATA_BLOB(ctypes.Structure):
            _fields_ = [
                ("cbData", wintypes.DWORD),
                ("pbData", ctypes.POINTER(ctypes.c_byte)),
            ]

        source_buffer = ctypes.create_string_buffer(data)

        source = DATA_BLOB(
            len(data),
            ctypes.cast(source_buffer, ctypes.POINTER(ctypes.c_byte))
        )

        destination = DATA_BLOB()

        crypt32 = ctypes.WinDLL("crypt32", use_last_error=True)
        kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)

        if decrypt:
            success = crypt32.CryptUnprotectData(
                ctypes.byref(source),
                None,
                None,
                None,
                None,
                0,
                ctypes.byref(destination)
            )
        else:
            success = crypt32.CryptProtectData(
                ctypes.byref(source),
                "GOD OpenCode Manager",
                None,
                None,
                None,
                0,
                ctypes.byref(destination)
            )

        if not success:
            raise SecurityError(
                f"Windows data protection failed: {ctypes.get_last_error()}"
            )

        try:
            return ctypes.string_at(
                destination.pbData,
                destination.cbData
            )
        finally:
            kernel32.LocalFree(destination.pbData)

    @classmethod
    def encrypt(cls, value: str) -> bytes:
        if not isinstance(value, str):
            raise TypeError("Value must be a string.")

        return cls._transform(value.encode("utf-8"))

    @classmethod
    def decrypt(cls, encrypted_data: bytes) -> str:
        return cls._transform(
            encrypted_data,
            decrypt=True
        ).decode("utf-8")


def protect_secret(value: str) -> str:
    """
    Encrypt a secret and return a Base64 representation.
    """
    import base64

    encrypted = WindowsDataProtection.encrypt(value)
    return base64.b64encode(encrypted).decode("ascii")


def reveal_secret(value: str) -> str:
    """
    Decode and decrypt a protected secret.
    """
    import base64

    try:
        encrypted = base64.b64decode(value, validate=True)
        return WindowsDataProtection.decrypt(encrypted)
    except Exception as exc:
        raise SecurityError("Unable to decrypt the stored secret.") from exc
