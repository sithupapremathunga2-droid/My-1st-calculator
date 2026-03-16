const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.btn-operator');
const numButtons = document.querySelectorAll('.btn');
const clearButton = document.querySelector('.btn-clear');
const equalsButton = document.querySelector('.btn-equal');
const historyButton = document.querySelector('.btn-history');

let num1 = ""; //Current number
let num2 = ""; //Previous number
let operator = null; //take the operator
let history = [];


numButtons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.dataset.value;
        num1 += value;
        display.textContent = num1; //still strings
    });
});

buttons.forEach(button => {
    button.addEventListener('click' , () => {
        num2 = num1; //still strings
        history.push(num1);
        operator = button.dataset.value;
        history.push(operator);
        display.textContent += operator;
        num1 = "";
    });
});

equalsButton.addEventListener('click' , () => {
    const prev = Number(num2);
    const current = Number(num1);
    history.push(num1);
    history.push("=");
    let result = 0;

  if (operator === "+") {
    result = prev + current;
    
  }
  if (operator === "-") {
    result = prev - current;
    
    }
  if (operator === "*") {
    result = prev * current;
    
  }
  if (operator === "/") {
    result = prev / current;
    
  }

  display.textContent = result;
  console.log(result);
  history.push(result);

    num1 = result;
    operator = null;
});

clearButton.addEventListener('click' , () => {
    num1 = "";
    num2 = "";
    operator = null;
    history = [];
    display.textContent = "0"
});

historyButton.addEventListener('click', () => {
    display.textContent = history.join(" ");
})