let startTime = 0;
let updatedTime = 0;
let difference = 0;
let timerInterval;
let running = false;
let lapCount = 0;

const display = document.getElementById("display");
const startStopButton = document.getElementById("startStop");
const resetButton = document.getElementById("reset");
const lapButton = document.getElementById("lap");
const laps = document.getElementById("laps");

function startStopwatch() {
  if (!running) {
    startTime = new Date().getTime() - difference;
    timerInterval = setInterval(updateDisplay, 10);
    running = true;
    startStopButton.textContent = "Pause";
    startStopButton.style.background = "#ff5555";
  } else {
    clearInterval(timerInterval);
    running = false;
    startStopButton.textContent = "Start";
    startStopButton.style.background = "#00c6ff";
  }
}

function resetStopwatch() {
  clearInterval(timerInterval);
  running = false;
  difference = 0;
  display.textContent = "00:00:00.00";
  startStopButton.textContent = "Start";
  startStopButton.style.background = "#00c6ff";
  laps.innerHTML = "";
  lapCount = 0;
}

function updateDisplay() {
  updatedTime = new Date().getTime();
  difference = updatedTime - startTime;

  let hours = Math.floor(difference / (1000 * 60 * 60));
  let minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((difference % (1000 * 60)) / 1000);
  let milliseconds = Math.floor((difference % 1000) / 10);

  display.textContent =
    (hours < 10 ? "0" + hours : hours) +
    ":" +
    (minutes < 10 ? "0" + minutes : minutes) +
    ":" +
    (seconds < 10 ? "0" + seconds : seconds) +
    "." +
    (milliseconds < 10 ? "0" + milliseconds : milliseconds);
}

function recordLap() {
  if (running) {
    lapCount++;
    const lapTime = display.textContent;
    const li = document.createElement("li");
    li.textContent = `Lap ${lapCount}: ${lapTime}`;
    laps.prepend(li);
  }
}

// Event listeners
startStopButton.addEventListener("click", startStopwatch);
resetButton.addEventListener("click", resetStopwatch);
lapButton.addEventListener("click", recordLap);
