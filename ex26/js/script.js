(() => {
  'use strict';

  const darkScheme = window.matchMedia('(prefers-color-scheme: dark)');
  const syncColorScheme = (event) => {
    document.documentElement.setAttribute('data-bs-theme', event.matches ? 'dark' : 'light');
  };
  syncColorScheme(darkScheme);
  darkScheme.addEventListener('change', syncColorScheme);

  const form = document.getElementById('frmClb');
  const fullNameInput = document.getElementById('hoTen');
  const studentIdInput = document.getElementById('maSv');
  const emailInput = document.getElementById('email');
  const classSelect = document.getElementById('lop');
  const goalInput = document.getElementById('mucTieu');
  const goalCounter = document.getElementById('goalCounter');
  const commitmentInput = document.getElementById('camKet');
  const resultAlert = document.getElementById('ketQua');

  if (!form || !fullNameInput || !studentIdInput || !emailInput || !classSelect || !commitmentInput || !resultAlert) {
    return;
  }

  const requiredInputs = [fullNameInput, studentIdInput, emailInput, commitmentInput];
  const maxGoalLength = Number(goalInput?.getAttribute('maxlength')) || 300;

  const setFieldValidity = (input, isInvalid) => {
    input.classList.toggle('is-invalid', isInvalid);
    if (isInvalid) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  };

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

  requiredInputs.forEach((input) => {
    const eventName = input.type === 'checkbox' ? 'change' : 'input';
    input.addEventListener(eventName, () => {
      input.setCustomValidity('');
      setFieldValidity(input, false);
    });
  });

  goalInput?.addEventListener('input', updateGoalCounter);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    validateNotBlank(fullNameInput, 'Vui lòng nhập họ và tên hợp lệ.');
    validateNotBlank(studentIdInput, 'Vui lòng nhập mã sinh viên hợp lệ.');

    requiredInputs.forEach((field) => {
      setFieldValidity(field, !field.checkValidity());
    });

    const firstInvalid = requiredInputs.find((field) => !field.checkValidity());
    if (firstInvalid) {
      hideResult();
      firstInvalid.focus();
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
    requiredInputs.forEach((field) => {
      field.setCustomValidity('');
      setFieldValidity(field, false);
    });
    hideResult();
    window.requestAnimationFrame(updateGoalCounter);
  });

  updateGoalCounter();
})();
