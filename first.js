const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");

const resultText = document.getElementById("resultText");
const message = document.getElementById("message");


// Convert Currency
async function convertCurrency() {

    const amount = parseFloat(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    // Check amount
    if (isNaN(amount) || amount <= 0) {
        message.textContent = "Please enter a valid amount.";
        resultText.textContent = "--";
        return;
    }

    // Clear old message
    message.textContent = "";

    // Show loading
    resultText.textContent = "Converting...";

    try {

        // Get exchange rates
        const response = await fetch(
            `https://api.exchangerate-api.com/v4/latest/${from}`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch exchange rates.");
        }

        const data = await response.json();

        // Get rate for target currency
        const rate = data.rates[to];

        if (!rate) {
            throw new Error("Currency not supported.");
        }

        // Calculate converted amount
        const convertedAmount = amount * rate;

        // Display result
        resultText.textContent =
            `${amount} ${from} = ${convertedAmount.toFixed(2)} ${to}`;

    } catch (error) {

        resultText.textContent = "--";

        message.textContent =
            "Something went wrong. Please try again.";

        console.error(error);
    }
}


// Swap currencies
swapBtn.addEventListener("click", () => {

    const temp = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    convertCurrency();
});


// Convert button
convertBtn.addEventListener("click", convertCurrency);


// Press Enter to convert
amountInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        convertCurrency();
    }

});


// Convert automatically when page loads
convertCurrency();