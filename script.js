const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            currentInput = "";
            display.textContent = "0";
            return;
        }

        if (action === "delete") {
            currentInput = currentInput.slice(0, -1);
            display.textContent = currentInput || "0";
            return;
        }

        if (action === "equals") {
            try {
                currentInput = eval(currentInput).toString();
                display.textContent = currentInput;
            } catch {
                display.textContent = "Error";
                currentInput = "";
            }
            return;
        }

        if (value) {
            currentInput += value;
            display.textContent = currentInput;
        }
    });
});