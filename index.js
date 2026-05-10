const display = document.querySelector("[data-display]");
const buttons = document.querySelectorAll("button");

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const value = btn.innerText;

        // CLEAR ALL
        if (value === "ACC") {
            display.value = "";
        }

        // DELETE LAST
        else if (value === "DEL") {
            display.value = display.value.slice(0, -1);
        }

        // EQUAL
        else if (value === "=") {
            try {
                display.value = eval(display.value);
            } catch {
                display.value = "Error";
            }
        }

        else if (value === ".") {
            const lastNumber = display.value.split(/[\+\-\*\/]/).pop();
            if (!lastNumber.includes(".")) {
                display.value += ".";
            }
        }

        // NUMBERS & OPERATORS
        else {
            display.value += value;
        }
    });
});
