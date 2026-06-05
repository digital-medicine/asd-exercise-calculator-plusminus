const display = document.querySelector('#display');
const keys = document.querySelector('.keys');

const state = {
  currentValue: '0',
  previousValue: null,
  operator: null,
  awaitingNextValue: false,
};

function render() {
  display.textContent = state.currentValue;
}

function inputDigit(digit) {
  if (state.awaitingNextValue) {
    state.currentValue = digit;
    state.awaitingNextValue = false;
    return;
  }

  state.currentValue = state.currentValue === '0' ? digit : state.currentValue + digit;
}

function inputDecimal() {
  if (state.awaitingNextValue) {
    state.currentValue = '0.';
    state.awaitingNextValue = false;
    return;
  }

  if (!state.currentValue.includes('.')) {
    state.currentValue += '.';
  }
}

function calculate(firstValue, secondValue, operator) {
  const a = Number(firstValue);
  const b = Number(secondValue);

  switch (operator) {
    case '+':
      return String(a + b);
    case '-':
      return String(a - b);
    case '*':
      return String(a * b);
    case '/':
      return b === 0 ? 'Error' : String(a / b);
    default:
      return secondValue;
  }
}

function handleOperator(nextOperator) {
  const inputValue = state.currentValue;

  if (state.previousValue === null) {
    state.previousValue = inputValue;
  } else if (state.operator) {
    const result = calculate(state.previousValue, inputValue, state.operator);
    state.currentValue = result;
    state.previousValue = result;
  }

  state.awaitingNextValue = true;
  state.operator = nextOperator;
}

function clearAll() {
  state.currentValue = '0';
  state.previousValue = null;
  state.operator = null;
  state.awaitingNextValue = false;
}

function deleteLast() {
  if (state.awaitingNextValue) {
    return;
  }

  if (state.currentValue.length === 1 || (state.currentValue.length === 2 && state.currentValue.startsWith('-'))) {
    state.currentValue = '0';
    return;
  }

  state.currentValue = state.currentValue.slice(0, -1);
}

function handleEquals() {
  if (!state.operator || state.previousValue === null) {
    return;
  }

  state.currentValue = calculate(state.previousValue, state.currentValue, state.operator);
  state.previousValue = null;
  state.operator = null;
  state.awaitingNextValue = true;
}

keys.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button || button.disabled) {
    return;
  }

  const { action, value } = button.dataset;

  switch (action) {
    case 'digit':
      inputDigit(value);
      break;
    case 'decimal':
      inputDecimal();
      break;
    case 'operator':
      handleOperator(value);
      break;
    case 'clear':
      clearAll();
      break;
    case 'delete':
      deleteLast();
      break;
    case 'equals':
      handleEquals();
      break;
    default:
      break;
  }

  render();
});

render();
