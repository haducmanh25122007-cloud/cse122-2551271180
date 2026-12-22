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
  const filterButtons = Array.from(document.querySelectorAll('.nut-hieu-ung'));
  const statusEl = document.getElementById('activeFilterStatus');

  if (!roseImage || !filterButtons.length) {
    return;
  }

  function applyFilter(fxClass, label) {
    if (!FILTER_CLASSES.includes(fxClass)) {
      return;
    }

    roseImage.classList.remove(...FILTER_CLASSES);
    roseImage.classList.add(fxClass);
    roseImage.dataset.activeFx = fxClass;

    filterButtons.forEach((btn) => {
      const isActive = btn.dataset.fx === fxClass;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    if (statusEl && label) {
      statusEl.textContent = `Hiệu ứng đang bật: ${label}`;
    }
  }

  filterButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.fx, btn.textContent.trim());
    });

    btn.addEventListener('keydown', (event) => {
      let nextIndex = -1;
      if (event.key === 'ArrowRight') {
        nextIndex = (index + 1) % filterButtons.length;
      } else if (event.key === 'ArrowLeft') {
        nextIndex = (index - 1 + filterButtons.length) % filterButtons.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = filterButtons.length - 1;
      }

      if (nextIndex !== -1) {
        event.preventDefault();
        const nextBtn = filterButtons[nextIndex];
        nextBtn.focus();
        applyFilter(nextBtn.dataset.fx, nextBtn.textContent.trim());
      }
    });
  });

  applyFilter('fx-gray', 'Gray');
})();
