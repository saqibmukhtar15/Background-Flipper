
let myBody = document.getElementsByTagName("body")[0];
let bgFlipperBtn = document.getElementById("bgFlipperBtn");
let colorNameText = document.getElementById("color-name");
let container = document.querySelector(".container");


let colorsArray = ["red", "green", "blue", "orange", "cyan", "purple", "black", "white", "gray"];

const bgFlipperHandler = () => {
    console.log("han dost keys ho...");


    let randomNum = Math.floor(Math.random() * colorsArray.length);
    let chosenColor = colorsArray[randomNum];


    myBody.style.backgroundColor = chosenColor;


    colorNameText.textContent = chosenColor;

}

bgFlipperBtn.addEventListener("click", bgFlipperHandler);