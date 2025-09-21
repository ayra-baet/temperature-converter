const textBox = document.getElementById("text-box");
const toFahrenheit = document.getElementById("to-fahrenheit");
const toCelsius = document.getElementById("to-celsius");
const convertButton = document.getElementById("convert-button");
const result = document.getElementById("result");
let temp;

convertButton.addEventListener("click", function() {
    temp = Number(textBox.value);

    if (toFahrenheit.checked) {
        temp = (temp * 9 / 5) + 32;
        result.textContent = `${temp.toFixed(1)}°F`;
    } else if (toCelsius.checked) {
        temp = (temp - 32) * 5 / 9;
        result.textContent = `${temp.toFixed(1)}°C`;
    } else {
        result.textContent = "Please select a unit";
    }
});