(function () {
  'use strict';

  const DARK_CLASS = 'toi';
  const STORAGE_KEY = 'ex22_theme';
  const STATUS_TEXT = {
    dark: 'Đây là giao diện ở chế độ TỐI (đang bật).',
    light: 'Đây là giao diện ở chế độ SÁNG (đang bật).',
  };

  const toggleBtn = document.getElementById('themeToggle');
  const statusEl = document.getElementById('themeStatus');

  if (!toggleBtn || !statusEl) {
    return;
  }

  function readSavedTheme() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (_err) {
      return null;
    }
  }

  function saveTheme(isDark) {
    try {
      window.localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch (_err) {
      // Ignore storage errors in restricted environments.
    }
  }

  function syncTheme() {
    const isDark = document.body.classList.contains(DARK_CLASS);
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    toggleBtn.setAttribute('aria-checked', String(isDark));
    toggleBtn.title = isDark ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối';
    statusEl.textContent = isDark ? STATUS_TEXT.dark : STATUS_TEXT.light;
  }

  function toggleTheme() {
    const isDark = document.body.classList.toggle(DARK_CLASS);
    saveTheme(isDark);
    syncTheme();
  }

  const saved = readSavedTheme();
  if (saved === 'light') {
    document.body.classList.remove(DARK_CLASS);
  } else if (saved === 'dark') {
    document.body.classList.add(DARK_CLASS);
  }

  toggleBtn.addEventListener('click', toggleTheme);
  syncTheme();
})();
