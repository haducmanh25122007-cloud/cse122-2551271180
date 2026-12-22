(function () {
  'use strict';

  const FILTER_CLASSES = [
    'fx-gray',
    'fx-xray',
    'fx-invert',
    'fx-fliph',
    'fx-flipv',
    'fx-glow',
    'fx-shadow',
    'fx-bold-shadow',
    'fx-drop-shadow',
    'fx-blur',
    'fx-wave',
    'fx-mask',
    'fx-alpha',
  ];

  const roseImage = document.getElementById('roseImage');
  const filterButtons = document.querySelectorAll('.nut-hieu-ung');
  const statusEl = document.getElementById('activeFilterStatus');

  if (!roseImage || !filterButtons.length) {
    return;
  }

  window.__ex20Ready = {
    count: FILTER_CLASSES.length,
    hasStatus: Boolean(statusEl),
  };
})();
