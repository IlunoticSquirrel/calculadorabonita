let display = document.getElementById("display");

function append(value) {
    if (display.textContent === "0") {
        display.textContent = value;
    } else {
        display.textContent += value;
    }
}

function clearDisplay() {
    display.textContent = "0";
}

function deleteLast() {
    let text = display.textContent;
    if (text.length === 1) {
        display.textContent = "0";
    } else {
        display.textContent = text.slice(0, -1);
    }
}

function calculate() {
    try {
        display.textContent = eval(display.textContent);
    } catch {
        display.textContent = "Erro";
    }
}