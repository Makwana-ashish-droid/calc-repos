// Display element ko select karna
const display = document.getElementById('display');

// Buttons click handling 
function appendToDisplay(input) {
    display.value += input;
}

// "Clear" button functionality [cite: 12]
function clearDisplay() {
    display.value = "";
}

// Single character delete karne ke liye
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculation logic [cite: 15, 17]
function calculate() {
    try {
        // eval() function BODMAS follow karta hai 
        let result = eval(display.value);
        
        // Error Handling: Division by zero 
        if (result === Infinity || isNaN(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }
    } catch (error) {
        // Invalid mathematical expressions ke liye error handling [cite: 27]
        display.value = "Error";
    }
}

// Keyboard input support 
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (/[0-9]/.test(key) || ['+', '-', '*', '/', '.'].includes(key)) {
        appendToDisplay(key);
    } else if (key === 'Enter') {
        calculate();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});