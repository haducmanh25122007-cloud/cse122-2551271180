"use strict";

const WEEKDAYS_VI = [
  "Chủ nhật",
  "Thứ hai",
  "Thứ ba",
  "Thứ tư",
  "Thứ năm",
  "Thứ sáu",
  "Thứ bảy",
];

const dateForm = document.getElementById("dateForm");
const dayInput = document.getElementById("dayInput");
const monthInput = document.getElementById("monthInput");
const yearInput = document.getElementById("yearInput");
const formError = document.getElementById("formError");

function getGreeting(hour) {
  if (hour >= 5 && hour < 12) {
    return "Chào buổi sáng!";
  }

  if (hour >= 12 && hour < 18) {
    return "Chào buổi chiều!";
  }

  return "Chào buổi tối!";
}

function getLastDayOfMonth(year, month) {
  const date = new Date(2000, month, 0);
  date.setFullYear(year);
  return date.getDate();
}

function buildValidDate(year, month, day) {
  const date = new Date(2000, 0, 1, 12);
  date.setFullYear(year, month - 1, day);
  return date;
}

function showCalendar(day, month, year) {
  const targetDate = buildValidDate(year, month, day);
  const displayMonth = targetDate.getMonth() + 1;
  const weekdayName = WEEKDAYS_VI[targetDate.getDay()];

  document.getElementById("calendarYear").textContent = String(targetDate.getFullYear());
  document.getElementById("calendarMonth").textContent = `Tháng ${displayMonth}`;
  document.getElementById("calendarDay").textContent = String(targetDate.getDate());
  document.getElementById("calendarWeekday").textContent = weekdayName;
  document.getElementById("greeting").textContent = getGreeting(new Date().getHours());
}

dateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formError.hidden = true;

  const day = Number(dayInput.value);
  const month = Number(monthInput.value);
  const year = Number(yearInput.value);

  if (
    !Number.isInteger(day)
    || !Number.isInteger(month)
    || !Number.isInteger(year)
    || year < 1
    || year > 9999
    || month < 1
    || month > 12
    || day < 1
    || day > getLastDayOfMonth(year, month)
  ) {
    formError.textContent = "Vui lòng nhập ngày, tháng và năm hợp lệ.";
    formError.hidden = false;
    return;
  }

  showCalendar(day, month, year);
});

showCalendar(24, 12, 2026);
