// Counter ki initial value
let count = 0;

// Counter display select karo
let counterDisplay = document.getElementById("counter-display");

// Increase function
function increaseButton() {
    count++;
    counterDisplay.innerText = count;
}

// Decrease function
function decreaseButton() {
    count--;
    counterDisplay.innerText = count;
}
// Reset function
function resetButton() {
    count = 0;
    counterDisplay.innerText = count;
}