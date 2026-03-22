const myButton = document.getElementById("myButton");
const label = document.getElementById("label");

const min = 1;
const max = 100;

myButton.onclick = function () {
    const randomNum1 = Math.floor(Math.random() * (max - min + 1)) + min;
   

    label.textContent = randomNum1
    
};
