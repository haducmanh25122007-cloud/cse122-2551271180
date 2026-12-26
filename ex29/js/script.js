const darkScheme = window.matchMedia('(prefers-color-scheme: dark)');
const syncColorScheme = (event) => {
  document.documentElement.setAttribute('data-bs-theme', event.matches ? 'dark' : 'light');
};
syncColorScheme(darkScheme);
darkScheme.addEventListener('change', syncColorScheme);

const pagination = document.getElementById('studentPagination');
const tableBody = document.querySelector('table tbody');
const summary = document.getElementById('paginationSummary');
const status = document.getElementById('paginationStatus');

if (pagination && tableBody && summary && status) {
  const pageOneRows = Array.from(tableBody.querySelectorAll('tr')).map((tr) => {
    const cells = tr.querySelectorAll('th, td');
    const score = cells[4]?.textContent?.trim() || '0';
    const passed = cells[5]?.querySelector('.badge')?.classList.contains('theme-success') ?? true;
    return {
      no: cells[0]?.textContent?.trim() || '',
      id: cells[1]?.textContent?.trim() || '',
      name: cells[2]?.textContent?.trim() || '',
      className: cells[3]?.textContent?.trim() || '',
      score,
      status: passed ? 'Đạt' : 'Thi lại',
      passed,
    };
  });

  const pages = [
    pageOneRows,
    [
      { no: '6', id: '2251172006', name: 'Đỗ Quang Huy', className: '64CNTT1', score: '8.0', status: 'Đạt', passed: true },
      { no: '7', id: '2251172007', name: 'Vũ Mai Linh', className: '64HTTT1', score: '7.4', status: 'Đạt', passed: true },
      { no: '8', id: '2251172008', name: 'Bùi Đức Nam', className: '64KTPM1', score: '4.6', status: 'Thi lại', passed: false },
      { no: '9', id: '2251172009', name: 'Ngô Thanh Thảo', className: '64HTTT1', score: '8.9', status: 'Đạt', passed: true },
      { no: '10', id: '2251172010', name: 'Đặng Tuấn Kiệt', className: '64KTPM2', score: '7.2', status: 'Đạt', passed: true },
    ],
    [
      { no: '11', id: '2251172011', name: 'Phan Ngọc Ánh', className: '64CNTT1', score: '9.3', status: 'Đạt', passed: true },
      { no: '12', id: '2251172012', name: 'Trương Minh Quân', className: '64KTPM1', score: '6.8', status: 'Đạt', passed: true },
      { no: '13', id: '2251172013', name: 'Lý Bảo Trâm', className: '64HTTT1', score: '8.4', status: 'Đạt', passed: true },
      { no: '14', id: '2251172014', name: 'Hồ Văn Phúc', className: '64KTPM2', score: '4.5', status: 'Thi lại', passed: false },
      { no: '15', id: '2251172015', name: 'Mai Gia Hân', className: '64CNTT1', score: '8.7', status: 'Đạt', passed: true },
    ],
  ];

  const totalStudents = pages.reduce((sum, list) => sum + list.length, 0);
  const totalPages = pages.length;
  const pageLinks = Array.from(pagination.querySelectorAll('.page-link[data-page]'));
  const numberLinks = pageLinks.filter((link) => /^\d+$/.test(link.dataset.page));
  const prevLink = pageLinks.find((link) => link.dataset.page === 'prev');
  const nextLink = pageLinks.find((link) => link.dataset.page === 'next');
  let currentPage = 1;

  const renderRows = (rows) => {
    const fragment = document.createDocumentFragment();
    rows.forEach((student) => {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = student.no;
      tr.appendChild(th);

      [student.id, student.name, student.className, student.score].forEach((val) => {
        const td = document.createElement('td');
        td.textContent = val;
        tr.appendChild(td);
      });

      const statusTd = document.createElement('td');
      const badge = document.createElement('span');
      badge.className = `badge ${student.passed ? 'theme-success' : 'theme-warning'}`;
      badge.textContent = student.status;
      statusTd.appendChild(badge);
      tr.appendChild(statusTd);
      fragment.appendChild(tr);
    });
    tableBody.replaceChildren(fragment);
  };

  const toggleDisabled = (link, disabled) => {
    if (!link) return;
    link.parentElement?.classList.toggle('disabled', disabled);
    if (disabled) {
      link.setAttribute('aria-disabled', 'true');
      link.setAttribute('tabindex', '-1');
    } else {
      link.removeAttribute('aria-disabled');
      link.removeAttribute('tabindex');
    }
  };

  const setActivePage = (targetPage, moveFocus = false) => {
    currentPage = Math.max(1, Math.min(totalPages, targetPage));
    renderRows(pages[currentPage - 1]);

    numberLinks.forEach((link) => {
      const isActive = Number(link.dataset.page) === currentPage;
      link.parentElement?.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
        if (moveFocus) link.focus();
      } else {
        link.removeAttribute('aria-current');
      }
    });

    toggleDisabled(prevLink, currentPage === 1);
    toggleDisabled(nextLink, currentPage === totalPages);
    summary.textContent = `Trang ${currentPage} / ${totalPages} · ${totalStudents} sinh viên`;
    status.textContent = `Đang hiển thị trang ${currentPage} trên ${totalPages} (${pages[currentPage - 1].length} sinh viên)`;
  };

  pagination.addEventListener('click', (event) => {
    const link = event.target.closest('.page-link[data-page]');
    if (!link) return;
    event.preventDefault();
    if (link.parentElement?.classList.contains('disabled')) return;

    const key = link.dataset.page;
    if (key === 'prev') {
      setActivePage(currentPage - 1);
    } else if (key === 'next') {
      setActivePage(currentPage + 1);
    } else {
      setActivePage(Number(key));
    }
  });

  pagination.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActivePage(currentPage + 1, true);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActivePage(currentPage - 1, true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActivePage(1, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActivePage(totalPages, true);
    }
  });
}
