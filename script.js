// Calculator State Variables
let currentValue = '0';
let previousValue = '';
let operation = null;
let shouldResetDisplay = false;

// Get display element
const display = document.getElementById('display');

// Initialize calculator by adding event listeners to all buttons
function initCalculator() {
    const buttons = document.querySelectorAll('.btn');
    
    // Loop through all buttons and attach event listeners
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener('click', handleButtonClick);
    }
}

// Main button click handler
function handleButtonClick(event) {
    const button = event.target;
    
    // Check if button has number data attribute
    if (button.dataset.number !== undefined) {
        handleNumber(button.dataset.number);
    } 
    // Check if button has action data attribute
    else if (button.dataset.action !== undefined) {
        handleAction(button.dataset.action);
    }
}

// Handle number button clicks
function handleNumber(number) {
    // Reset display if needed (after operation or equals)
    if (shouldResetDisplay) {
        currentValue = number;
        shouldResetDisplay = false;
    } else {
        // Prevent multiple leading zeros
        if (currentValue === '0' && number !== '.') {
            currentValue = number;
        } else {
            currentValue += number;
        }
    }
    
    updateDisplay();
}

// Handle action button clicks (operators, clear, equals, decimal)
function handleAction(action) {
    // Use if/else statements to determine action
    if (action === 'clear') {
        clearCalculator();
    } else if (action === 'decimal') {
        addDecimal();
    } else if (action === 'equals') {
        calculateResult();
    } else if (action === 'square') {
        calculateSquare();
    } else {
        // Handle basic operators: add, subtract, multiply, divide, modulo
        handleOperator(action);
    }
}

// Clear all calculator state (AC button)
function clearCalculator() {
    currentValue = '0';
    previousValue = '';
    operation = null;
    shouldResetDisplay = false;
    updateDisplay();
}

// Add decimal point to current number
function addDecimal() {
    // Check if decimal already exists
    if (!currentValue.includes('.')) {
        currentValue += '.';
        updateDisplay();
    }
}

// Handle operator button clicks
function handleOperator(operator) {
    // If there's a previous operation, calculate it first
    if (operation !== null && !shouldResetDisplay) {
        calculateResult();
    }
    
    previousValue = currentValue;
    operation = operator;
    shouldResetDisplay = true;
}

// Calculate square of current number
function calculateSquare() {
    const num = parseFloat(currentValue);
    currentValue = String(num * num);
    updateDisplay();
    shouldResetDisplay = true;
}

// Perform calculation based on stored operation
function calculateResult() {
    // Check if we have all required values
    if (operation === null || previousValue === '') {
        return;
    }
    
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    let result = 0;
    
    // Use if/else to determine which operation to perform
    if (operation === 'add') {
        result = prev + current;
    } else if (operation === 'subtract') {
        result = prev - current;
    } else if (operation === 'multiply') {
        result = prev * current;
    } else if (operation === 'divide') {
        // Handle division by zero
        if (current === 0) {
            currentValue = 'Error';
            updateDisplay();
            resetAfterError();
            return;
        }
        result = prev / current;
    } else if (operation === 'modulo') {
        result = prev % current;
    }
    
    // Format result to avoid floating point precision issues
    currentValue = formatResult(result);
    operation = null;
    previousValue = '';
    shouldResetDisplay = true;
    updateDisplay();
}

// Format calculation result
function formatResult(result) {
    // Round to 10 decimal places to avoid floating point errors
    const rounded = Math.round(result * 10000000000) / 10000000000;
    return String(rounded);
}

// Reset calculator after error
function resetAfterError() {
    setTimeout(function() {
        clearCalculator();
    }, 1500);
}

// Update display with current value
function updateDisplay() {
    display.innerText = currentValue;
}

// Initialize calculator when page loads
initCalculator();
