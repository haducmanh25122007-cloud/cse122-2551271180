"use strict";

const expressionDisplay = document.getElementById("expressionDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const keypad = document.querySelector(".ban-phim");

const OPERATORS = new Set(["+", "−", "×", "÷"]);
const PRECEDENCE = { "+": 1, "-": 1, "*": 2, "/": 2 };

let expression = "12 + 8 × 3";
let justEvaluated = true;

const formatDisplayExpression = (raw) =>
  raw.replace(/\s+/g, " ").trim();

const updateScreen = (exprText, resText) => {
  expressionDisplay.textContent = exprText || "\u00A0";
  resultDisplay.textContent = resText;
};

const normalizeExpression = (raw) =>
  raw
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/\s+/g, "");

const tokenize = (input) => {
  const tokens = [];
  let i = 0;

  while (i < input.length) {
    const ch = input[i];

    if (/[0-9.]/.test(ch)) {
      let numStr = "";
      let dotCount = 0;
      while (i < input.length && /[0-9.]/.test(input[i])) {
        if (input[i] === ".") {
          dotCount += 1;
          if (dotCount > 1) {
            throw new Error("Invalid number");
          }
        }
        numStr += input[i];
        i += 1;
      }
      const value = Number(numStr);
      if (Number.isNaN(value)) {
        throw new Error("NaN");
      }
      tokens.push({ type: "number", value });
      continue;
    }

    if (ch === "%") {
      tokens.push({ type: "percent" });
      i += 1;
      continue;
    }

    if (ch === "(" || ch === ")") {
      tokens.push({ type: "paren", value: ch });
      i += 1;
      continue;
    }

    if (ch === "+" || ch === "-" || ch === "*" || ch === "/") {
      const prev = tokens[tokens.length - 1];
      const isUnaryMinus =
        ch === "-" && (!prev || prev.type === "op" || (prev.type === "paren" && prev.value === "("));

      if (isUnaryMinus) {
        tokens.push({ type: "number", value: 0 });
      }
      tokens.push({ type: "op", value: ch });
      i += 1;
      continue;
    }

    throw new Error("Unexpected character");
  }

  return tokens;
};

const toRpn = (tokens) => {
  const output = [];
  const stack = [];

  for (const token of tokens) {
    if (token.type === "number") {
      output.push(token);
    } else if (token.type === "percent") {
      output.push({ type: "number", value: 100 });
      output.push({ type: "op", value: "/" });
    } else if (token.type === "op") {
      while (
        stack.length > 0 &&
        stack[stack.length - 1].type === "op" &&
        PRECEDENCE[stack[stack.length - 1].value] >= PRECEDENCE[token.value]
      ) {
        output.push(stack.pop());
      }
      stack.push(token);
    } else if (token.type === "paren" && token.value === "(") {
      stack.push(token);
    } else if (token.type === "paren" && token.value === ")") {
      while (stack.length > 0 && !(stack[stack.length - 1].type === "paren" && stack[stack.length - 1].value === "(")) {
        output.push(stack.pop());
      }
      if (stack.length === 0) {
        throw new Error("Mismatched parentheses");
      }
      stack.pop();
    }
  }

  while (stack.length > 0) {
    const top = stack.pop();
    if (top.type === "paren") {
      throw new Error("Mismatched parentheses");
    }
    output.push(top);
  }

  return output;
};

const evaluateRpn = (rpn) => {
  const stack = [];

  for (const token of rpn) {
    if (token.type === "number") {
      stack.push(token.value);
    } else if (token.type === "op") {
      if (stack.length < 2) {
        throw new Error("Invalid expression");
      }
      const b = stack.pop();
      const a = stack.pop();
      let res = 0;

      if (token.value === "+") res = a + b;
      else if (token.value === "-") res = a - b;
      else if (token.value === "*") res = a * b;
      else if (token.value === "/") {
        if (b === 0) {
          throw new Error("Division by zero");
        }
        res = a / b;
      }

      stack.push(res);
    }
  }

  if (stack.length !== 1 || !Number.isFinite(stack[0])) {
    throw new Error("Invalid result");
  }

  return Number(stack[0].toFixed(10));
};

const evaluateExpression = (raw) => {
  const normalized = normalizeExpression(raw);
  if (!normalized) {
    return 0;
  }
  const tokens = tokenize(normalized);
  const rpn = toRpn(tokens);
  return evaluateRpn(rpn);
};

const handleClear = () => {
  expression = "";
  justEvaluated = false;
  updateScreen("", "0");
};

const handleParenthesis = () => {
  if (justEvaluated) {
    expression = "";
    justEvaluated = false;
  }
  const openCount = (expression.match(/\(/g) || []).length;
  const closeCount = (expression.match(/\)/g) || []).length;
  const trimmed = expression.trimEnd();
  const lastChar = trimmed.slice(-1);

  if (openCount > closeCount && /[0-9)%]/.test(lastChar)) {
    expression += ")";
  } else {
    expression += trimmed && /[0-9)%]/.test(lastChar) ? " × (" : "(";
  }
  updateScreen(formatDisplayExpression(expression), resultDisplay.textContent);
};

const handleValueInput = (value) => {
  if (justEvaluated) {
    if (OPERATORS.has(value)) {
      expression = resultDisplay.textContent === "Lỗi" ? "" : resultDisplay.textContent;
    } else {
      expression = "";
    }
    justEvaluated = false;
  }

  if (OPERATORS.has(value)) {
    const trimmed = expression.trimEnd();
    if (!trimmed && value !== "−") {
      return;
    }
    const lastChar = trimmed.slice(-1);
    if (OPERATORS.has(lastChar)) {
      expression = `${trimmed.slice(0, -1).trimEnd()} ${value} `;
    } else {
      expression = `${trimmed} ${value} `;
    }
  } else {
    expression += value;
  }

  updateScreen(formatDisplayExpression(expression), resultDisplay.textContent);
};

const handleEquals = () => {
  if (!expression.trim()) {
    return;
  }

  try {
    const result = evaluateExpression(expression);
    updateScreen(formatDisplayExpression(expression), String(result));
    justEvaluated = true;
  } catch {
    updateScreen(formatDisplayExpression(expression), "Lỗi");
    justEvaluated = true;
  }
};

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  const { action, value } = button.dataset;
  if (action === "clear") {
    handleClear();
  } else if (action === "paren") {
    handleParenthesis();
  } else if (action === "equals") {
    handleEquals();
  } else if (value) {
    handleValueInput(value);
  }
});

document.addEventListener("keydown", (event) => {
  const { key } = event;

  if (/^[0-9.%]$/.test(key)) {
    handleValueInput(key);
  } else if (key === "+") {
    handleValueInput("+");
  } else if (key === "-") {
    handleValueInput("−");
  } else if (key === "*") {
    handleValueInput("×");
  } else if (key === "/") {
    event.preventDefault();
    handleValueInput("÷");
  } else if (key === "(" || key === ")") {
    handleParenthesis();
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    handleEquals();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    handleClear();
  } else if (key === "Backspace") {
    if (justEvaluated) {
      handleClear();
      return;
    }
    expression = expression.trimEnd().slice(0, -1);
    updateScreen(formatDisplayExpression(expression), expression ? resultDisplay.textContent : "0");
  }
});

updateScreen(expression, String(evaluateExpression(expression)));
