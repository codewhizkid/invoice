const barFill = document.getElementById("barFill");
const progressPercent = document.getElementById("progressPercent");
const progressText = document.getElementById("progressText");
const statusLine = document.getElementById("statusLine");
const messageText = document.getElementById("messageText");
const loadingScreen = document.getElementById("loadingScreen");
const revealScreen = document.getElementById("revealScreen");

const verifyBtn = document.getElementById("verifyBtn");
const finalCode = document.getElementById("finalCode");
const finalMessage = document.getElementById("finalMessage");
const countdown = document.getElementById("countdown");
const replayBtn = document.getElementById("replayBtn");
const closeBtn = document.getElementById("closeBtn");

let progress = 0;
let timeLeft = 15 * 60;
let countdownTimer = null;

function formatTime(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function startCountdown() {
  countdown.textContent = formatTime(timeLeft);

  countdownTimer = setInterval(() => {
    timeLeft--;

    if (timeLeft <= 0) {
      clearInterval(countdownTimer);
      countdown.textContent = "00:00";
      return;
    }

    countdown.textContent = formatTime(timeLeft);
  }, 1000);
}

function startSequence() {
  progress = 0;
  barFill.style.width = "0%";
  progressPercent.textContent = "0%";
  loadingScreen.style.display = "block";
  revealScreen.classList.remove("show");

  if (countdownTimer) {
    clearInterval(countdownTimer);
  }

  timeLeft = 15 * 60;
  countdown.style.display = "block";
  finalCode.style.display = "inline-block";
  verifyBtn.style.display = "inline-block";
  finalMessage.style.display = "none";
  finalCode.value = "";

  let timer = setInterval(() => {
    progress += Math.random() * 10;

    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);

      setTimeout(() => {
        loadingScreen.style.display = "none";
        revealScreen.classList.add("show");
        startCountdown();
      }, 1000);
    }

    barFill.style.width = progress + "%";
    progressPercent.textContent = Math.floor(progress) + "%";
  }, 200);
}

verifyBtn.addEventListener("click", () => {
  if (finalCode.value.length === 4) {
    clearInterval(countdownTimer);
    countdown.style.display = "none";
    finalCode.style.display = "none";
    verifyBtn.style.display = "none";
    finalMessage.style.display = "block";
  } else {
    alert("Enter any 4-digit code.");
  }
});

replayBtn.addEventListener("click", () => {
  startSequence();
});

closeBtn.addEventListener("click", () => {
  alert("You may now dramatically close the page.");
});

startSequence();