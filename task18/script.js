// Select HTML Elements

const openVideo = document.getElementById("openVideo");
const modal = document.getElementById("videoModal");
const closeVideo = document.getElementById("closeVideo");

const playPause = document.getElementById("playPause");
const progress = document.getElementById("progress");
const time = document.getElementById("time");

const demoHeading = document.getElementById("demoHeading");
const demoName = document.getElementById("demoName");
const demoCaption = document.getElementById("demoCaption");

const colorBoxes = document.querySelectorAll(".color");


// Video Variables

let currentTime = 0;
let isPlaying = false;
let timer = null;

const duration = 20;


// Format Time

function formatTime(seconds) {

    const value = Math.floor(seconds);

    const minutes = Math.floor(value / 60);
    const secondsLeft = value % 60;

    return minutes + ":" +
        String(secondsLeft).padStart(2, "0");
}


// Update Video Controls

function updateControls() {

    progress.value = currentTime;

    time.textContent =
        formatTime(currentTime) + " / 0:20";

    playPause.textContent =
        isPlaying ? "Ⅱ Pause" : "▶ Play";
}


// Reset Demo

function resetDemo() {

    demoHeading.textContent = "Hello";
    demoName.textContent = "Aakash";

    demoCaption.textContent =
        "Welcome to DOM and Event Handling.";

    colorBoxes.forEach(function(box) {
        box.style.backgroundColor = "#eeeeee";
        box.style.color = "#222222";
    });
}


// Show Animation According to Time

function showDemo(seconds) {

    resetDemo();

    if (seconds >= 3) {
        demoCaption.textContent =
            "Four colour boxes are displayed.";
    }

    if (seconds >= 5) {

        const red = document.querySelector(
            '[data-color="red"]'
        );

        red.style.backgroundColor = "red";
        red.style.color = "white";

        demoCaption.textContent =
            "Click Red to change its background.";
    }

    if (seconds >= 8) {

        const blue = document.querySelector(
            '[data-color="blue"]'
        );

        blue.style.backgroundColor = "blue";
        blue.style.color = "white";
    }

    if (seconds >= 10) {

        const green = document.querySelector(
            '[data-color="green"]'
        );

        green.style.backgroundColor = "green";
        green.style.color = "white";
    }

    if (seconds >= 12) {

        const yellow = document.querySelector(
            '[data-color="yellow"]'
        );

        yellow.style.backgroundColor = "yellow";
        yellow.style.color = "black";
    }

    if (seconds >= 15) {

        demoCaption.textContent =
            "Enter your name and click Greet.";
    }

    if (seconds >= 18) {

        demoHeading.textContent = "Hello, Aakash";

        demoCaption.textContent =
            "Greeting message updated successfully!";
    }
}


// Stop Video

function stopVideo() {

    isPlaying = false;

    clearInterval(timer);
    timer = null;

    updateControls();
}


// Play Video

function startVideo() {

    if (currentTime >= duration) {
        currentTime = 0;
        showDemo(currentTime);
    }

    if (isPlaying) return;

    isPlaying = true;
    updateControls();

    timer = setInterval(function() {

        currentTime = Math.min(
            currentTime + 0.1,
            duration
        );

        showDemo(currentTime);
        updateControls();

        if (currentTime >= duration) {
            stopVideo();
        }

    }, 100);
}


// Open Video When Image Is Clicked

openVideo.addEventListener("click", function() {

    modal.classList.add("show");

    currentTime = 0;

    showDemo(currentTime);

    updateControls();

    startVideo();

});


// Play and Pause Button

playPause.addEventListener("click", function() {

    if (isPlaying) {
        stopVideo();
    } else {
        startVideo();
    }

});


// Progress Bar

progress.addEventListener("input", function() {

    currentTime = Number(progress.value);

    showDemo(currentTime);
    updateControls();

    if (currentTime >= duration) {
        stopVideo();
    }

});


// Close Video

function closePlayer() {

    stopVideo();

    modal.classList.remove("show");

}

closeVideo.addEventListener("click", closePlayer);


// Close When Clicking Outside

modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        closePlayer();
    }

});


// Escape Key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closePlayer();
    }

});


// Initial Setup

updateControls();