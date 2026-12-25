const dialog = document.getElementById('md');
const dialogTitle = document.getElementById('mdTitle');
const dialogDuration = document.getElementById('mdDuration');
const dialogInfo = document.getElementById('mdInfo');
const closeButton = dialog?.querySelector('.dialog-header .btn-close');

if (dialog && dialogTitle && dialogDuration && dialogInfo) {
  let lastTrigger = null;

  dialog.addEventListener('show.bs.dialog', (event) => {
    const trigger = event.relatedTarget;
    lastTrigger = trigger instanceof HTMLElement ? trigger : null;
    dialogTitle.textContent = trigger?.dataset.title || 'Thông tin địa danh';

    const duration = trigger?.dataset.duration?.trim() || '';
    dialogDuration.textContent = duration ? `Thời lượng: ${duration}` : '';
    dialogDuration.classList.toggle('d-none', !duration);

    dialogInfo.textContent = trigger?.dataset.info || 'Đang cập nhật thông tin chi tiết.';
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
