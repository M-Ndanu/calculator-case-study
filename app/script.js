const expressionDisplay = document.getElementById('expression');
const resultDisplay = document.getElementById('result');

let expression = '';
let errorState = false;
let shouldResetAfterEquals = false;

function formatNumber(value) {
  if (!Number.isFinite(value)) {
    return 'Error';
  }

  const rounded = Number(value.toFixed(10));
  return String(rounded);
}

function render() {
  expressionDisplay.textContent = expression || '0';

  if (errorState) {
    resultDisplay.textContent = 'Cannot divide by zero';
    return;
  }

  if (!expression) {
    resultDisplay.textContent = '0';
    return;
  }

  try {
    const sanitizedExpression = expression
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-');

    const numericValue = Function('"use strict"; return (' + sanitizedExpression + ');')();

    if (!Number.isFinite(numericValue)) {
      throw new Error('Cannot divide by zero');
    }

    resultDisplay.textContent = formatNumber(numericValue);
  } catch {
    resultDisplay.textContent = 'Error';
  }
}

function clearCalculator() {
  expression = '';
  errorState = false;
  shouldResetAfterEquals = false;
  render();
}

function backspace() {
  if (errorState) {
    clearCalculator();
    return;
  }

  if (shouldResetAfterEquals) {
    expression = '';
    shouldResetAfterEquals = false;
    render();
    return;
  }

  expression = expression.slice(0, -1);
  render();
}

function appendDigit(value) {
  if (errorState) {
    expression = '';
    errorState = false;
  }

  if (shouldResetAfterEquals) {
    expression = '';
    shouldResetAfterEquals = false;
  }

  const lastToken = expression.split(/[+\-*/]/).pop();

  if (value === '.') {
    if (lastToken.includes('.')) {
      return;
    }

    if (!expression || /[+\-*/]$/.test(expression)) {
      expression += '0.';
      render();
      return;
    }
  }

  if (value !== '.') {
    if (expression === '0') {
      expression = value;
      render();
      return;
    }

    if (expression === '' && value === '0') {
      render();
      return;
    }
  }

  expression += value;
  render();
}

function appendOperator(operator) {
  if (errorState) {
    expression = '';
    errorState = false;
  }

  if (shouldResetAfterEquals) {
    shouldResetAfterEquals = false;
  }

  if (!expression) {
    if (operator === '-') {
      expression = '-';
      render();
    }
    return;
  }

  if (/[+\-*/]$/.test(expression)) {
    expression = expression.slice(0, -1) + operator;
    render();
    return;
  }

  expression += operator;
  render();
}

function evaluateExpression() {
  if (!expression || errorState) {
    return;
  }

  const sanitizedExpression = expression
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-');

  try {
    const value = Function('"use strict"; return (' + sanitizedExpression + ');')();

    if (!Number.isFinite(value)) {
      expression = '';
      errorState = true;
      render();
      return;
    }

    const normalizedValue = formatNumber(value);
    expression = normalizedValue;
    resultDisplay.textContent = normalizedValue;
    expressionDisplay.textContent = normalizedValue;
    shouldResetAfterEquals = true;
  } catch {
    expression = '';
    errorState = true;
    render();
  }
}

function handleButtonClick(event) {
  const button = event.currentTarget;
  const action = button.dataset.action;
  const value = button.dataset.value;

  if (value !== undefined) {
    if (/\d|\./.test(value)) {
      appendDigit(value);
      return;
    }

    appendOperator(value);
    return;
  }

  if (action === 'clear') {
    clearCalculator();
    return;
  }

  if (action === 'backspace') {
    backspace();
    return;
  }

  if (action === 'equals') {
    evaluateExpression();
  }
}

document.querySelectorAll('.btn').forEach((button) => {
  button.addEventListener('click', handleButtonClick);
});

document.addEventListener('keydown', (event) => {
  const key = event.key;

  if (/\d/.test(key)) {
    appendDigit(key);
    return;
  }

  if (key === '.') {
    appendDigit('.');
    return;
  }

  if (['+', '-', '*', '/'].includes(key)) {
    event.preventDefault();
    appendOperator(key === '*' ? '*' : key);
    return;
  }

  if (key === 'Enter' || key === '=') {
    event.preventDefault();
    evaluateExpression();
    return;
  }

  if (key === 'Backspace') {
    event.preventDefault();
    backspace();
    return;
  }

  if (key === 'Escape' || key === 'Delete') {
    event.preventDefault();
    clearCalculator();
  }
});

render();
