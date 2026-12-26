const darkScheme = window.matchMedia('(prefers-color-scheme: dark)');
const syncColorScheme = (event) => {
  document.documentElement.setAttribute('data-bs-theme', event.matches ? 'dark' : 'light');
};
syncColorScheme(darkScheme);
darkScheme.addEventListener('change', syncColorScheme);

const dialog = document.getElementById('md');
const dialogTitle = document.getElementById('mdTitle');
const dialogBody = document.getElementById('mdBody');
const closeButton = dialog?.querySelector('.dialog-header .btn-close');

if (dialog && dialogTitle && dialogBody) {
  let lastTrigger = null;

  dialog.addEventListener('show.bs.dialog', (event) => {
    const trigger = event.relatedTarget;
    lastTrigger = trigger instanceof HTMLElement ? trigger : null;
    dialogTitle.textContent = trigger?.dataset.title || 'Thông tin địa danh';

    const nodes = [];
    const duration = trigger?.dataset.duration?.trim() || '';
    if (duration) {
      const durationBadge = document.createElement('span');
      durationBadge.className = 'badge theme-danger mb-3 scenic-dialog-duration';
      durationBadge.textContent = `Thời lượng: ${duration}`;
      nodes.push(durationBadge);
    }

    const infoParagraph = document.createElement('p');
    infoParagraph.className = 'mb-0';
    infoParagraph.textContent = trigger?.dataset.info || 'Đang cập nhật thông tin chi tiết.';
    nodes.push(infoParagraph);

    dialogBody.replaceChildren(...nodes);
    window.requestAnimationFrame(() => closeButton?.focus());
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', () => {
    lastTrigger?.focus();
  });
}

// Fallback for older browsers without native <details name="ac"> exclusivity
const accordionItems = Array.from(document.querySelectorAll('#ac details[name="ac"]'));
accordionItems.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    accordionItems.forEach((other) => {
      if (other !== item && other.open) {
        other.open = false;
      }
    });
  });
});
