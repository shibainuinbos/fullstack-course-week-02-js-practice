// --- Counter ---
// Initialize the count variable to 0
let count = 0;

// Get references to the DOM elements we need to interact with
const display = document.getElementById("count-display"); // The div showing the count
const incrementBtn = document.getElementById("increment-btn"); // The +1 button
const decrementBtn = document.getElementById("decrement-btn"); // The -1 button
const resetBtn = document.getElementById("reset-btn"); // The Reset button

// Wire up the three buttons:

// Increment: add 1 to count and update display
incrementBtn.addEventListener("click", () => {
    count++; // Add 1 to the count variable
    display.textContent = count; // Update the display text to show the new count
});

// Decrement: subtract 1 and update display
decrementBtn.addEventListener("click", () => {
    count--; // Subtract 1 from the count variable
    display.textContent = count; // Update the display text to show the new count
});

// Reset: set count to 0 and update display
resetBtn.addEventListener("click", () => {
    count = 0; // Reset the count variable back to 0
    display.textContent = count; // Update the display text to show 0
});

