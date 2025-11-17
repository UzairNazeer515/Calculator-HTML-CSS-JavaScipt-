
let display = document.getElementById("display");

function appenddisplay(input) {
               display.value += input;
}

function clearDisplay() {
               display.value = "";
}

function calculate() {
               display.value = eval(display.value);

}