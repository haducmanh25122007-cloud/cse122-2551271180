"use strict";

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const remainingCount = document.getElementById("remainingCount");

let nextId = 4;
let todos = [
  { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, text: "Làm bài tập CSS Grid", done: false },
  { id: 3, text: "Quay video OBS nộp bài", done: false },
];

const updateCounter = () => {
  const remaining = todos.filter((item) => !item.done).length;
  remainingCount.textContent = `Còn ${remaining} việc chưa hoàn thành`;
};

const createTodoElement = (item) => {
  const li = document.createElement("li");
  if (item.done) {
    li.classList.add("done");
  }

  const content = document.createElement("div");
  content.className = "muc-viec";
  content.tabIndex = 0;
  content.setAttribute("role", "checkbox");
  content.setAttribute("aria-checked", String(item.done));

  const checkbox = document.createElement("span");
  checkbox.className = "o-kiem";
  checkbox.setAttribute("aria-hidden", "true");

  const label = document.createElement("span");
  label.className = "ten-viec";
  label.textContent = item.text;

  content.append(checkbox, label);

  const toggleItem = () => {
    todos = todos.map((todo) =>
      todo.id === item.id ? { ...todo, done: !todo.done } : todo
    );
    renderTodos();
  };

  content.addEventListener("click", toggleItem);
  content.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleItem();
    }
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "nut-xoa";
  deleteBtn.textContent = "Xoá";
  deleteBtn.setAttribute("aria-label", `Xoá công việc: ${item.text}`);
  deleteBtn.addEventListener("click", () => {
    todos = todos.filter((todo) => todo.id !== item.id);
    renderTodos();
  });

  li.append(content, deleteBtn);
  return li;
};

const renderTodos = () => {
  todoList.replaceChildren(...todos.map(createTodoElement));
  updateCounter();
};

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (!text) {
    todoInput.focus();
    return;
  }

  todos = [...todos, { id: nextId++, text, done: false }];
  todoInput.value = "";
  renderTodos();
  todoInput.focus();
});

renderTodos();
