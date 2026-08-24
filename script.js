const currencyFirstEl = document.getElementById('currency-first');

const worthFirstEl = document.getElementById('worth-first');

const currencySecondEL= document.getElementById('currency-second');

const worthSecondEl = document.getElementById('worth-second');

const exchangeRateEl = document.getElementById('exchange')



function updateRate(){
    fetch(`https://v6.exchangerate-api.com/v6/c8448f493c6cc7470b4f3c53/latest/${currencyFirstEl.value}`).then((res)=>res.json()).then((data)=>{
        const rate = data.conversion_rates[currencySecondEL.value];
        console.log(rate)
        exchangeRateEl.innerText = `1 ${currencyFirstEl.value} = ${rate + ' ' + currencySecondEL.value}`

        worthSecondEl.value = (worthFirstEl.value * rate).toFixed(2)
    })

    
}

currencyFirstEl.addEventListener('change' , updateRate)
currencySecondEL.addEventListener('change' , updateRate)
worthFirstEl.addEventListener('input' , updateRate)


updateRate()