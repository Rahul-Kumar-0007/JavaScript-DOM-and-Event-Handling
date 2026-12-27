// Select HTML Elements

const greeting = document.getElementById("greeting");
const username = document.getElementById("username");
const greetBtn = document.getElementById("greetBtn");

const boxes = document.querySelectorAll(".box");

// Greeting Button Functionality

greetBtn.addEventListener("click", function() {

    const name = username.value.trim();

    if (name === "") {
        alert("Please enter your name!");
        username.focus();
    } else {
        greeting.textContent = "Hello, " + name;
    }

});

// Press Enter to Greet

username.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        greetBtn.click();
    }

});

// Change Box Background Colour Using DOM

boxes.forEach(function(box) {

    box.addEventListener("click", function() {

        const color = box.getAttribute("data-color");

        box.style.backgroundColor = color;
        box.style.color = (color === "yellow") ? "#000" : "#fff";

    });

});