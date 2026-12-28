# GOD OpenCode Manager

A desktop application for managing OpenCode configurations, providers, MCP servers, plugins, and application settings through a unified graphical interface.

**GOD OpenCode Manager (GOD OCM)** is a Windows desktop application developed by Great One Developer (GOD) to make OpenCode environment management easier and more accessible.

---

## Features

- **Provider Management:** Manage AI providers and their configuration.
- **MCP Management:** Manage Model Context Protocol server configurations.
- **Plugin Management:** Manage OpenCode plugins.
- **Settings Management:** Access and manage application settings.
- **Configuration Backup:** Create and restore configuration backups.
- **Secure Storage:** Protect sensitive configuration values using Windows security capabilities.
- **Bilingual Interface:** English and Persian interface support.
- **Desktop Interface:** A graphical interface built with HTML, CSS, and JavaScript.

---

## Requirements

### For Windows Users

To use the packaged desktop application:

- Windows 10 or later.
- OpenCode CLI installed on your system.
- OpenCode CLI should be accessible through your system PATH.

**Python is not required** to run the packaged Windows executable.

OpenCode CLI is a separate prerequisite and must be installed by the user.

Official OpenCode installation guide:

https://opencode.ai/docs/

### For Developers

To run the application from source:

- Windows 10 or later.
- Python 3.12 or later.
- OpenCode CLI installed for testing OpenCode integration.
---

## License

GOD OpenCode Manager is proprietary software. Its product-specific terms are defined in the [LICENSE](LICENSE) file and governed by the GOD Software Access License (GOD-SAL), Version 1.1. Public availability of the source code does not grant unrestricted reuse, redistribution, or modification rights.

Third-party components remain subject to their respective licenses. See [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt) for the dependency inventory and distribution qualifications.

---

## Download and Installation

### Option 1: Download the Windows Executable

1. Open the [Releases](https://github.com/Great-One-Developer/GOD-OpenCode-Manager/releases) page.
2. Download `GOD_OCM.exe`.
3. Make sure OpenCode CLI is installed.
4. Run `GOD_OCM.exe`.

No separate Python installation is required.

### Option 2: Download the ZIP Package

1. Open the [Releases](https://github.com/Great-One-Developer/GOD-OpenCode-Manager/releases) page.
2. Download `GOD_OCM.zip`.
3. Extract the archive.
4. Run the application executable.
5. Make sure OpenCode CLI is installed on your system.

---

## Running from Source

Clone the repository:

```bash
git clone https://github.com/Great-One-Developer/GOD-OpenCode-Manager.git
cd GOD-OpenCode-Manager
```

Create and activate a virtual environment:

```bash
python -m venv .venv
```

On Windows:

```bash
.venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the application:

```bash
python app/main.py
```

---

## Project Structure

```text
GOD-OpenCode-Manager/
│
├── app/
│   ├── api/
│   ├── core/
│   └── modules/
│       ├── mcp/
│       ├── plugins/
│       ├── providers/
│       └── settings/
│
├── frontend/
│   ├── css/
│   ├── js/
│   └── index.html
│
├── resources/
│   ├── icons/
│   └── images/
│
├── requirements.txt
└── README.md
```

---

## Technology Stack

- **Python:** Application backend.
- **PyWebView:** Desktop application interface integration.
- **HTML5:** Interface structure.
- **CSS3:** Interface styling.
- **JavaScript:** Frontend functionality.
- **PyInstaller:** Windows executable packaging.

---

## Security

GOD OpenCode Manager includes mechanisms for protecting sensitive configuration values.

Sensitive information should not be committed to public repositories.

The application uses Windows security capabilities for protecting stored secrets.

---

## Development Status

GOD OpenCode Manager is under active development.

Version `1.0.0` is the initial public release.

The current release provides the desktop application and its core management interface. Some functionality depends on a properly installed and configured OpenCode CLI environment.

---

## License

No open-source license has been assigned to this repository yet.

Until a license is added, the source code is publicly accessible, but reuse, redistribution, and modification are not automatically granted.

---

## About GOD

**Great One Developer (GOD)** is a software development and AI-focused group working on building practical software products and development tools.

GOD OpenCode Manager is one of its projects.

- GitHub Organization: https://github.com/Great-One-Developer
- Repository: https://github.com/Great-One-Developer/GOD-OpenCode-Manager

---

**Developed by Great One Developer (GOD)**
