(function () {
  'use strict';

  const DARK_CLASS = 'toi';
  const STATUS_TEXT = {
    dark: 'Đây là giao diện ở chế độ TỐI (đang bật).',
    light: 'Đây là giao diện ở chế độ SÁNG (đang bật).',
  };

  const toggleBtn = document.getElementById('themeToggle');
  const statusEl = document.getElementById('themeStatus');

  if (!toggleBtn || !statusEl) {
    return;
  }

  function syncTheme() {
    const isDark = document.body.classList.contains(DARK_CLASS);
    toggleBtn.setAttribute('aria-checked', String(isDark));
    toggleBtn.title = isDark ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối';
    statusEl.textContent = isDark ? STATUS_TEXT.dark : STATUS_TEXT.light;
  }

  function toggleTheme() {
    document.body.classList.toggle(DARK_CLASS);
    syncTheme();
  }

  syncTheme();
})();
