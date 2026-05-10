const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultEl = document.getElementById("result");

const sumBtn = document.getElementById("sumBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");

function sum(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error("Деление на ноль невозможно");
    }
    return a / b;
}

function readNumbers() {
    const raw1 = num1Input.value.trim().replace(",", ".");
    const raw2 = num2Input.value.trim().replace(",", ".");

    const numberRegex = /^-?\d+(\.\d+)?$/;

    if (!numberRegex.test(raw1) || !numberRegex.test(raw2)) {
        showError("Ошибка: введены не цифры");
        return null;
    }

    return [parseFloat(raw1), parseFloat(raw2)];
}

function showResult(value) {
    resultEl.classList.remove("error");
    const formatted = Number.isInteger(value)
        ? value.toString()
        : parseFloat(value.toFixed(6)).toString();
    resultEl.textContent = `Результат: ${formatted}`;
}

function showError(message) {
    resultEl.classList.add("error");
    resultEl.textContent = message;
}

function handleOperation(operation) {
    const numbers = readNumbers();
    if (!numbers) return;

    try {
        const [a, b] = numbers;
        const value = operation(a, b);
        showResult(value);
    } catch (err) {
        showError(`Ошибка: ${err.message}`);
    }
}

sumBtn.addEventListener("click", () => handleOperation(sum));
subBtn.addEventListener("click", () => handleOperation(subtract));
mulBtn.addEventListener("click", () => handleOperation(multiply));
divBtn.addEventListener("click", () => handleOperation(divide));
