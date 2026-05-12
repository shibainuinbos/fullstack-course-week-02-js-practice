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

// --- To-Do List ---
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

addBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if (text === "") return;           // don't add empty items

    // 1. Create a new <li> element
    const li = document.createElement("li");

    // 2. Set its textContent to the input value
    li.textContent = text;

    // 3. Append it to the list
    list.appendChild(li);

    // 4. Clear the input field
    input.value = "";

    // 5. Focus the input (put the cursor back)
    input.focus();
});
