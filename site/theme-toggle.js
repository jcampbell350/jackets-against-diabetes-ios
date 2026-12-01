(() => {
  const STORAGE_KEY = "jad-theme";
  const LIGHT = "light";
  const DARK = "dark";
  const THEME_COLORS = { dark: "#070f1d", light: "#e6f0fb" };

  // Safari (private browsing / some iOS settings) can throw on localStorage access.
  const readTheme = () => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  };

  const saveTheme = (theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      /* storage unavailable; theme still applies for this page */
    }
  };

  // Tints the iOS Safari status bar / toolbar to match the current theme.
  const setThemeColor = (theme) => {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", THEME_COLORS[theme]);
  };

  const applyTheme = (theme) => {
    const isLight = theme === LIGHT;
    document.body.classList.toggle("light-mode", isLight);
    document.documentElement.classList.toggle("light-mode", isLight);
    setThemeColor(isLight ? LIGHT : DARK);
    const toggleBtn = document.querySelector(".theme-toggle-btn");
    if (toggleBtn) {
      toggleBtn.textContent = isLight ? "🌙" : "☀️";
      toggleBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
      toggleBtn.setAttribute("title", isLight ? "Switch to dark mode" : "Switch to light mode");
    }
  };

  applyTheme(readTheme() === LIGHT ? LIGHT : DARK);

  const toggleBtn = document.querySelector(".theme-toggle-btn");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("light-mode") ? DARK : LIGHT;
    saveTheme(nextTheme);
    applyTheme(nextTheme);
  });
})();

// iOS Safari only applies :active styles when a touchstart listener exists.
document.addEventListener("touchstart", () => {}, { passive: true });

// Tap-to-show tooltips for touch devices (iPhone / iPad), which have no hover.
(() => {
  const coarse = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  if (!coarse) return;

  document.documentElement.classList.add("touch-tooltips");

  const tip = document.createElement("div");
  tip.className = "ios-tooltip";
  tip.setAttribute("role", "tooltip");
  tip.hidden = true;
  document.body.appendChild(tip);

  let current = null;

  const hide = () => {
    tip.hidden = true;
    current = null;
  };

  const show = (el) => {
    const text = el.getAttribute("title");
    if (!text) return;
    tip.textContent = text;
    tip.hidden = false;
    const rect = el.getBoundingClientRect();
    const width = Math.min(280, window.innerWidth - 24);
    tip.style.maxWidth = width + "px";
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12));
    tip.style.left = left + "px";
    tip.style.top = rect.bottom + 8 + "px";
    const tipRect = tip.getBoundingClientRect();
    if (tipRect.bottom > window.innerHeight - 12) {
      tip.style.top = Math.max(12, rect.top - tipRect.height - 8) + "px";
    }
    current = el;
  };

  document.addEventListener("click", (event) => {
    const host = event.target.closest("[title]");
    if (!host || host.closest("a, button, .nav-link, .nav-logo")) {
      hide();
      return;
    }
    if (host === current) {
      hide();
      return;
    }
    show(host);
  });

  window.addEventListener("scroll", hide, { passive: true });
  window.addEventListener("resize", hide);
  window.addEventListener("orientationchange", hide);
  document.addEventListener("touchmove", hide, { passive: true });
})();
