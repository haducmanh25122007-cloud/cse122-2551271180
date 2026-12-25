(function () {
  'use strict';

  var form = document.getElementById('frmClb');
  var fullNameInput = document.getElementById('hoTen');
  var studentIdInput = document.getElementById('maSv');
  var classSelect = document.getElementById('lop');
  var resultAlert = document.getElementById('ketQua');

  if (!form || !fullNameInput || !studentIdInput || !classSelect || !resultAlert) {
    return;
  }

  function getSelectedSkill() {
    var checked = form.querySelector('input[name="kn"]:checked');
    return checked ? checked.value : 'HTML5 / CSS3';
  }

  function buildSuccessMessage(fullName, studentId, className, skill) {
    return (
      'Đăng ký thành công: ' +
      fullName +
      ' (' +
      studentId +
      ' - ' +
      className +
      ') | Kỹ năng: ' +
      skill
    );
  }

  function showResult(message) {
    resultAlert.textContent = message;
    resultAlert.classList.remove('d-none');
  }

  function hideResult() {
    resultAlert.textContent = '';
    resultAlert.classList.add('d-none');
  }

  function validateNotBlank(input, message) {
    input.setCustomValidity(input.value.trim() ? '' : message);
  }

  fullNameInput.addEventListener('input', function () {
    fullNameInput.setCustomValidity('');
  });

  studentIdInput.addEventListener('input', function () {
    studentIdInput.setCustomValidity('');
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    validateNotBlank(fullNameInput, 'Vui lòng nhập họ và tên hợp lệ.');
    validateNotBlank(studentIdInput, 'Vui lòng nhập mã sinh viên hợp lệ.');

    if (!form.checkValidity()) {
      hideResult();
      form.reportValidity();
      return;
    }
    var message = buildSuccessMessage(
      fullNameInput.value.trim(),
      studentIdInput.value.trim(),
      classSelect.value,
      getSelectedSkill()
    );
    showResult(message);
  });

  form.addEventListener('reset', function () {
    fullNameInput.setCustomValidity('');
    studentIdInput.setCustomValidity('');
    hideResult();
  });
})();
