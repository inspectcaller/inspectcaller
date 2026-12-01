
"use strict";

/* =====================================
   INSPECT CALLER - GLOBAL SCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* GLOBAL CONFIGURATION */

    const CONFIG = {
        websiteName: "INSPECT CALLER",
        home: "index.html",
        login: "login.html",
        register: "register.html",
        dashboard: "dashboard.html",
        privacy: "privacy-policy.html",
        cookie: "cookie-policy.html"
    };


    /* =====================================
       MOBILE NAVIGATION
    ===================================== */

    const menuButton = document.getElementById("menuToggle");
    const navigation = document.getElementById("mainNav");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("active");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("active");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    /* =====================================
       ACTIVE NAVIGATION
    ===================================== */

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    document.querySelectorAll("nav a").forEach(function (link) {

        const href = link.getAttribute("href");

        if (href === currentPage) {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        }

    });


    /* =====================================
       FOOTER YEAR
    ===================================== */

    document.querySelectorAll(".current-year").forEach(function (element) {

        element.textContent = new Date().getFullYear();

    });


    /* =====================================
       BACK TO TOP
    ===================================== */

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            backToTop.style.display =
                window.scrollY > 400 ? "block" : "none";

        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================
       GLOBAL SEARCH
    ===================================== */

    const searchButton = document.getElementById("globalSearchBtn");
    const searchInput = document.getElementById("globalSearch");

    const searchPages = [
        { name: "Home", keywords: ["home", "main"], url: "index.html" },
        { name: "About", keywords: ["about", "company"], url: "about.html" },
        { name: "Features", keywords: ["features", "services"], url: "features.html" },
        { name: "AI Chat", keywords: ["ai", "chat"], url: "ai-chat.html" },
        { name: "Phone Checker", keywords: ["phone", "number"], url: "phone-checker.html" },
        { name: "QR Scanner", keywords: ["qr", "code"], url: "qr-scanner.html" },
        { name: "Email Checker", keywords: ["email"], url: "email-checker.html" },
        { name: "Facebook Scanner", keywords: ["facebook", "social"], url: "facebook-scanner.html" },
        { name: "Telegram Scanner", keywords: ["telegram"], url: "telegram-scanner.html" },
        { name: "WhatsApp Scanner", keywords: ["whatsapp"], url: "whatsapp-scanner.html" },
        { name: "Fraud Scanner", keywords: ["fraud", "scam", "link", "website"], url: "scanner.html" },
        { name: "Report Fraud", keywords: ["report", "complaint"], url: "report.html" },
        { name: "Contact", keywords: ["contact", "support"], url: "contact.html" },
        { name: "Login", keywords: ["login", "signin"], url: "login.html" },
        { name: "Register", keywords: ["register", "signup"], url: "register.html" },
        { name: "Privacy Policy", keywords: ["privacy"], url: "privacy-policy.html" }
    ];

    function performSearch() {

        if (!searchInput) return;

        const query = searchInput.value.trim().toLowerCase();

        if (!query) {
            showNotification("Please enter something to search.");
            return;
        }

        const found = searchPages.find(function (page) {

            return page.name.toLowerCase().includes(query) ||
                page.keywords.some(function (keyword) {
                    return keyword.includes(query);
                });

        });

        if (found) {

            window.location.href = found.url;

        } else {

            showNotification("No matching page found.");

        }

    }

    if (searchButton) {
        searchButton.addEventListener("click", performSearch);
    }

    if (searchInput) {

        searchInput.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {
                performSearch();
            }

        });

    }


    /* =====================================
       COOKIE CONSENT
    ===================================== */

    const cookieBanner = document.getElementById("cookieBanner");
    const acceptCookies = document.getElementById("acceptCookies");
    const rejectCookies = document.getElementById("rejectCookies");

    function getCookieChoice() {

        try {
            return localStorage.getItem("inspectCallerCookieConsent");
        } catch (error) {
            return null;
        }

    }

    function saveCookieChoice(choice) {

        try {

            localStorage.setItem(
                "inspectCallerCookieConsent",
                choice
            );

        } catch (error) {

            console.warn("Cookie preference could not be saved.");

        }

        if (cookieBanner) {
            cookieBanner.style.display = "none";
        }

    }

    if (cookieBanner && !getCookieChoice()) {

        cookieBanner.style.display = "block";

    }

    if (acceptCookies) {

        acceptCookies.addEventListener("click", function () {

            saveCookieChoice("accepted");

        });

    }

    if (rejectCookies) {

        rejectCookies.addEventListener("click", function () {

            saveCookieChoice("rejected");

        });

    }


    /* =====================================
       NOTIFICATION SYSTEM
    ===================================== */

    window.showNotification = function (message, type = "info") {

        let notification = document.getElementById("icNotification");

        if (!notification) {

            notification = document.createElement("div");

            notification.id = "icNotification";

            notification.style.cssText = `
                position:fixed;
                bottom:25px;
                right:20px;
                z-index:99999;
                max-width:320px;
                padding:15px 20px;
                border-radius:12px;
                background:#073b70;
                color:#ffffff;
                border:1px solid #54cfff;
                box-shadow:0 8px 25px #0005;
                font-family:Arial,sans-serif;
            `;

            document.body.appendChild(notification);

        }

        notification.textContent = message;

        notification.dataset.type = type;

        notification.style.display = "block";

        if (notification.hideTimer) {
            clearTimeout(notification.hideTimer);
        }

        notification.hideTimer = setTimeout(function () {

            notification.style.display = "none";

        }, 3500);

    };


    /* =====================================
       PASSWORD VISIBILITY
    ===================================== */

    document.querySelectorAll("[data-toggle-password]").forEach(function (button) {

        button.addEventListener("click", function () {

            const targetId = button.getAttribute("data-toggle-password");

            const field = document.getElementById(targetId);

            if (!field) return;

            if (field.type === "password") {

                field.type = "text";
                button.textContent = "Hide";

            } else {

                field.type = "password";
                button.textContent = "Show";

            }

        });

    });


    /* =====================================
       SMOOTH SCROLL
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* =====================================
       GLOBAL SECURITY HELPERS
    ===================================== */

    window.InspectCaller = {

        config: CONFIG,

        isValidEmail: function (email) {

            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        },

        isValidURL: function (url) {

            try {

                const parsed = new URL(url);

                return ["http:", "https:"].includes(parsed.protocol);

            } catch (error) {

                return false;

            }

        },

        copyText: async function (text) {

            try {

                await navigator.clipboard.writeText(text);

                showNotification("Copied successfully.", "success");

                return true;

            } catch (error) {

                showNotification("Unable to copy text.", "error");

                return false;

            }

        }

    };


    /* =====================================
       PAGE INITIALIZATION
    ===================================== */

    console.log(
        "INSPECT CALLER initialized successfully."
    );

});
