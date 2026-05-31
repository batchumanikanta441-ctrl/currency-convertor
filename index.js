const currencyFirstEl = document.getElementById("currency-first");

const worthFirstEl = document.getElementById("worth-first");

const currencySecondEl = document.getElementById("currency-second");

const worthSecondEl = document.getElementById("worth-second");

const exchangeRateEl= document.getElementById("exchange-rate");

updateRate();

function updateRate(){
    fetch(`https://v6.exchangerate-api.com/v6/c2492a5598ac71126a05068a/latest/${currencyFirstEl.value}`)
    .then((res)=>res.json())
    .then((data)=>{
        const rate = data.conversion_rates[currencySecondEl.value];
        console.log(rate);
        console.log(data);
        exchangeRateEl.innerText = `1 ${currencyFirstEl.value} = ${rate + " "+ currencySecondEl.value}`
        worthSecondEl.value = (worthFirstEl.value * rate);

    });

}

currencyFirstEl.addEventListener("change",updateRate)

currencySecondEl.addEventListener("change",updateRate)

worthFirstEl.addEventListener("input",updateRate)