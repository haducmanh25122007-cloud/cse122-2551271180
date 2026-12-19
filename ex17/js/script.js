"use strict";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const registerForm = document.getElementById("registerForm");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const formStatus = document.getElementById("formStatus");

const fullNameFeedback = document.getElementById("fullNameFeedback");
const emailFeedback = document.getElementById("emailFeedback");
const passwordFeedback = document.getElementById("passwordFeedback");
const confirmPasswordFeedback = document.getElementById("confirmPasswordFeedback");

const setFieldFeedback = (input, feedbackEl, isValid, message) => {
  input.classList.toggle("ok", isValid);
  input.classList.toggle("loi", !isValid);
  input.setAttribute("aria-invalid", String(!isValid));

  feedbackEl.classList.toggle("ok", isValid);
  feedbackEl.classList.toggle("loi", !isValid);
  feedbackEl.textContent = isValid ? "✓ Hợp lệ" : `✗ ${message}`;
  return isValid;
};

const validateFullName = () => {
  const value = fullNameInput.value.trim();
  if (!value) {
    return setFieldFeedback(fullNameInput, fullNameFeedback, false, "Họ và tên không được để trống");
  }
  if (value.length < 2) {
    return setFieldFeedback(fullNameInput, fullNameFeedback, false, "Họ và tên phải có ít nhất 2 ký tự");
  }
  return setFieldFeedback(fullNameInput, fullNameFeedback, true);
};

const validateEmail = () => {
  const value = emailInput.value.trim();
  if (!value) {
    return setFieldFeedback(emailInput, emailFeedback, false, "Email không được để trống");
  }
  if (value.includes("@") && !value.split("@")[1]) {
    return setFieldFeedback(emailInput, emailFeedback, false, "Email không hợp lệ (thiếu tên miền)");
  }
  if (!EMAIL_REGEX.test(value)) {
    return setFieldFeedback(emailInput, emailFeedback, false, "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)");
  }
  return setFieldFeedback(emailInput, emailFeedback, true);
};

const validatePassword = () => {
  const value = passwordInput.value;
  if (value.length < 6) {
    return setFieldFeedback(passwordInput, passwordFeedback, false, "Mật khẩu phải có ít nhất 6 ký tự");
  }
  return setFieldFeedback(passwordInput, passwordFeedback, true);
};

const validateConfirmPassword = () => {
  const value = confirmPasswordInput.value;
  if (!value) {
    return setFieldFeedback(confirmPasswordInput, confirmPasswordFeedback, false, "Vui lòng xác nhận mật khẩu");
  }
  if (value !== passwordInput.value) {
    return setFieldFeedback(confirmPasswordInput, confirmPasswordFeedback, false, "Mật khẩu xác nhận không khớp");
  }
  return setFieldFeedback(confirmPasswordInput, confirmPasswordFeedback, true);
};
