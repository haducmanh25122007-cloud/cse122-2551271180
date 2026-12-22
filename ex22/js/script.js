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

  window.__ex22ThemeConfig = {
    darkClass: DARK_CLASS,
    labels: STATUS_TEXT,
  };
})();
