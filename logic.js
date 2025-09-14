let header = document.getElementById("header");

document.getElementById("btn").addEventListener("click", async () => {
    const amount = parseFloat(document.querySelector(".input").value);
    const from = document.getElementById("from-selection").value;
    const to = document.getElementById("to-selection").value;
    const resultDisplay = document.getElementById("result");

    if (isNaN(amount) || amount <= 0) {
        resultDisplay.textContent = "Please enter a valid amount.";
        return;
    }

    if (from === to) {
        resultDisplay.textContent = `Same currency selected: 1 ${from} = 1 ${to}`;
        return;
    }

    try {
        const response = await fetch(`https://v6.exchangerate-api.com/v6/18645b5a665ca7ad5b566e2f/latest/USD`);
        const data = await response.json();
        console.log(data.conversion_rates[to] * amount);
        console.log()
        const rate = data.rates[to];
        const converted = (amount * rate).toFixed(2);
        resultDisplay.textContent = `${amount} ${from} = ${converted} ${to}`;
    } catch (error) {
        resultDisplay.textContent = "Error fetching exchange rate.";
        console.error(error);
    }
});

header.addEventListener("click", () => {
    document.getElementById("main").style.display = "flex";
})
