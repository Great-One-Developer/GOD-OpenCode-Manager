    /* =========================================================
    GOD OpenCode Manager
    Frontend Application
    English / Persian
    ========================================================= */

    "use strict";

    /* =========================================================
    1. Translations
    ========================================================= */

    const translations = {
        en: {
            "app.name": "GOD Manager",

            "nav.workspace": "WORKSPACE",
            "nav.dashboard": "Dashboard",
            "nav.providers": "Providers",
            "nav.mcp": "MCP Servers",
            "nav.plugins": "Plugins",
            "nav.system": "SYSTEM",
            "nav.settings": "Settings",

            "status.appStatus": "Application status",
            "status.checking": "Checking connection...",
            "status.connected": "Desktop bridge connected",
            "status.disconnected": "Desktop bridge unavailable",
            "status.partial": "Partially connected",

            "common.refresh": "Refresh",
            "common.loading": "Loading...",
            "common.cancel": "Cancel",
            "common.saving": "Saving...",
            "common.remove": "Remove",
            "common.noData": "No items found.",
            "common.apiUnavailable": "Required API method is unavailable.",

            "dashboard.eyebrow": "OVERVIEW",
            "dashboard.title": "Dashboard",
            "dashboard.description": "Manage your OpenCode environment from one place.",
            "dashboard.providers": "Configured Providers",
            "dashboard.providersHint": "Available AI providers",
            "dashboard.mcp": "MCP Servers",
            "dashboard.mcpHint": "Configured MCP connections",
            "dashboard.plugins": "Plugins",
            "dashboard.pluginsHint": "OpenCode plugin entries",
            "dashboard.backups": "Backups",
            "dashboard.backupsHint": "Available configuration backups",
            "dashboard.quickActions": "Quick Actions",
            "dashboard.quickActionsHint": "Common configuration tasks",
            "dashboard.addProvider": "Add Provider",
            "dashboard.addProviderHint": "Connect an AI provider",
            "dashboard.addMcp": "Add MCP Server",
            "dashboard.addMcpHint": "Configure a new MCP server",
            "dashboard.openSettings": "Open Settings",
            "dashboard.openSettingsHint": "Review application information",
            "dashboard.environment": "OpenCode Environment",
            "dashboard.environmentHint": "Detected application information",
            "dashboard.opencodeVersion": "OpenCode Version",
            "dashboard.executable": "Executable",
            "dashboard.configFile": "Configuration File",
            "dashboard.environmentWaiting": "Waiting for desktop connection.",
            "dashboard.environmentUnavailable": "Open the desktop application to connect to Python.",
            "dashboard.environmentLoaded": "Environment information loaded.",

            "providers.eyebrow": "AI CONNECTIONS",
            "providers.title": "Providers",
            "providers.description": "Manage AI providers configured in OpenCode.",
            "providers.add": "Add Provider",
            "providers.listTitle": "Your Providers",
            "providers.listHint": "Provider settings are stored in OpenCode configuration.",
            "providers.colName": "Provider",
            "providers.colModel": "Models",
            "providers.colBaseUrl": "Base URL",
            "providers.modalEyebrow": "NEW CONNECTION",
            "providers.modalTitle": "Add Provider",
            "providers.fieldId": "Provider ID",
            "providers.fieldIdHint": "Lowercase letters, numbers, hyphens and underscores.",
            "providers.fieldName": "Display Name",
            "providers.fieldBaseUrl": "Base URL",
            "providers.fieldModel": "Models",
            "providers.fieldApiEnv": "API Key Environment Variable",
            "providers.fieldApiEnvHint": "Optional environment variable containing the API key.",
            "providers.save": "Save Provider",
            "providers.empty": "No providers configured yet.",
            "providers.added": "Provider added successfully.",
            "providers.removed": "Provider removed.",
            "providers.removeConfirm": "Are you sure you want to remove this provider?",
            "providers.invalidId": "Invalid provider ID.",
            "providers.required": "Please complete all required fields.",
            "providers.duplicateModel": "Model IDs must be unique.",
            "providers.invalidUrl": "Enter a valid HTTP or HTTPS URL.",
            "providers.modelRequired": "At least one complete model is required.",
            "providers.modelName": "Model Name",
            "providers.modelId": "Model ID",
            "providers.addModel": "Add Model",
            "providers.removeModel": "Remove Model",
            "providers.modelCount": "models",
            "providers.placeholderId": "my-provider",
            "providers.placeholderName": "My AI Provider",
            "providers.placeholderBaseUrl": "https://api.example.com/v1",
            "providers.placeholderApiEnv": "MY_PROVIDER_API_KEY",

            "mcp.eyebrow": "INTEGRATIONS",
            "mcp.title": "MCP Servers",
            "mcp.description": "Manage local and remote MCP servers.",
            "mcp.add": "Add MCP Server",
            "mcp.listTitle": "Configured Servers",
            "mcp.listHint": "Review your available MCP connections.",
            "mcp.colName": "Server",
            "mcp.colType": "Type",
            "mcp.colAddress": "Command / URL",
            "mcp.modalEyebrow": "NEW INTEGRATION",
            "mcp.modalTitle": "Add MCP Server",
            "mcp.fieldId": "Server ID",
            "mcp.fieldName": "Display Name",
            "mcp.fieldType": "Server Type",
            "mcp.local": "Local",
            "mcp.remote": "Remote",
            "mcp.fieldCommand": "Command (JSON array)",
            "mcp.fieldCommandHint": "Enter the command and arguments as a JSON array.",
            "mcp.fieldUrl": "Server URL",
            "mcp.save": "Save Server",
            "mcp.empty": "No MCP servers configured yet.",
            "mcp.added": "MCP server added successfully.",
            "mcp.removed": "MCP server removed.",
            "mcp.removeConfirm": "Are you sure you want to remove this MCP server?",
            "mcp.commandInvalid": "Command must be a JSON array of strings.",
            "mcp.required": "Please complete the required fields.",
            "mcp.placeholderId": "my-mcp-server",
            "mcp.placeholderName": "My MCP Server",
            "mcp.placeholderCommand": "[\"npx\", \"-y\", \"some-mcp-package\"]",
            "mcp.placeholderUrl": "https://mcp.example.com",

            "plugins.eyebrow": "EXTENSIONS",
            "plugins.title": "Plugins",
            "plugins.description": "Review plugin entries in OpenCode configuration.",
            "plugins.notReadyTitle": "Plugin management is not connected yet",
            "plugins.notReadyDescription": "Plugin operations are not currently exposed by the desktop bridge.",
            "plugins.add": "Add Plugin",
            "plugins.listTitle": "Registered Plugins",
            "plugins.listHint": "Plugin entries from your OpenCode configuration.",
            "plugins.colPlugin": "Plugin",
            "plugins.colType": "Type",
            "plugins.colSource": "Package / Path",
            "plugins.modalEyebrow": "NEW EXTENSION",
            "plugins.modalTitle": "Add Plugin",
            "plugins.packageType": "Package",
            "plugins.localType": "Local folder",
            "plugins.packageLabel": "Package name",
            "plugins.packageHint": "Enter an npm package name, including a scoped package if needed.",
            "plugins.folderPath": "Plugin folder path",
            "plugins.browse": "Choose Folder",
            "plugins.openFolder": "Open OpenCode Plugin Folder",
            "plugins.save": "Add Plugin",
            "plugins.empty": "No plugins configured yet.",
            "plugins.required": "Enter a package name or choose a plugin folder.",
            "plugins.added": "Plugin added successfully.",
            "plugins.removeConfirm": "Are you sure you want to remove this plugin?",
            "plugins.removed": "Plugin removed successfully.",
            "plugins.packageKind": "Package",
            "plugins.localKind": "Local folder",

            "settings.eyebrow": "PREFERENCES",
            "settings.title": "Settings",
            "settings.description": "Application preferences and environment information.",
            "settings.appearance": "Appearance & Language",
            "settings.appearanceHint": "Choose the application language.",
            "settings.language": "Interface Language",
            "settings.languageHint": "Layout direction changes automatically.",
            "settings.environment": "Application Environment",
            "settings.environmentHint": "Information detected by the desktop application.",
            "settings.appVersion": "Manager Version",
            "settings.opencodeVersion": "OpenCode Version",
            "settings.configDirectory": "Configuration Directory",

            "footer.tagline": "A simpler way to manage OpenCode.",

            "error.generic": "Something went wrong.",
            "error.bridgeUnavailable": "Desktop connection is unavailable.",
            "error.invalidResponse": "Unexpected response from desktop application."
        },

        fa: {
            "app.name": "مدیریت GOD",

            "nav.workspace": "فضای کاری",
            "nav.dashboard": "داشبورد",
            "nav.providers": "ارائه‌دهندگان",
            "nav.mcp": "سرورهای MCP",
            "nav.plugins": "افزونه‌ها",
            "nav.system": "سیستم",
            "nav.settings": "تنظیمات",

            "status.appStatus": "وضعیت برنامه",
            "status.checking": "در حال بررسی اتصال...",
            "status.connected": "اتصال دسکتاپ برقرار است",
            "status.disconnected": "اتصال دسکتاپ در دسترس نیست",
            "status.partial": "اتصال ناقص",

            "common.refresh": "بازخوانی",
            "common.loading": "در حال بارگذاری...",
            "common.cancel": "انصراف",
            "common.saving": "در حال ذخیره...",
            "common.remove": "حذف",
            "common.noData": "موردی پیدا نشد.",
            "common.apiUnavailable": "عملیات موردنظر از طریق رابط پایتون در دسترس نیست.",

            "dashboard.eyebrow": "نمای کلی",
            "dashboard.title": "داشبورد",
            "dashboard.description": "محیط OpenCode خود را از یک مکان مدیریت کنید.",
            "dashboard.providers": "ارائه‌دهندگان تنظیم‌شده",
            "dashboard.providersHint": "ارائه‌دهندگان هوش مصنوعی",
            "dashboard.mcp": "سرورهای MCP",
            "dashboard.mcpHint": "اتصال‌های تنظیم‌شده MCP",
            "dashboard.plugins": "افزونه‌ها",
            "dashboard.pluginsHint": "افزونه‌های ثبت‌شده در OpenCode",
            "dashboard.backups": "نسخه‌های پشتیبان",
            "dashboard.backupsHint": "نسخه‌های پشتیبان موجود",
            "dashboard.quickActions": "دسترسی سریع",
            "dashboard.quickActionsHint": "عملیات پرکاربرد",
            "dashboard.addProvider": "افزودن ارائه‌دهنده",
            "dashboard.addProviderHint": "اتصال یک سرویس هوش مصنوعی",
            "dashboard.addMcp": "افزودن سرور MCP",
            "dashboard.addMcpHint": "تنظیم سرور جدید MCP",
            "dashboard.openSettings": "رفتن به تنظیمات",
            "dashboard.openSettingsHint": "مشاهده اطلاعات برنامه",
            "dashboard.environment": "محیط OpenCode",
            "dashboard.environmentHint": "اطلاعات شناسایی‌شده برنامه",
            "dashboard.opencodeVersion": "نسخه OpenCode",
            "dashboard.executable": "مسیر اجرایی",
            "dashboard.configFile": "فایل پیکربندی",
            "dashboard.environmentWaiting": "در انتظار اتصال به برنامه دسکتاپ.",
            "dashboard.environmentUnavailable": "برای اتصال به هسته پایتون، برنامه را از طریق اجراکننده دسکتاپ باز کنید.",
            "dashboard.environmentLoaded": "اطلاعات محیط دریافت شد.",

            "providers.eyebrow": "اتصال‌های هوش مصنوعی",
            "providers.title": "ارائه‌دهندگان",
            "providers.description": "ارائه‌دهندگان هوش مصنوعی OpenCode را مدیریت کنید.",
            "providers.add": "افزودن ارائه‌دهنده",
            "providers.listTitle": "ارائه‌دهندگان شما",
            "providers.listHint": "تنظیمات در فایل پیکربندی OpenCode ذخیره می‌شود.",
            "providers.colName": "ارائه‌دهنده",
            "providers.colModel": "مدل‌ها",
            "providers.colBaseUrl": "آدرس پایه",
            "providers.modalEyebrow": "اتصال جدید",
            "providers.modalTitle": "افزودن ارائه‌دهنده",
            "providers.fieldId": "شناسه ارائه‌دهنده",
            "providers.fieldIdHint": "از حروف کوچک انگلیسی، اعداد، خط تیره و زیرخط استفاده کنید.",
            "providers.fieldName": "نام نمایشی",
            "providers.fieldBaseUrl": "آدرس پایه",
            "providers.fieldModel": "مدل‌ها",
            "providers.fieldApiEnv": "نام متغیر محیطی کلید API",
            "providers.fieldApiEnvHint": "اختیاری؛ نام متغیر محیطی حاوی کلید API.",
            "providers.save": "ذخیره ارائه‌دهنده",
            "providers.empty": "هنوز ارائه‌دهنده‌ای تنظیم نشده است.",
            "providers.added": "ارائه‌دهنده با موفقیت اضافه شد.",
            "providers.removed": "ارائه‌دهنده حذف شد.",
            "providers.removeConfirm": "آیا از حذف این ارائه‌دهنده مطمئن هستید؟",
            "providers.invalidId": "شناسه ارائه‌دهنده معتبر نیست.",
            "providers.required": "لطفاً تمام فیلدهای ضروری را تکمیل کنید.",
            "providers.duplicateModel": "شناسه مدل‌ها نباید تکراری باشد.",
            "providers.invalidUrl": "یک آدرس معتبر HTTP یا HTTPS وارد کنید.",
            "providers.modelRequired": "حداقل یک مدل کامل لازم است.",
            "providers.modelName": "نام مدل",
            "providers.modelId": "شناسه مدل",
            "providers.addModel": "افزودن مدل",
            "providers.removeModel": "حذف مدل",
            "providers.modelCount": "مدل",
            "providers.placeholderId": "my-provider",
            "providers.placeholderName": "ارائه‌دهنده هوش مصنوعی من",
            "providers.placeholderBaseUrl": "https://api.example.com/v1",
            "providers.placeholderApiEnv": "MY_PROVIDER_API_KEY",

            "mcp.eyebrow": "یکپارچه‌سازی‌ها",
            "mcp.title": "سرورهای MCP",
            "mcp.description": "سرورهای محلی و راه‌دور MCP را مدیریت کنید.",
            "mcp.add": "افزودن سرور MCP",
            "mcp.listTitle": "سرورهای تنظیم‌شده",
            "mcp.listHint": "اتصال‌های MCP را بررسی کنید.",
            "mcp.colName": "سرور",
            "mcp.colType": "نوع",
            "mcp.colAddress": "دستور / آدرس",
            "mcp.modalEyebrow": "یکپارچه‌سازی جدید",
            "mcp.modalTitle": "افزودن سرور MCP",
            "mcp.fieldId": "شناسه سرور",
            "mcp.fieldName": "نام نمایشی",
            "mcp.fieldType": "نوع سرور",
            "mcp.local": "محلی",
            "mcp.remote": "راه‌دور",
            "mcp.fieldCommand": "دستور اجرا (آرایه JSON)",
            "mcp.fieldCommandHint": "دستور و آرگومان‌ها را به شکل آرایه JSON وارد کنید.",
            "mcp.fieldUrl": "آدرس سرور",
            "mcp.save": "ذخیره سرور",
            "mcp.empty": "هنوز سرور MCP تنظیم نشده است.",
            "mcp.added": "سرور MCP اضافه شد.",
            "mcp.removed": "سرور MCP حذف شد.",
            "mcp.removeConfirm": "آیا از حذف این سرور MCP مطمئن هستید؟",
            "mcp.commandInvalid": "دستور باید آرایه JSON معتبر شامل رشته‌ها باشد.",
            "mcp.required": "لطفاً فیلدهای ضروری را تکمیل کنید.",
            "mcp.placeholderId": "my-mcp-server",
            "mcp.placeholderName": "سرور MCP من",
            "mcp.placeholderCommand": "[\"npx\", \"-y\", \"some-mcp-package\"]",
            "mcp.placeholderUrl": "https://mcp.example.com",

            "plugins.eyebrow": "افزونه‌ها",
            "plugins.title": "افزونه‌ها",
            "plugins.description": "افزونه‌های ثبت‌شده در پیکربندی OpenCode را مشاهده کنید.",
            "plugins.notReadyTitle": "مدیریت افزونه هنوز متصل نشده است",
            "plugins.notReadyDescription": "عملیات افزونه‌ها هنوز از طریق رابط دسکتاپ در دسترس نیست.",
            "plugins.add": "افزودن افزونه",
            "plugins.listTitle": "افزونه‌های ثبت‌شده",
            "plugins.listHint": "افزونه‌های موجود در فایل پیکربندی OpenCode.",
            "plugins.colPlugin": "افزونه",
            "plugins.colType": "نوع",
            "plugins.colSource": "پکیج / مسیر",
            "plugins.modalEyebrow": "افزونه جدید",
            "plugins.modalTitle": "افزودن افزونه",
            "plugins.packageType": "پکیج",
            "plugins.localType": "پوشه محلی",
            "plugins.packageLabel": "نام پکیج",
            "plugins.packageHint": "نام پکیج را وارد کنید؛ پکیج‌های دارای Scope نیز پشتیبانی می‌شوند.",
            "plugins.folderPath": "مسیر پوشه افزونه",
            "plugins.browse": "انتخاب پوشه",
            "plugins.openFolder": "بازکردن پوشه افزونه‌های OpenCode",
            "plugins.save": "افزودن افزونه",
            "plugins.empty": "هنوز افزونه‌ای تنظیم نشده است.",
            "plugins.required": "نام پکیج را وارد کنید یا یک پوشه انتخاب کنید.",
            "plugins.added": "افزونه با موفقیت اضافه شد.",
            "plugins.removeConfirm": "آیا از حذف این افزونه مطمئن هستید؟",
            "plugins.removed": "افزونه با موفقیت حذف شد.",
            "plugins.packageKind": "پکیج",
            "plugins.localKind": "پوشه محلی",

            "settings.eyebrow": "ترجیحات",
            "settings.title": "تنظیمات",
            "settings.description": "ترجیحات برنامه و اطلاعات محیط اجرا.",
            "settings.appearance": "ظاهر و زبان",
            "settings.appearanceHint": "زبان برنامه را انتخاب کنید.",
            "settings.language": "زبان رابط کاربری",
            "settings.languageHint": "جهت چیدمان به‌صورت خودکار تغییر می‌کند.",
            "settings.environment": "محیط برنامه",
            "settings.environmentHint": "اطلاعات شناسایی‌شده توسط برنامه دسکتاپ.",
            "settings.appVersion": "نسخه مدیر",
            "settings.opencodeVersion": "نسخه OpenCode",
            "settings.configDirectory": "پوشه پیکربندی",

            "footer.tagline": "راهی ساده‌تر برای مدیریت OpenCode.",

            "error.generic": "مشکلی رخ داد.",
            "error.bridgeUnavailable": "اتصال دسکتاپ در دسترس نیست.",
            "error.invalidResponse": "پاسخ غیرمنتظره‌ای از برنامه دریافت شد."
        }
    };

    /* =========================================================
    2. Application State
    ========================================================= */

    const state = {
        language: "en",
        currentPage: "dashboard",
        providers: [],
        mcpServers: [],
        plugins: [],
        backups: [],
        appInfo: null,
        config: null,
        backendReady: false,
        backendInitializing: false
    };

    const LANGUAGE_STORAGE_KEY = "god-opencode-manager-language";

    /* =========================================================
    3. General Helpers
    ========================================================= */

    function $(id) {
        return document.getElementById(id);
    }

    function t(key) {
        const dictionary = translations[state.language] || translations.en;
        return dictionary[key] || translations.en[key] || key;
    }

    function escapeHtml(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    function setText(id, value) {
        const element = $(id);

        if (element) {
            element.textContent =
                value === null || value === undefined || value === ""
                    ? "—"
                    : String(value);
        }
    }

    function getErrorMessage(error) {
        return error?.message || t("error.generic");
    }

    function showToast(message, type = "success") {
        const region = $("toastRegion");

        if (!region) {
            console[type === "error" ? "error" : "log"](message);
            return;
        }

        const toast = document.createElement("div");
        toast.className = `toast ${type}`;
        toast.textContent = message;

        region.appendChild(toast);

        window.setTimeout(() => toast.remove(), 3600);
    }

    function showFormError(element, message) {
        if (!element) return;

        element.textContent = message;
        element.classList.add("visible");
    }

    function hideFormError(element) {
        if (!element) return;

        element.textContent = "";
        element.classList.remove("visible");
    }

    function setButtonBusy(button, busy) {
        if (!button) return;

        if (busy) {
            if (!button.dataset.originalText) {
                button.dataset.originalText = button.textContent;
            }

            button.textContent = t("common.saving");
            button.disabled = true;
        } else {
            button.textContent =
                button.dataset.originalText || button.textContent;

            button.disabled = false;
            delete button.dataset.originalText;
        }
    }

    function normalizeObjectList(result) {
        if (Array.isArray(result)) {
            return result;
        }

        if (!result || typeof result !== "object") {
            return [];
        }

        if (result.data && typeof result.data === "object") {
            result = result.data;
        }

        return Object.entries(result).map(([id, value]) => {
            if (value && typeof value === "object" && !Array.isArray(value)) {
                return { id, ...value };
            }

            return { id, value };
        });
    }

    function getItemId(item) {
        return String(
            item?.id ||
            item?.provider_id ||
            item?.server_id ||
            ""
        );
    }

    function getDisplayName(item) {
        return String(
            item?.name ||
            item?.title ||
            item?.id ||
            "—"
        );
    }
    /* =========================================================
    4. Language
    ========================================================= */

    function applyLanguage(language) {
        state.language = language === "fa" ? "fa" : "en";

        const isPersian = state.language === "fa";

        document.documentElement.lang = state.language;
        document.documentElement.dir = isPersian ? "rtl" : "ltr";
        document.body.dir = isPersian ? "rtl" : "ltr";

        document.title = isPersian
            ? "مدیریت OpenCode | GOD"
            : "GOD OpenCode Manager";

        document.querySelectorAll("[data-i18n]").forEach(element => {
            element.textContent = t(element.dataset.i18n);
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            element.placeholder = t(element.dataset.i18nPlaceholder);
        });

        updateLanguageControls();
        updatePlaceholders();
        updatePageTitle();

        renderProviders();
        renderMcpServers();
        renderPlugins();

        updateConnectionStatus();
        updateEnvironmentNote();
    }

    function updateLanguageControls() {
        const isPersian = state.language === "fa";

        const controls = [
            {
                flag: $("languageFlag"),
                label: $("languageLabel")
            },
            {
                flag: $("settingsLanguageFlag"),
                label: $("settingsLanguageLabel")
            }
        ];

        controls.forEach(control => {
            if (control.flag) {
                control.flag.textContent = isPersian ? "🇮🇷" : "🇺🇸";
            }

            if (control.label) {
                control.label.textContent = isPersian ? "فارسی" : "English";
            }
        });
    }

    function updatePlaceholders() {
        const placeholders = [
            ["#providerIdInput", "providers.placeholderId"],
            ['#providerForm [name="name"]', "providers.placeholderName"],
            ['#providerForm [name="base_url"]', "providers.placeholderBaseUrl"],
            ['#providerForm [name="api_key"]', "providers.placeholderApiEnv"],
            ['#mcpForm [name="server_id"]', "mcp.placeholderId"],
            ['#mcpForm [name="name"]', "mcp.placeholderName"],
            ['#mcpForm [name="command"]', "mcp.placeholderCommand"],
            ['#mcpForm [name="url"]', "mcp.placeholderUrl"]
        ];

        placeholders.forEach(([selector, key]) => {
            const element = document.querySelector(selector);

            if (element) {
                element.placeholder = t(key);
            }
        });

        document.querySelectorAll('[name="model_names[]"]').forEach(element => {
            element.placeholder = t("providers.modelName");
        });

        document.querySelectorAll('[name="model_ids[]"]').forEach(element => {
            element.placeholder = t("providers.modelId");
        });
    }

    function toggleLanguage() {
        const next = state.language === "en" ? "fa" : "en";

        try {
            localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
        } catch (_) {
            // Storage may be unavailable in some webview environments.
        }

        applyLanguage(next);
    }

    function loadSavedLanguage() {
        try {
            return localStorage.getItem(LANGUAGE_STORAGE_KEY) === "fa"
                ? "fa"
                : "en";
        } catch (_) {
            return "en";
        }
    }

    /* =========================================================
    5. Navigation
    ========================================================= */

    function navigateTo(pageName) {
        const validPages = [
            "dashboard",
            "providers",
            "mcp",
            "plugins",
            "settings"
        ];

        if (!validPages.includes(pageName)) return;

        state.currentPage = pageName;

        document.querySelectorAll(".page").forEach(page => {
            page.classList.toggle(
                "active",
                page.id === `page-${pageName}`
            );
        });

        document.querySelectorAll(".nav-item[data-page]").forEach(item => {
            item.classList.toggle(
                "active",
                item.dataset.page === pageName
            );
        });

        updatePageTitle();
        closeSidebar();
    }

    function updatePageTitle() {
        const element = $("currentPageTitle");

        if (!element) return;

        const keys = {
            dashboard: "nav.dashboard",
            providers: "nav.providers",
            mcp: "nav.mcp",
            plugins: "nav.plugins",
            settings: "nav.settings"
        };

        element.textContent = t(keys[state.currentPage] || "nav.dashboard");
    }

    /* =========================================================
    6. Python Bridge
    ========================================================= */

    function getBridge() {
        return window.pywebview?.api || null;
    }

    function hasBridgeMethod(name) {
        const api = getBridge();
        return Boolean(api && typeof api[name] === "function");
    }

    async function callBackend(name, ...args) {
        const api = getBridge();

        if (!api) {
            throw new Error(t("error.bridgeUnavailable"));
        }

        if (typeof api[name] !== "function") {
            throw new Error(t("common.apiUnavailable"));
        }

        const result = await api[name](...args);

        if (result?.success === false) {
            throw new Error(
                result.error ||
                result.message ||
                t("error.generic")
            );
        }

        return result;
    }

    /* =========================================================
    7. Connection Status
    ========================================================= */

    function setConnectionStatus(mode) {
        const dot = $("connectionDot");
        const sidebarDot = $("sidebarStatusDot");

        const connectionText = $("connectionText");
        const sidebarText = $("sidebarStatusText");

        const settings = {
            connected: {
                key: "status.connected",
                className: "online"
            },
            checking: {
                key: "status.checking",
                className: ""
            },
            partial: {
                key: "status.partial",
                className: "offline"
            },
            disconnected: {
                key: "status.disconnected",
                className: "offline"
            }
        };

        const selected = settings[mode] || settings.disconnected;

        [dot, sidebarDot].forEach(element => {
            if (!element) return;

            element.classList.remove("online", "offline");

            if (selected.className) {
                element.classList.add(selected.className);
            }
        });

        if (connectionText) {
            connectionText.textContent = t(selected.key);
        }

        if (sidebarText) {
            sidebarText.textContent = t(selected.key);
        }
    }

    function updateConnectionStatus() {
        if (!getBridge()) {
            setConnectionStatus("disconnected");
            return;
        }

        setConnectionStatus(
            state.backendReady ? "connected" : "partial"
        );
    }

    /* =========================================================
    8. Backend Data
    ========================================================= */

    async function initializeBackend() {
        if (state.backendInitializing || !getBridge()) {
            updateConnectionStatus();
            updateEnvironmentNote();
            return;
        }

        state.backendInitializing = true;
        setConnectionStatus("checking");

        try {
            await refreshAllData();
        } finally {
            state.backendInitializing = false;
        }
    }

    async function refreshAllData() {
        if (!getBridge()) {
            state.backendReady = false;
            updateConnectionStatus();
            updateEnvironmentNote();
            return;
        }

        const tasks = [
            loadAppInfo(),
            loadProviders(),
            loadMcpServers(),
            loadPlugins(),
            loadBackups(),
            loadConfig()
        ];

        const results = await Promise.allSettled(tasks);
        const failures = results.filter(item => item.status === "rejected").length;

        state.backendReady = failures < results.length;

        if (failures === 0) {
            setConnectionStatus("connected");
        } else if (state.backendReady) {
            setConnectionStatus("partial");
        } else {
            setConnectionStatus("disconnected");
        }

        updateDashboard();
        updateSettingsInformation();
        updateEnvironmentNote();
    }

    async function loadAppInfo() {
        state.appInfo = await callBackend("get_app_info");

        if (!state.appInfo || typeof state.appInfo !== "object") {
            state.appInfo = {};
        }

        updateSettingsInformation();
    }

    async function loadProviders() {
        const result = await callBackend("get_providers");

        state.providers = normalizeObjectList(result);

        renderProviders();
        updateDashboard();
    }

    async function loadMcpServers() {
        const result = await callBackend("get_mcp_servers");

        state.mcpServers = normalizeObjectList(result);

        renderMcpServers();
        updateDashboard();
    }

    async function loadPlugins() {
        const result = await callBackend("get_plugins");

        state.plugins = normalizeObjectList(result);

        renderPlugins();
        updateDashboard();
    }

    async function loadBackups() {
        const result = await callBackend("get_backups");

        state.backups = Array.isArray(result)
            ? result
            : normalizeObjectList(result);

        updateDashboard();
    }

    async function loadConfig() {
        if (!hasBridgeMethod("get_config")) {
            return;
        }

        state.config = await callBackend("get_config");

        if (state.config?.data && typeof state.config.data === "object") {
            state.config = state.config.data;
        }

        updateDashboard();
    }

    /* =========================================================
    9. Dashboard and Settings
    ========================================================= */

    function updateDashboard() {
        setText("providerCount", state.providers.length);
        setText("mcpCount", state.mcpServers.length);
        setText("backupCount", state.backups.length);
        setText("pluginCount", state.plugins.length);
    }

    function updateSettingsInformation() {
        const info = state.appInfo || {};
        const opencode = info.opencode || {};

        const managerVersion =
            info.version ||
            info.app_version ||
            "1.0.0";

        const openCodeVersion =
            info.opencode_version ||
            opencode.version ||
            "—";

        const executable =
            info.executable ||
            info.executable_path ||
            opencode.executable ||
            opencode.path ||
            "—";

        const configPath =
            info.config_path ||
            info.config_file ||
            opencode.config_path ||
            opencode.config_file ||
            "—";

        setText("appVersion", managerVersion);
        setText("settingsAppVersion", managerVersion);
        setText("settingsOpenCodeVersion", openCodeVersion);

        setText("opencodeVersion", openCodeVersion);
        setText("opencodeExecutable", executable);
        setText("configFilePath", configPath);
        setText("settingsConfigDirectory", configPath);
    }

    function updateEnvironmentNote() {
        const note = $("environmentNote");

        if (!note) return;

        if (!getBridge()) {
            note.textContent = t("dashboard.environmentUnavailable");
        } else if (state.appInfo) {
            note.textContent = t("dashboard.environmentLoaded");
        } else {
            note.textContent = t("dashboard.environmentWaiting");
        }
    }
    /* =========================================================
    10. Provider Model Rows
    ========================================================= */

    function getProviderModelsContainer() {
        return $("provider-models-list");
    }

    function updateProviderModelTitles() {
        const container = getProviderModelsContainer();

        if (!container) return;

        container.querySelectorAll(".provider-model-item").forEach((item, index) => {
            const title = item.querySelector(".model-item-title");

            if (title) {
                title.textContent = state.language === "fa"
                    ? `مدل ${index + 1}`
                    : `Model ${index + 1}`;
            }

            const removeButton = item.querySelector(".remove-model-btn");

            if (removeButton) {
                removeButton.title = t("providers.removeModel");
                removeButton.setAttribute(
                    "aria-label",
                    t("providers.removeModel")
                );
            }
        });
    }

    function addProviderModel(name = "", id = "") {
        const container = getProviderModelsContainer();

        if (!container) {
            showToast(
                "Provider model container was not found in index.html.",
                "error"
            );
            return;
        }

        const item = document.createElement("div");
        item.className = "provider-model-item";

        const header = document.createElement("div");
        header.className = "model-item-header";

        const title = document.createElement("strong");
        title.className = "model-item-title";

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-model-btn";
        removeButton.textContent = "×";
        removeButton.title = t("providers.removeModel");
        removeButton.setAttribute("aria-label", t("providers.removeModel"));

        header.append(title, removeButton);

        const nameInput = document.createElement("input");
        nameInput.type = "text";
        nameInput.name = "model_names[]";
        nameInput.placeholder = t("providers.modelName");
        nameInput.autocomplete = "off";
        nameInput.required = true;
        nameInput.value = name;

        const idInput = document.createElement("input");
        idInput.type = "text";
        idInput.name = "model_ids[]";
        idInput.placeholder = t("providers.modelId");
        idInput.autocomplete = "off";
        idInput.required = true;
        idInput.value = id;

        item.append(header, nameInput, idInput);
        container.appendChild(item);

        updateProviderModelTitles();
    }

    function removeProviderModel(button) {
        const container = getProviderModelsContainer();

        if (!container) return;

        const items = container.querySelectorAll(".provider-model-item");

        if (items.length <= 1) {
            showToast(t("providers.modelRequired"), "error");
            return;
        }

        button.closest(".provider-model-item")?.remove();

        updateProviderModelTitles();
    }

    function ensureInitialProviderModel() {
        const container = getProviderModelsContainer();

        if (!container) return;

        if (!container.querySelector(".provider-model-item")) {
            addProviderModel();
        }

        updateProviderModelTitles();
    }

    function collectProviderModels() {
        const container = getProviderModelsContainer();

        if (!container) {
            throw new Error("Provider models container was not found.");
        }

        const items = container.querySelectorAll(".provider-model-item");
        const models = [];
        const usedIds = new Set();

        for (const item of items) {
            const nameInput = item.querySelector('[name="model_names[]"]');
            const idInput = item.querySelector('[name="model_ids[]"]');

            const name = nameInput?.value.trim() || "";
            const id = idInput?.value.trim() || "";

            if (!name || !id) {
                throw new Error(t("providers.modelRequired"));
            }

            if (usedIds.has(id)) {
                throw new Error(t("providers.duplicateModel"));
            }

            usedIds.add(id);

            models.push({
                name,
                id
            });
        }

        if (!models.length) {
            throw new Error(t("providers.modelRequired"));
        }

        return models;
    }

    /* =========================================================
    11. Providers
    ========================================================= */

    function getProviderModelEntries(provider) {
        const models = provider?.models;

        if (!models || typeof models !== "object") {
            return [];
        }

        return Object.entries(models).map(([id, data]) => ({
            id,
            name: data?.name || id
        }));
    }

    function renderProviders() {
        const tableBody = $("providersTableBody");

        if (!tableBody) return;

        if (!state.providers.length) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="4" class="table-message">
                        ${escapeHtml(t("providers.empty"))}
                    </td>
                </tr>
            `;
            return;
        }

        tableBody.innerHTML = state.providers.map(provider => {
            const id = getItemId(provider);
            const name = getDisplayName(provider);
            const models = getProviderModelEntries(provider);

            const modelText = models.length
                ? models.length === 1
                    ? `${models[0].name} (${models[0].id})`
                    : `${models.length} ${t("providers.modelCount")}`
                : "—";

            const baseUrl =
                provider?.options?.baseURL ||
                provider?.settings?.baseURL ||
                provider?.base_url ||
                provider?.baseURL ||
                "—";

            return `
                <tr>
                    <td>
                        <div class="table-primary">
                            <strong>${escapeHtml(name)}</strong>
                            <span>${escapeHtml(id)}</span>
                        </div>
                    </td>

                    <td>
                        <span class="table-secondary"
                            title="${escapeHtml(
                                models.map(model => `${model.name} (${model.id})`).join("\n")
                            )}">
                            ${escapeHtml(modelText)}
                        </span>
                    </td>

                    <td>
                        <span class="table-secondary">
                            ${escapeHtml(baseUrl)}
                        </span>
                    </td>

                    <td>
                        <button
                            class="row-action"
                            type="button"
                            data-remove-provider="${escapeHtml(id)}">
                            ${escapeHtml(t("common.remove"))}
                        </button>
                    </td>
                </tr>
            `;
        }).join("");
    }

    async function handleProviderSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);
        const errorBox = $("providerFormError");
        const button = $("saveProviderButton");

        hideFormError(errorBox);

        const providerId = String(
            formData.get("provider_id") || ""
        ).trim();

        const name = String(
            formData.get("name") || ""
        ).trim();

        const baseUrl = String(
            formData.get("base_url") || ""
        ).trim().replace(/\/+$/, "");

        const apiKey = String(formData.get("api_key") || "").trim();

        if (!/^[a-z0-9][a-z0-9_-]{1,48}$/.test(providerId)) {
            showFormError(errorBox, t("providers.invalidId"));
            return;
        }

        if (!name || !baseUrl) {
            showFormError(errorBox, t("providers.required"));
            return;
        }

        try {
            const parsedUrl = new URL(baseUrl);

            if (!["http:", "https:"].includes(parsedUrl.protocol)) {
                throw new Error("Invalid protocol");
            }
        } catch (_) {
            showFormError(errorBox, t("providers.invalidUrl"));
            return;
        }

        let models;

        try {
            models = collectProviderModels();
        } catch (error) {
            showFormError(errorBox, getErrorMessage(error));
            return;
        }

        const payload = {
            provider_id: providerId,
            name,
            base_url: baseUrl,
            models,
            api_key: apiKey
        };

        try {
            setButtonBusy(button, true);

            await callBackend("add_provider", payload);

            closeModal("providerModal");
            form.reset();

            const container = getProviderModelsContainer();

            if (container) {
                container.innerHTML = "";
                addProviderModel();
            }

            await loadProviders();
            await loadConfig();

            updateDashboard();

            showToast(t("providers.added"), "success");

        } catch (error) {
            showFormError(errorBox, getErrorMessage(error));
        } finally {
            setButtonBusy(button, false);
        }
    }

    async function removeProvider(providerId) {
        if (!providerId) return;

        if (!window.confirm(t("providers.removeConfirm"))) {
            return;
        }

        try {
            await callBackend("remove_provider", providerId);

            await loadProviders();
            await loadConfig();

            updateDashboard();

            showToast(t("providers.removed"), "success");
        } catch (error) {
            showToast(getErrorMessage(error), "error");
        }
    }

    /* =========================================================
    12. MCP Servers
    ========================================================= */

    function formatCommand(command) {
        if (Array.isArray(command)) {
            return command.join(" ");
        }

        if (typeof command === "string") {
            return command;
        }

        return "—";
    }

    function renderMcpServers() {
        const tableBody = $("mcpTableBody");

        if (!tableBody) return;

        if (!state.mcpServers.length) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="4" class="table-message">
                        ${escapeHtml(t("mcp.empty"))}
                    </td>
                </tr>
            `;
            return;
        }

        tableBody.innerHTML = state.mcpServers.map(server => {
            const id = getItemId(server);
            const name = getDisplayName(server);
            const type = server?.type || "local";

            const address = type === "remote"
                ? server?.url || "—"
                : formatCommand(server?.command);

            const typeLabel = type === "remote"
                ? t("mcp.remote")
                : t("mcp.local");

            return `
                <tr>
                    <td>
                        <div class="table-primary">
                            <strong>${escapeHtml(name)}</strong>
                            <span>${escapeHtml(id)}</span>
                        </div>
                    </td>

                    <td>${escapeHtml(typeLabel)}</td>

                    <td>
                        <span class="table-secondary">
                            ${escapeHtml(address)}
                        </span>
                    </td>

                    <td>
                        <button
                            class="row-action"
                            type="button"
                            data-remove-mcp="${escapeHtml(id)}">
                            ${escapeHtml(t("common.remove"))}
                        </button>
                    </td>
                </tr>
            `;
        }).join("");
    }

    function handleMcpTypeChange() {
        const select = $("mcpTypeSelect");

        if (!select) return;

        const localFields = $("mcpLocalFields");
        const remoteFields = $("mcpRemoteFields");

        if (localFields) {
            localFields.hidden = select.value !== "local";
        }

        if (remoteFields) {
            remoteFields.hidden = select.value !== "remote";
        }
    }

    async function handleMcpSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        const serverId = String(
            formData.get("server_id") || ""
        ).trim();

        const name = String(
            formData.get("name") || ""
        ).trim();

        const type = String(
            formData.get("type") || "local"
        );

        const errorBox = $("mcpFormError");
        const button = $("saveMcpButton");

        hideFormError(errorBox);

        if (!serverId || !name) {
            showFormError(errorBox, t("mcp.required"));
            return;
        }

        const serverConfig = {
            name,
            type
        };

        if (type === "local") {
            const commandText = String(
                formData.get("command") || ""
            ).trim();

            try {
                const command = JSON.parse(commandText);

                if (
                    !Array.isArray(command) ||
                    command.length === 0 ||
                    !command.every(value => typeof value === "string")
                ) {
                    throw new Error("Invalid command");
                }

                serverConfig.command = command;

            } catch (_) {
                showFormError(errorBox, t("mcp.commandInvalid"));
                return;
            }

        } else {
            const url = String(
                formData.get("url") || ""
            ).trim();

            if (!url) {
                showFormError(errorBox, t("mcp.required"));
                return;
            }

            try {
                const parsedUrl = new URL(url);

                if (!["http:", "https:"].includes(parsedUrl.protocol)) {
                    throw new Error("Invalid URL");
                }
            } catch (_) {
                showFormError(errorBox, t("mcp.required"));
                return;
            }

            serverConfig.url = url;
        }

        try {
            setButtonBusy(button, true);

            await callBackend(
                "add_mcp_server",
                serverId,
                serverConfig
            );

            closeModal("mcpModal");
            form.reset();

            handleMcpTypeChange();

            await loadMcpServers();
            await loadConfig();

            updateDashboard();

            showToast(t("mcp.added"), "success");

        } catch (error) {
            showFormError(errorBox, getErrorMessage(error));
        } finally {
            setButtonBusy(button, false);
        }
    }

    async function removeMcpServer(serverId) {
        if (!serverId) return;

        if (!window.confirm(t("mcp.removeConfirm"))) {
            return;
        }

        try {
            await callBackend("remove_mcp_server", serverId);

            await loadMcpServers();
            await loadConfig();

            updateDashboard();

            showToast(t("mcp.removed"), "success");

        } catch (error) {
            showToast(getErrorMessage(error), "error");
        }
    }
    /* =========================================================
    13. Plugins
    ========================================================= */

    function getPluginSource(plugin) {
        if (typeof plugin === "string") return plugin;

        if (plugin && typeof plugin === "object") {
            return String(plugin.package || plugin.path || "");
        }

        return String(plugin ?? "");
    }



function renderPlugins() {
    const tableBody = $("pluginsTableBody");

    if (!tableBody) return;

    if (!state.plugins.length) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="4" class="table-message">
                    ${escapeHtml(t("plugins.empty"))}
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = state.plugins.map(plugin => {
        const source = getPluginSource(plugin);

        const isLocal = /^(?:[a-zA-Z]:[\\/]|\\\\|\/)/.test(source);

        const name = source.split(/[\\/]/).filter(Boolean).pop() || source;

        return `
            <tr>
                <td>
                    <div class="table-primary">
                        <strong>${escapeHtml(name)}</strong>
                    </div>
                </td>

                <td>
                    ${escapeHtml(
                        isLocal
                            ? t("plugins.localKind")
                            : t("plugins.packageKind")
                    )}
                </td>

                <td>
                    <span class="table-secondary">
                        ${escapeHtml(source)}
                    </span>
                </td>

                <td>
                    <button
                        class="row-action"
                        type="button"
                        data-remove-plugin="${escapeHtml(source)}">
                        ${escapeHtml(t("common.remove"))}
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}


    function setPluginType(type) {
        const selected = type === "local" ? "local" : "package";

        const packageFields = $("pluginPackageFields");
        const localFields = $("pluginLocalFields");

        if (packageFields) {
            packageFields.hidden = selected !== "package";
        }

        if (localFields) {
            localFields.hidden = selected !== "local";
        }

        document.querySelectorAll("[data-plugin-type]").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.pluginType === selected
            );
        });

        hideFormError($("pluginFormError"));
    }

    async function handlePluginSubmit(event) {
        event.preventDefault();

        const type =
            document.querySelector("[data-plugin-type].active")?.dataset.pluginType
            || "package";

        const source = type === "local"
            ? String($("pluginFolderPath")?.value || "").trim()
            : String($("pluginPackageInput")?.value || "").trim();

        const errorBox = $("pluginFormError");
        const button = $("savePluginButton");

        hideFormError(errorBox);

        if (!source) {
            showFormError(errorBox, t("plugins.required"));
            return;
        }

        try {
            setButtonBusy(button, true);

            await callBackend("add_plugin", source);

            closeModal("pluginModal");

            $("pluginForm")?.reset();

            setPluginType("package");

            await loadPlugins();
            await loadConfig();

            updateDashboard();

            showToast(t("plugins.added"), "success");

        } catch (error) {
            showFormError(errorBox, getErrorMessage(error));
        } finally {
            setButtonBusy(button, false);
        }
    }


async function removePlugin(pluginSource) {
    if (!pluginSource) return;

    if (!window.confirm(t("plugins.removeConfirm"))) {
        return;
    }

    try {
        await callBackend("remove_plugin", pluginSource);

        await loadPlugins();
        await loadConfig();

        updateDashboard();

        showToast(t("plugins.removed"), "success");

    } catch (error) {
        showToast(getErrorMessage(error), "error");
    }
}

    async function browsePluginFolder() {
        try {
            const result = await callBackend("select_plugin_folder");

            if (result) {
                $("pluginFolderPath").value = String(result);
            }
        } catch (error) {
            showToast(getErrorMessage(error), "error");
        }
    }

    async function openPluginFolder() {
        try {
            await callBackend("open_plugin_folder");
        } catch (error) {
            showToast(getErrorMessage(error), "error");
        }
    }

    /* =========================================================
    14. Modals
    ========================================================= */

    function openModal(modalId) {
        const modal = $(modalId);

        if (!modal) return;

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");

        if (modalId === "providerModal") {
            ensureInitialProviderModel();
        }
    }

    function closeModal(modalId) {
        const modal = $(modalId);

        if (!modal) return;

        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
    }

    function closeAllModals() {
        document.querySelectorAll(".modal-backdrop.open").forEach(modal => {
            modal.classList.remove("open");
            modal.setAttribute("aria-hidden", "true");
        });
    }

    /* =========================================================
    15. Sidebar
    ========================================================= */

    function openSidebar() {
        $("sidebar")?.classList.add("open");
        $("sidebarBackdrop")?.classList.add("visible");
    }

    function closeSidebar() {
        $("sidebar")?.classList.remove("open");
        $("sidebarBackdrop")?.classList.remove("visible");
    }

    /* =========================================================
    16. Event Binding
    ========================================================= */

    function bindClick(id, callback) {
        $(id)?.addEventListener("click", callback);
    }

    function bindEvents() {

        document.querySelectorAll(".nav-item[data-page]").forEach(button => {
            button.addEventListener("click", () => {
                navigateTo(button.dataset.page);
            });
        });

        document.querySelectorAll(".quick-action[data-page]").forEach(button => {
            button.addEventListener("click", () => {
                navigateTo(button.dataset.page);
            });
        });

        bindClick("languageToggle", toggleLanguage);
        bindClick("settingsLanguageToggle", toggleLanguage);

        bindClick("mobileMenuButton", openSidebar);
        bindClick("sidebarClose", closeSidebar);
        bindClick("sidebarBackdrop", closeSidebar);

        bindClick("addProviderButton", () => {
            openModal("providerModal");
        });

        bindClick("addMcpButton", () => {
            openModal("mcpModal");
        });

        // Plugin controls
        bindClick("addPluginButton", () => {
            $("pluginForm")?.reset();
            setPluginType("package");
            openModal("pluginModal");
        });

        document.querySelectorAll("[data-plugin-type]").forEach(button => {
            button.addEventListener("click", () => {
                setPluginType(button.dataset.pluginType);
            });
        });

        $("pluginForm")?.addEventListener(
            "submit",
            handlePluginSubmit
        );

        bindClick("browsePluginFolder", browsePluginFolder);
        bindClick("openPluginFolder", openPluginFolder);

        bindClick("refreshPlugins", async () => {
            try {
                await loadPlugins();
                showToast(t("common.refresh"), "success");
            } catch (error) {
                showToast(getErrorMessage(error), "error");
            }
        });

        document.querySelectorAll('[data-action="add-provider"]').forEach(button => {
            button.addEventListener("click", () => {
                openModal("providerModal");
            });
        });

        document.querySelectorAll('[data-action="add-mcp"]').forEach(button => {
            button.addEventListener("click", () => {
                openModal("mcpModal");
            });
        });

        document.querySelectorAll("[data-close-modal]").forEach(button => {
            button.addEventListener("click", closeAllModals);
        });

        document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
            backdrop.addEventListener("click", event => {
                if (event.target === backdrop) {
                    closeAllModals();
                }
            });
        });

        $("providerForm")?.addEventListener(
            "submit",
            handleProviderSubmit
        );

        $("mcpForm")?.addEventListener(
            "submit",
            handleMcpSubmit
        );

        $("mcpTypeSelect")?.addEventListener(
            "change",
            handleMcpTypeChange
        );

        // Provider model controls use event delegation.
        $("add-provider-model")?.addEventListener("click", () => {
            addProviderModel();
        });

        getProviderModelsContainer()?.addEventListener("click", event => {
            const button = event.target.closest(".remove-model-btn");

            if (button) {
                removeProviderModel(button);
            }
        });

        $("providersTableBody")?.addEventListener("click", event => {
            const button = event.target.closest("[data-remove-provider]");

            if (button) {
                removeProvider(button.dataset.removeProvider);
            }
        });

        $("mcpTableBody")?.addEventListener("click", event => {
            const button = event.target.closest("[data-remove-mcp]");

            if (button) {
                removeMcpServer(button.dataset.removeMcp);
            }
        });

        $("pluginsTableBody")?.addEventListener("click", event => {
            const button = event.target.closest("[data-remove-plugin]");

            if (button) {
                removePlugin(button.dataset.removePlugin);
            }
        });


        bindClick("refreshDashboard", async () => {
            try {
                await refreshAllData();
                showToast(t("common.refresh"), "success");
            } catch (error) {
                showToast(getErrorMessage(error), "error");
            }
        });

        bindClick("refreshProviders", async () => {
            try {
                await loadProviders();
                showToast(t("common.refresh"), "success");
            } catch (error) {
                showToast(getErrorMessage(error), "error");
            }
        });

        bindClick("refreshMcp", async () => {
            try {
                await loadMcpServers();
                showToast(t("common.refresh"), "success");
            } catch (error) {
                showToast(getErrorMessage(error), "error");
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeAllModals();
                closeSidebar();
            }
        });
    }

    /* =========================================================
    17. Application Startup
    ========================================================= */

    function startApplication() {
        applyLanguage(loadSavedLanguage());

        bindEvents();

        ensureInitialProviderModel();
        handleMcpTypeChange();

        renderProviders();
        renderMcpServers();
        renderPlugins();

        if (getBridge()) {
            initializeBackend();
        } else {
            updateConnectionStatus();
            updateEnvironmentNote();
        }
    }

    document.addEventListener("DOMContentLoaded", startApplication);

    window.addEventListener("pywebviewready", () => {
        initializeBackend();
    });