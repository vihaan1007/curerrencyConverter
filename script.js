alert("Hello");
alert("To Currency\nConverter");

const catFact = "https://catfact.ninja/fact"

const getData = async () => {
    console.log("Getting data...");

    let response = await fetch(catFact);
    console.log(response);//JSON format

    let data = await response.json();//to get js
    console.log(data);

    console.log("Status:", response.status);
    console.log(data.fact);

    let fact = document.querySelector("#catFact");
    fact.innerText = data.fact;
};

//Currency Converter

import { countryList, countryToSymbol } from "./Data.js";

let enter = document.querySelector("#Enter");
let from = document.querySelector("#From");
let to = document.querySelector("#To");
let ans = document.querySelector("#Answer");
let btn = document.querySelector("#btn");
let toFlagImg = document.querySelector("#toFlag");
let fromFlagImg = document.querySelector("#fromFlag");
let pro = document.querySelector("#Process")

btn.addEventListener("click", async () => {
    pro.innerText = "Processing";
    let fromVal = from.value;
    let toVal = to.value;
    let enterVal = enter.value;
    let fromCountry = countryList[fromVal];
    let toCountry = countryList[toVal];
    let fromSymbol = countryToSymbol[fromCountry];
    let toSymbol = countryToSymbol[toCountry];

    toFlagImg.src = `https://flagsapi.com/${toCountry}/flat/32.png`;
    fromFlagImg.src = `https://flagsapi.com/${fromCountry}/flat/32.png`;


    let url = `https://hexarate.paikama.co/api/rates/${from.value}/${to.value}/latest`;
    let rate = await fetch(url);
    let rateData = await rate.json();
    console.log(rateData);
    let answerRate = rateData.data.mid;
    pro.innerText = `${fromSymbol}1 = ${toSymbol}${answerRate.toFixed(2)}`;
    let amount = enterVal * answerRate;
    ans.innerText = `Answer: ${toSymbol}${amount.toFixed(2)}`;

    setTimeout(() => {
        btn.innerText = "Go for the next one";
    }, 2000);
    setTimeout(() => {
        btn.innerText = "Get Exchange Rate";
    }, 3000);
});