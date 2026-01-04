let country1=document.querySelector('#country1');
let country2=document.querySelector('#country2');
let amount=document.querySelector('#amount');
let button=document.querySelector('.btn');
let answer=document.querySelector('.answer');
let arr=[];
async function fetchDetails(){
    let url= await fetch("https://v6.exchangerate-api.com/v6/latest/USD");
    let response=await url.json();
    console.log(response);
    console.log(response.conversion_rates)
    let currentValues=response.conversion_rates;
    arr=currentValues;
    fillDetails(currentValues);
}
fetchDetails();
function fillDetails(currentValues){
    let keys=Object.keys(currentValues);
    for(let i=0;i<keys.length;i++){
        let option1=document.createElement('option');
        let option2=document.createElement('option');
        option1.innerText=keys[i];
        option2.innerText=keys[i];
        country1.appendChild(option1);
        country2.appendChild(option2);
    }
}
function Conversion(){
    let countryOne=country1.value;
    let countryTwo=country2.value;
    console.log(countryOne,countryTwo);
    console.log(amount.value);
    console.log(countryOne);
    console.log(countryTwo);
    calculatedValue=amount.value*(arr[countryTwo]/arr[countryOne]);
    console.log(calculatedValue);
    answer.textContent=calculatedValue;
    
}
button.addEventListener('click',Conversion);