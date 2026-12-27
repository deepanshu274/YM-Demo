/**
 * YoungMark Global Advisory - Light and Dark Theme
 *
 * Loaded in the <head> before the stylesheet, so a page never flashes the
 * wrong theme. Follows the visitor's device setting until they use the header
 * button; that choice is then remembered in their browser.
 *
 * Colors for each theme are at the top of css/style.css.
 */
(function () {
  const STORAGE_KEY = 'ym_color_theme';
  const root = document.documentElement;
  const deviceDark = window.matchMedia('(prefers-color-scheme: dark)');

  function savedTheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch (e) {
      return null; // storage blocked: follow the device
    }
  }

  function syncButtons() {
    const isDark = root.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('.theme-toggle').forEach((button) => {
      button.setAttribute('aria-pressed', String(isDark));
      button.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    });
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    syncButtons();
    document.dispatchEvent(new CustomEvent('ym:themechange'));
  }

  // The content editor (admin.html) previews its light theme colors in a frame.
  const inEditorPreview = window.parent !== window;
  const preferredTheme = () => inEditorPreview ? 'light' :
    savedTheme() || (deviceDark.matches ? 'dark' : 'light');

  applyTheme(preferredTheme());
  document.addEventListener('DOMContentLoaded', syncButtons);

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.theme-toggle')) return;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (err) {
      /* storage blocked: the choice lasts for this page only */
    }
    applyTheme(next);
  });

  // Keep up with the device setting and with other open tabs.
  const refresh = () => applyTheme(preferredTheme());
  if (deviceDark.addEventListener) deviceDark.addEventListener('change', refresh);
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) refresh();
  });
})();
