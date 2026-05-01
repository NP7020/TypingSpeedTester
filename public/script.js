const paragraphs = [
  "Typing is a useful daily skill. This test helps you build speed and accuracy by challenging you to write a full paragraph before the countdown ends.",
  "Strong typing practice focuses on precision first, then speed. A calm mind and steady fingers make every word easier to type correctly.",
  "A good typing test measures how many correct words you can write in a limited time. The more you practice, the better your score becomes.",
  "Speed and accuracy work together. Typing too fast can make mistakes, and typing too slow can lower your performance score.",
  "On a typing test, each correctly typed word matters. Spelling mistakes and missed words affect your final score and overall accuracy."
];

const targetTextEl = document.getElementById("targetText");
const typingArea = document.getElementById("typingArea");
const timerValue = document.getElementById("timerValue");
const accuracyValue = document.getElementById("accuracyValue");
const speedValue = document.getElementById("speedValue");
const scoreValue = document.getElementById("scoreValue");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const customSeconds = document.getElementById("customSeconds");
const durationRadios = document.querySelectorAll("input[name='duration']");
const resultsPanel = document.getElementById("results");

let timer = null;
let timeLeft = 30;
let currentText = "";

function setParagraph() {
  currentText = paragraphs[Math.floor(Math.random() * paragraphs.length)];
  targetTextEl.textContent = currentText;
}

function getDuration() {
  const selected = document.querySelector("input[name='duration']:checked");
  const customValue = Number(customSeconds.value);
  if (selected) return Number(selected.value);
  if (customValue >= 5 && customValue <= 600) return customValue;
  return 30;
}

function setTimerDisplay(value) {
  timeLeft = value;
  timerValue.textContent = value;
}

function setControls({ start, stop, reset, typing }) {
  startBtn.disabled = !start;
  stopBtn.disabled = !stop;
  resetBtn.disabled = !reset;
  typingArea.disabled = !typing;
}

function calculateScore() {
  const typed = typingArea.value.trim();
  const typedWords = typed ? typed.split(/\s+/) : [];
  const referenceWords = currentText.split(/\s+/);
  const correctWords = typedWords.filter((word, index) => word === referenceWords[index]).length;
  const accuracy = typedWords.length ? Math.round((correctWords / typedWords.length) * 100) : 0;
  const minutes = getDuration() / 60;
  const wpm = Math.round(correctWords / minutes);
  const score = Math.round(wpm * (accuracy / 100) + accuracy * 0.7);

  accuracyValue.textContent = `${accuracy}%`;
  speedValue.textContent = `${wpm} WPM`;
  scoreValue.textContent = `${score}`;
}

function endTest() {
  clearInterval(timer);
  timer = null;
  setControls({ start: true, stop: false, reset: true, typing: false });
  stopBtn.disabled = true;
  calculateScore();
}

function startTimer() {
  if (timer) return;
  setControls({ start: false, stop: true, reset: false, typing: true });
  resultsPanel.classList.add("hidden");
  typingArea.value = "";
  typingArea.focus();
  setTimerDisplay(getDuration());

  timer = setInterval(() => {
    setTimerDisplay(timeLeft - 1);
    if (timeLeft <= 0) endTest();
  }, 1000);
}

function resetTest() {
  clearInterval(timer);
  timer = null;
  setParagraph();
  setTimerDisplay(getDuration());
  accuracyValue.textContent = "0%";
  speedValue.textContent = "0 WPM";
  scoreValue.textContent = "0";
  typingArea.value = "";
  resultsPanel.classList.add("hidden");
  setControls({ start: true, stop: false, reset: false, typing: false });
}

durationRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    if (!timer) {
      setTimerDisplay(getDuration());
      customSeconds.value = radio.value;
    }
  });
});

customSeconds.addEventListener("input", () => {
  const value = Number(customSeconds.value);
  if (value >= 5 && value <= 600) {
    durationRadios.forEach((radio) => (radio.checked = false));
    setTimerDisplay(value);
  }
});

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", () => timer && endTest());
resetBtn.addEventListener("click", resetTest);

setParagraph();
setTimerDisplay(timeLeft);
