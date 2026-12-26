const darkScheme = window.matchMedia('(prefers-color-scheme: dark)');
const syncColorScheme = (event) => {
  document.documentElement.setAttribute('data-bs-theme', event.matches ? 'dark' : 'light');
};
syncColorScheme(darkScheme);
darkScheme.addEventListener('change', syncColorScheme);

const navLinks = Array.from(document.querySelectorAll('.sidebar .nav-link'));
const setActiveLink = (activeLink) => {
  navLinks.forEach((link) => {
    const isActive = link === activeLink;
    link.classList.toggle('active', isActive);
    link.classList.toggle('bg-primary', isActive);
    link.classList.toggle('rounded', isActive);
    link.classList.toggle('fg-opacity-50', !isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
};

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    setActiveLink(link);
  });
});

const addDialog = document.getElementById('addAssignmentDialog');
const addForm = document.getElementById('addAssignmentForm');
const nameInput = document.getElementById('assignmentName');
const statusSelect = document.getElementById('assignmentStatus');
const chapterList = document.querySelector('.chapter-progress .list-group');
const notice = document.getElementById('dashboardNotice');
const noticeText = document.getElementById('dashboardNoticeText');
const noticeClose = notice?.querySelector('.dashboard-notice-close');
const addBtn = document.querySelector('.btn-add-assignment');

const setFieldValidity = (input, isInvalid) => {
  input.classList.toggle('is-invalid', isInvalid);
  if (isInvalid) {
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.removeAttribute('aria-invalid');
  }
};

if (addDialog && addForm && nameInput && statusSelect && chapterList && notice && noticeText) {
  addDialog.addEventListener('show.bs.dialog', () => {
    addForm.reset();
    nameInput.setCustomValidity('');
    setFieldValidity(nameInput, false);
    window.requestAnimationFrame(() => nameInput.focus());
  });

  addDialog.addEventListener('click', (event) => {
    if (event.target === addDialog) {
      addDialog.close();
    }
  });

  noticeClose?.addEventListener('click', () => {
    notice.classList.add('d-none');
    noticeText.textContent = '';
    addBtn?.focus();
  });

  nameInput.addEventListener('input', () => {
    nameInput.setCustomValidity('');
    setFieldValidity(nameInput, false);
  });

  addForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = nameInput.value.trim();
    if (!title) {
      nameInput.setCustomValidity('Vui lòng nhập tên bài tập hoặc chương.');
      setFieldValidity(nameInput, true);
      nameInput.focus();
      return;
    }

    setFieldValidity(nameInput, false);
    const [badgeTheme, badgeLabel] = statusSelect.value.split('|');
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';

    const titleSpan = document.createElement('span');
    titleSpan.textContent = title;
    const badgeSpan = document.createElement('span');
    badgeSpan.className = `badge ${badgeTheme}`;
    badgeSpan.textContent = badgeLabel;

    li.append(titleSpan, badgeSpan);
    chapterList.appendChild(li);

    noticeText.textContent = `Đã thêm "${title}" (${badgeLabel}) vào danh sách tiến độ.`;
    notice.classList.remove('d-none');
    addDialog.close();
    addBtn?.focus();
  });
}
