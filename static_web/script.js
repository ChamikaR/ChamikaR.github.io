(function () {
  const STORAGE_KEY = "site_consent_choice_v1";
  const banner = document.getElementById("cookie-banner");
  const acceptBtn = document.getElementById("accept-cookies-btn");
  const declineBtn = document.getElementById("decline-cookies-btn");
  const openBtn = document.getElementById("open-consent-btn");
  const statusEl = document.getElementById("consent-status");

  let analyticsLoaded = false;

  function enableOptionalAnalytics() {
    if (analyticsLoaded) return;
    analyticsLoaded = true;
    // Place optional analytics script initialization here only AFTER user consent is granted.
  }

  function updateStatusLabel(choice) {
    if (!statusEl) return;
    if (choice === "granted") {
      statusEl.textContent = "Consent status: Analytics allowed";
    } else if (choice === "denied") {
      statusEl.textContent = "Consent status: Essential only";
    } else {
      statusEl.textContent = "Consent status: Not set";
    }
  }

  function saveChoice(choice) {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch (_) {
      // Ignore storage errors in restricted browsing modes
    }
    updateStatusLabel(choice);
    if (choice === "granted") {
      enableOptionalAnalytics();
    }
    if (banner) {
      banner.hidden = true;
    }
  }

  let savedChoice = null;
  try {
    savedChoice = localStorage.getItem(STORAGE_KEY);
  } catch (_) {
    savedChoice = null;
  }

  updateStatusLabel(savedChoice);

  if (savedChoice === "granted") {
    enableOptionalAnalytics();
  } else if (!savedChoice && banner) {
    banner.hidden = false;
  }

  if (acceptBtn) {
    acceptBtn.addEventListener("click", function () {
      saveChoice("granted");
    });
  }

  if (declineBtn) {
    declineBtn.addEventListener("click", function () {
      saveChoice("denied");
    });
  }

  if (openBtn && banner) {
    openBtn.addEventListener("click", function () {
      banner.hidden = false;
    });
  }

  // Mobile navigation toggle
  const navToggle = document.getElementById("nav-toggle-btn");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
