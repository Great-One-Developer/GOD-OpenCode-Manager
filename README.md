
# GOD OpenCode Manager

A desktop application for managing OpenCode configurations through a modern graphical interface.

## Overview

**GOD OpenCode Manager** is a Windows desktop application developed by Great One Developer (GOD). It provides a graphical interface for managing OpenCode configurations without manually editing JSON configuration files.
The application combines a Python backend with a web-based frontend running inside a native desktop window.

## Features

* **Provider Management** — Manage AI providers and their configuration.
* **MCP Management** — Manage local and remote MCP servers.
* **Plugin Management** — Add and remove OpenCode plugins.
* **Settings Management** — View and modify supported application settings.
* **Configuration Management** — Read, update, and save OpenCode configurations.
* **Backup Management** — Create and manage configuration backups.
* **Security** — Security utilities and Windows DPAPI support for sensitive information.
* **Desktop Interface** — Modern graphical interface built with HTML, CSS, and JavaScript.
* **Windows Integration** — Custom application icon and native desktop window.

## Technology Stack

|
|
|

Technology
Purpose
Python 3
Backend application
PyWebView
Native desktop window
HTML
Frontend structure
CSS
Frontend styling
JavaScript
Frontend functionality
PyInstaller
Executable packaging
Windows API
Windows-specific integration

## Project Structure

```
GOD-OpenCode-Manager/
│
├── app/
│   ├── main.py
│   │
│   ├── core/
│   │   ├── config_manager.py
│   │   ├── opencode_detector.py
│   │   ├── backup_manager.py
│   │   └── security.py
│   │
│   ├── api/
│   │   └── bridge.py
│   │
│   └── modules/
│       ├── providers/
│       ├── mcp/
│       ├── plugins/
│       └── settings/
│
├── frontend/
│   ├── index.html
│   ├── css/
│   ├── js/
│   ├── components/
│   └── pages/
│
├── resources/
│   ├── icons/
│   │   └── app.ico
│   └── images/
│       └── backgrounds/
│
├── tests/
│
├── build/
│
├── requirements.txt
└── README.md
```

## Requirements

* Windows 10 or later.
* Python 3.12 or newer.
* pip.
* OpenCode CLI installed and accessible for configuration management.

## Installation

Clone or download the project and open PowerShell in the project root directory.
Install the required dependencies:

```
python -m pip install -r requirements.txt
```

## Running the Application

Start the application using:

```
python app/main.py
```

## Configuration

GOD OpenCode Manager detects the OpenCode configuration location and provides an interface for managing supported configuration sections.
Configuration changes are handled through the application's backend and configuration manager.
The application also provides backup functionality to help preserve and restore previous configurations.

## Security

The application includes security utilities for handling sensitive information.
Windows Data Protection API (DPAPI) support is provided for protecting supported sensitive data on Windows.
Protected data may be tied to the Windows user account and machine context.

## Packaging

The application can be packaged as a Windows executable using PyInstaller.
Packaging configuration must include the required frontend and resource directories, as well as the necessary runtime dependencies.
The final executable distribution will be tested separately before release.

## Development Status

GOD OpenCode Manager is developed by **Great One Developer (GOD)**.
The application is under active development. Features, compatibility, and packaging are subject to testing and improvement.

## License

License information has not yet been specified.

