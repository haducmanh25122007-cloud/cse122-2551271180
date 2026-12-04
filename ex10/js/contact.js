"use strict";

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Thông tin hợp lệ. Đây là biểu mẫu thực hành: dữ liệu chỉ được kiểm tra trên trình duyệt và không gửi đến máy chủ.";
  formStatus.hidden = false;
});

contactForm.addEventListener("reset", () => {
  formStatus.hidden = true;
  formStatus.textContent = "";
});
