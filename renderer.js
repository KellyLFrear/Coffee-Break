// Initializing Buttons
const startButton = document.getElementById("start-button");
const minimizeButtons = document.querySelectorAll(".minimize-button");
const exitButtons = document.querySelectorAll(".exit-button");

const selectedDrink = document.getElementById("selected-drink");

const greenTeaButton = document.getElementById("green-tea-button");
const roseTeaButton = document.getElementById("rose-tea-button");
const coffeeButton = document.getElementById("coffee-button");
const matchaButton = document.getElementById("matcha-button");

// Start Button Function
startButton.addEventListener("click", () => {
    document.querySelector(".start-screen").style.display = "none";
    document.querySelector(".drink-selection").style.display = "flex";
});

// Minimize Button Function
minimizeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        window.electronAPI.minimizeWindow();
    });
});

// Exit Button Function
exitButtons.forEach((button) => {
    button.addEventListener("click", () => {
        window.electronAPI.closeWindow();
    });
});

// Swaps The Drink And Changes The Scene
function selectDrink(drinkImage) {
    selectedDrink.src = drinkImage;

    document.querySelector(".drink-selection").style.display = "none"; // Turns Off Drink Selection Scene
    document.querySelector(".timer-screen").style.display = "flex"; // Turns On Timer Scene
}

// Calls The selectDrink Function And Changes Image Depending On The Choice
greenTeaButton.addEventListener("click", () => {
    selectDrink("images/drink_images/green_tea_37x37.png");
});

roseTeaButton.addEventListener("click", () => {
    selectDrink("images/drink_images/rose_tea_37x37.png");
});

coffeeButton.addEventListener("click", () => {
    selectDrink("images/drink_images/coffee_37x37.png");
});

matchaButton.addEventListener("click", () => {
    selectDrink("images/drink_images/matcha_37x37.png");
});

