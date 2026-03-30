
window.addEventListener("load", function () {
    loadCurrencies();
});


function loadCurrencies() {
    fetch("https://api.frankfurter.app/currencies")
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            const fromSelect = document.getElementById("fromCurrency");
            const toSelect = document.getElementById("toCurrency");

            
            for (const key in data) {
                const optionFrom = document.createElement("option");
                optionFrom.value = key;         
                optionFrom.textContent = data[key]; 
                fromSelect.appendChild(optionFrom);

                const optionTo = document.createElement("option");
                optionTo.value = key;
                optionTo.textContent = data[key];
                toSelect.appendChild(optionTo);
            }
        })
        .catch(function (error) {
            console.error("Error loading currencies:", error);
        });
}


function convertCurrency() {
    const fromCurrency = document.getElementById("fromCurrency").value;
    const toCurrency = document.getElementById("toCurrency").value;
    const amount = document.getElementById("amount").value;

    
    if (fromCurrency === toCurrency) {
        alert("You cannot convert to and from the same currency!");
        return;
    }

    
    if (!amount || amount <= 0) {
        alert("Please enter a valid number to convert.");
        return;
    }

    
    fetch(`https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            const convertedValue = data.rates[toCurrency];
            const resultDiv = document.getElementById("result");

            
            resultDiv.textContent = `${amount} ${fromCurrency} is equal to ${convertedValue} ${toCurrency}`;
        })
        .catch(function (error) {
            console.error("Error converting currency:", error);
        });
}
