"use strict";

const DIGIT_IMAGES = [
  "images/00.gif",
  "images/01.gif",
  "images/02.gif",
  "images/03.gif",
  "images/04.gif",
  "images/05.gif",
  "images/06.gif",
  "images/07.gif",
  "images/08.gif",
  "images/09.gif",
];

const hourTensEl = document.getElementById("hourTens");
const hourOnesEl = document.getElementById("hourOnes");
const minuteTensEl = document.getElementById("minuteTens");
const minuteOnesEl = document.getElementById("minuteOnes");
const secondTensEl = document.getElementById("secondTens");
const secondOnesEl = document.getElementById("secondOnes");
const greetingTextEl = document.getElementById("greetingText");

function setTwoDigitImages(value, tensEl, onesEl) {
  const tens = Math.floor(value / 10);
  const ones = value % 10;

  tensEl.src = DIGIT_IMAGES[tens];
  tensEl.alt = String(tens);
  onesEl.src = DIGIT_IMAGES[ones];
  onesEl.alt = String(ones);
}

function getGreetingByHour(hour) {
  if (hour >= 5 && hour < 12) {
    return "Chào buổi sáng";
  }

  if (hour >= 12 && hour < 18) {
    return "Chào buổi chiều";
  }

  return "Chào buổi tối";
}

function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  setTwoDigitImages(hours, hourTensEl, hourOnesEl);
  setTwoDigitImages(minutes, minuteTensEl, minuteOnesEl);
  setTwoDigitImages(seconds, secondTensEl, secondOnesEl);

  greetingTextEl.textContent = getGreetingByHour(hours);
}

updateClock();
setInterval(updateClock, 1000);
