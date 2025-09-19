const usdbtn = document.getElementById("usd");
const eurbtn = document.getElementById("eur");
const resetbtn = document.getElementById("reset");
const amountInput = document.getElementById("amount");
const resultElement = document.getElementById("result");

usdbtn.onclick = function () {
    convert("USD");
};

eurbtn.onclick = function () {
    convert("EUR");
};

resetbtn.onclick = reset;

function convert(currency) {
    const amount = (amountInput.value);

    if (currency === "USD") {
        result = (amount * 0.021).toFixed(2);
        resultElement.textContent = `${result} USD`;
    } else if (currency === "EUR") {
        result = (amount * 0.0175).toFixed(2);
        resultElement.textContent = `${result} EUR`;
    }
}

function reset() {
    amountInput.value = "";
    resultElement.textContent = "0.00";
}