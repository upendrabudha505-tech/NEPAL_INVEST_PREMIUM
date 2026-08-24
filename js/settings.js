/* =========================================
   NEPAL INVEST - SETTINGS
   Matches your existing settings.html
========================================= */

(function () {

    "use strict";

    const appArea = document.getElementById("appArea");

    if (!appArea) {
        return;
    }


    /* =========================================
       SETTINGS DATA
    ========================================= */

    const settings = {
        theme: localStorage.getItem("ni_theme") || "dark",
        language: localStorage.getItem("ni_language") || "ne",
        notifications:
            localStorage.getItem("ni_notifications") !== "off",
        ipoAlert:
            localStorage.getItem("ni_ipo_alert") !== "off",
        priceAlert:
            localStorage.getItem("ni_price_alert") !== "off",
        securityAlert:
            localStorage.getItem("ni_security_alert") !== "off",
        twoFA:
            localStorage.getItem("ni_2fa") === "on",
        autoLock:
            localStorage.getItem("ni_autolock") === "on"
    };


    /* =========================================
       SETTINGS UI
    ========================================= */

    appArea.innerHTML = `

        <div class="grid">

            <!-- LANGUAGE -->

            <div class="card">

                <h2>🌐 Language</h2>

                <p style="color:#9db3c9;margin:10px 0;">
                    भाषा छनोट गर्नुहोस्
                </p>

                <select
                    id="languageSetting"
                    class="input">

                    <option value="ne">
                        नेपाली
                    </option>

                    <option value="en">
                        English
                    </option>

                    <option value="hi">
                        हिन्दी
                    </option>

                    <option value="zh">
                        中文
                    </option>

                    <option value="ja">
                        日本語
                    </option>

                    <option value="ko">
                        한국어
                    </option>

                    <option value="ar">
                        العربية
                    </option>

                </select>

            </div>


            <!-- THEME -->

            <div class="card">

                <h2>🎨 Theme</h2>

                <p style="color:#9db3c9;margin:10px 0;">
                    Website appearance
                </p>

                <button
                    class="btn"
                    id="themeBtn"
                    type="button">

                    🌙 Dark Mode

                </button>

            </div>


            <!-- NOTIFICATION -->

            <div class="card">

                <h2>🔔 Notifications</h2>

                <p style="color:#9db3c9;margin:10px 0;">
                    सबै notification control गर्नुहोस्
                </p>

                <button
                    class="btn secondary"
                    id="notificationBtn"
                    type="button">
                </button>

            </div>


            <!-- IPO ALERT -->

            <div class="card">

                <h2>🚀 IPO Alert</h2>

                <p style="color:#9db3c9;margin:10px 0;">
                    नयाँ IPO खुलेपछि सूचना
                </p>

                <button
                    class="btn secondary"
                    id="ipoBtn"
                    type="button">
                </button>

            </div>


            <!-- PRICE ALERT -->

            <div class="card">

                <h2>📈 Price Alert</h2>

                <p style="color:#9db3c9;margin:10px 0;">
                    Share price alert
                </p>

                <button
                    class="btn secondary"
                    id="priceBtn"
                    type="button">
                </button>

            </div>


            <!-- SECURITY -->

            <div class="card">

                <h2>🔐 Security Alert</h2>

                <p style="color:#9db3c9;margin:10px 0;">
                    Login र security notification
                </p>

                <button
                    class="btn secondary"
                    id="securityBtn"
                    type="button">
                </button>

            </div>


            <!-- 2FA -->

            <div class="card">

                <h2>🛡️ Two-Factor Authentication</h2>

                <p style="color:#9db3c9;margin:10px 0;">
                    Account security बढाउनुहोस्
                </p>

                <button
                    class="btn"
                    id="twoFABtn"
                    type="button">
                </button>

            </div>


            <!-- AUTO LOCK -->

            <div class="card">

                <h2>🔒 Auto Lock</h2>

                <p style="color:#9db3c9;margin:10px 0;">
                    Account automatic lock
                </p>

                <button
                    class="btn secondary"
                    id="autoLockBtn"
                    type="button">
                </button>

            </div>


            <!-- DATA -->

            <div class="card">

                <h2>💾 Data</h2>

                <p style="color:#9db3c9;margin:10px 0;">
                    Demo settings manage गर्नुहोस्
                </p>

                <button
                    class="btn secondary"
                    id="exportBtn"
                    type="button">

                    📥 Export Settings

                </button>

                <br><br>

                <button
                    class="btn secondary"
                    id="resetBtn"
                    type="button">

                    ♻️ Reset Settings

                </button>

            </div>


            <!-- BACK -->

            <div class="card">

                <h2>↩️ Navigation</h2>

                <p style="color:#9db3c9;margin:10px 0;">
                    Previous page मा फर्कनुहोस्
                </p>

                <button
                    class="btn secondary"
                    id="backBtn"
                    type="button">

                    ← Back

                </button>

            </div>

        </div>


        <div
            id="settingsStatus"
            class="notice">

            ⚙️ Settings ready

        </div>

    `;


    /* =========================================
       ELEMENTS
    ========================================= */

    const language =
        document.getElementById("languageSetting");

    const themeBtn =
        document.getElementById("themeBtn");

    const notificationBtn =
        document.getElementById("notificationBtn");

    const ipoBtn =
        document.getElementById("ipoBtn");

    const priceBtn =
        document.getElementById("priceBtn");

    const securityBtn =
        document.getElementById("securityBtn");

    const twoFABtn =
        document.getElementById("twoFABtn");

    const autoLockBtn =
        document.getElementById("autoLockBtn");

    const exportBtn =
        document.getElementById("exportBtn");

    const resetBtn =
        document.getElementById("resetBtn");

    const backBtn =
        document.getElementById("backBtn");

    const status =
        document.getElementById("settingsStatus");


    /* =========================================
       STATUS MESSAGE
    ========================================= */

    function showStatus(message) {

        status.innerText = message;

        clearTimeout(window.niStatusTimer);

        window.niStatusTimer =
            setTimeout(function () {

                status.innerText =
                    "⚙️ Settings ready";

            }, 2000);

    }


    /* =========================================
       UPDATE BUTTONS
    ========================================= */

    function updateButtons() {

        notificationBtn.innerText =
            settings.notifications
                ? "🔔 ON"
                : "🔕 OFF";

        ipoBtn.innerText =
            settings.ipoAlert
                ? "🚀 ON"
                : "🚫 OFF";

        priceBtn.innerText =
            settings.priceAlert
                ? "📈 ON"
                : "🚫 OFF";

        securityBtn.innerText =
            settings.securityAlert
                ? "🔐 ON"
                : "🚫 OFF";

        twoFABtn.innerText =
            settings.twoFA
                ? "🛡️ Enabled"
                : "Enable 2FA";

        autoLockBtn.innerText =
            settings.autoLock
                ? "🔒 Enabled"
                : "Enable Auto Lock";

        themeBtn.innerText =
            settings.theme === "dark"
                ? "🌙 Dark Mode"
                : "☀️ Light Mode";

        language.value =
            settings.language;

    }


    /* =========================================
       SAVE
    ========================================= */

    function saveSettings() {

        localStorage.setItem(
            "ni_theme",
            settings.theme
        );

        localStorage.setItem(
            "ni_language",
            settings.language
        );

        localStorage.setItem(
            "ni_notifications",
            settings.notifications
                ? "on"
                : "off"
        );

        localStorage.setItem(
            "ni_ipo_alert",
            settings.ipoAlert
                ? "on"
                : "off"
        );

        localStorage.setItem(
            "ni_price_alert",
            settings.priceAlert
                ? "on"
                : "off"
        );

        localStorage.setItem(
            "ni_security_alert",
            settings.securityAlert
                ? "on"
                : "off"
        );

        localStorage.setItem(
            "ni_2fa",
            settings.twoFA
                ? "on"
                : "off"
        );

        localStorage.setItem(
            "ni_autolock",
            settings.autoLock
                ? "on"
                : "off"
        );

    }


    /* =========================================
       LANGUAGE
    ========================================= */

    language.addEventListener(
        "change",
        function () {

            settings.language =
                language.value;

            saveSettings();

            showStatus(
                "🌐 Language setting saved"
            );

        }
    );


    /* =========================================
       THEME
    ========================================= */

    themeBtn.addEventListener(
        "click",
        function () {

            settings.theme =
                settings.theme === "dark"
                    ? "light"
                    : "dark";

            saveSettings();

            updateButtons();

            showStatus(
                settings.theme === "dark"
                    ? "🌙 Dark Mode selected"
                    : "☀️ Light Mode selected"
            );

        }
    );


    /* =========================================
       NOTIFICATIONS
    ========================================= */

    notificationBtn.addEventListener(
        "click",
        function () {

            settings.notifications =
                !settings.notifications;

            saveSettings();

            updateButtons();

            showStatus(
                settings.notifications
                    ? "🔔 Notifications ON"
                    : "🔕 Notifications OFF"
            );

        }
    );


    /* =========================================
       IPO ALERT
    ========================================= */

    ipoBtn.addEventListener(
        "click",
        function () {

            settings.ipoAlert =
                !settings.ipoAlert;

            saveSettings();

            updateButtons();

            showStatus(
                settings.ipoAlert
                    ? "🚀 IPO Alert ON"
                    : "🚫 IPO Alert OFF"
            );

        }
    );


    /* =========================================
       PRICE ALERT
    ========================================= */

    priceBtn.addEventListener(
        "click",
        function () {

            settings.priceAlert =
                !settings.priceAlert;

            saveSettings();

            updateButtons();

            showStatus(
                settings.priceAlert
                    ? "📈 Price Alert ON"
                    : "🚫 Price Alert OFF"
            );

        }
    );


    /* =========================================
       SECURITY ALERT
    ========================================= */

    securityBtn.addEventListener(
        "click",
        function () {

            settings.securityAlert =
                !settings.securityAlert;

            saveSettings();

            updateButtons();

            showStatus(
                settings.securityAlert
                    ? "🔐 Security Alert ON"
                    : "🚫 Security Alert OFF"
            );

        }
    );


    /* =========================================
       2FA
    ========================================= */

    twoFABtn.addEventListener(
        "click",
        function () {

            settings.twoFA =
                !settings.twoFA;

            saveSettings();

            updateButtons();

            showStatus(
                settings.twoFA
                    ? "🛡️ Demo 2FA enabled"
                    : "🛡️ Demo 2FA disabled"
            );

        }
    );


    /* =========================================
       AUTO LOCK
    ========================================= */

    autoLockBtn.addEventListener(
        "click",
        function () {

            settings.autoLock =
                !settings.autoLock;

            saveSettings();

            updateButtons();

            showStatus(
                settings.autoLock
                    ? "🔒 Auto Lock enabled"
                    : "🔓 Auto Lock disabled"
            );

        }
    );


    /* =========================================
       EXPORT SETTINGS
    ========================================= */

    exportBtn.addEventListener(
        "click",
        function () {

            const data =
                JSON.stringify(
                    settings,
                    null,
                    2
                );

            const blob =
                new Blob(
                    [data],
                    {
                        type:
                        "application/json"
                    }
                );

            const url =
                URL.createObjectURL(blob);

            const link =
                document.createElement("a");

            link.href = url;

            link.download =
                "nepal-invest-settings.json";

            document.body.appendChild(link);

            link.click();

            link.remove();

            URL.revokeObjectURL(url);

            showStatus(
                "📥 Settings exported"
            );

        }
    );


    /* =========================================
       RESET SETTINGS
    ========================================= */

    resetBtn.addEventListener(
        "click",
        function () {

            const confirmReset =
                confirm(
                    "सबै settings reset गर्ने?"
                );

            if (!confirmReset) {
                return;
            }

            localStorage.removeItem(
                "ni_theme"
            );

            localStorage.removeItem(
                "ni_language"
            );

            localStorage.removeItem(
                "ni_notifications"
            );

            localStorage.removeItem(
                "ni_ipo_alert"
            );

            localStorage.removeItem(
                "ni_price_alert"
            );

            localStorage.removeItem(
                "ni_security_alert"
            );

            localStorage.removeItem(
                "ni_2fa"
            );

            localStorage.removeItem(
                "ni_autolock"
            );

            settings.theme = "dark";
            settings.language = "ne";
            settings.notifications = true;
            settings.ipoAlert = true;
            settings.priceAlert = true;
            settings.securityAlert = true;
            settings.twoFA = false;
            settings.autoLock = false;

            updateButtons();

            showStatus(
                "♻️ Settings reset भयो"
            );

        }
    );


    /* =========================================
       BACK BUTTON
    ========================================= */

    backBtn.addEventListener(
        "click",
        function () {

            if (
                document.referrer &&
                document.referrer !==
                window.location.href
            ) {

                window.history.back();

            } else {

                window.location.href =
                    "index.html";

            }

        }
    );


    /* =========================================
       INITIALIZE
    ========================================= */

    updateButtons();

})();