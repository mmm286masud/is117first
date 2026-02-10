var btn = document.querySelector(".btn");
var text = document.querySelector(".text");
var number = 0;

btn.addEventListener("click", function () {
    number++;
    text.innerHTML = `Button is clicked: ${number}`;
});