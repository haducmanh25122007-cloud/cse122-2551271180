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

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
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
})();
