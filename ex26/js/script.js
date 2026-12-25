(() => {
  'use strict';

  const form = document.getElementById('frmClb');
  const fullNameInput = document.getElementById('hoTen');
  const studentIdInput = document.getElementById('maSv');
  const classSelect = document.getElementById('lop');
  const goalInput = document.getElementById('mucTieu');
  const goalCounter = document.getElementById('goalCounter');
  const resultAlert = document.getElementById('ketQua');

  if (!form || !fullNameInput || !studentIdInput || !classSelect || !resultAlert) {
    return;
  }

  const maxGoalLength = Number(goalInput?.getAttribute('maxlength')) || 300;

  const getSelectedSkill = () => {
    const checked = form.querySelector('input[name="kn"]:checked');
    return checked ? checked.value : 'HTML5 / CSS3';
  };

  const buildSuccessMessage = (fullName, studentId, className, skill) =>
    `Đăng ký thành công: ${fullName} (${studentId} - ${className}) | Kỹ năng: ${skill}`;

  const showResult = (message) => {
    resultAlert.textContent = message;
    resultAlert.classList.remove('d-none');
  };

  const hideResult = () => {
    resultAlert.textContent = '';
    resultAlert.classList.add('d-none');
  };

  const updateGoalCounter = () => {
    if (!goalInput || !goalCounter) return;
    goalCounter.textContent = `${goalInput.value.length}/${maxGoalLength}`;
  };

  const validateNotBlank = (input, message) => {
    input.setCustomValidity(input.value.trim() ? '' : message);
  };

  fullNameInput.addEventListener('input', () => {
    fullNameInput.setCustomValidity('');
  });

  studentIdInput.addEventListener('input', () => {
    studentIdInput.setCustomValidity('');
  });

  goalInput?.addEventListener('input', updateGoalCounter);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    validateNotBlank(fullNameInput, 'Vui lòng nhập họ và tên hợp lệ.');
    validateNotBlank(studentIdInput, 'Vui lòng nhập mã sinh viên hợp lệ.');

    if (!form.checkValidity()) {
      hideResult();
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const message = buildSuccessMessage(
      fullNameInput.value.trim(),
      studentIdInput.value.trim(),
      classSelect.value,
      getSelectedSkill()
    );
    showResult(message);
  });

  form.addEventListener('reset', () => {
    fullNameInput.setCustomValidity('');
    studentIdInput.setCustomValidity('');
    hideResult();
    window.requestAnimationFrame(updateGoalCounter);
  });

  updateGoalCounter();
})();
