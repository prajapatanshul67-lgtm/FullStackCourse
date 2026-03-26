let num1 = 104
let num2 = 100
document.getElementById("num1-el").textContent = num1
document.getElementById("num2-el").textContent = num2
SumEl = document.getElementById("sum-el")

function add() {
    SumEl.textContent = "Sum:"
    SumEl.textContent += num1 + num2
}

function subtract() {
    SumEl.textContent = "Sum:"
    SumEl.textContent += num1 - num2
}

function multiply() {
    SumEl.textContent = "Sum:"
    SumEl.textContent += num1 * num2
}
function divide() {
    SumEl.textContent = "Sum:"
    SumEl.textContent += num1 / num2
}
