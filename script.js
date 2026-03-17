// Sample paragraphs
const paragraphs = [
    "The quick brown fox jumps over the lazy dog. This pangram contains every letter of the alphabet at least once. It's often used to test typewriters and keyboards.",
    "In a hole in the ground there lived a hobbit. Not a nasty, dirty, wet hole, filled with the ends of worms and an oozy smell, nor yet a dry, bare, sandy hole with nothing in it to sit down on or to eat: it was a hobbit-hole, and that means comfort.",
    "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness.",
    "To be or not to be, that is the question: Whether 'tis nobler in the mind to suffer the slings and arrows of outrageous fortune, or to take arms against a sea of troubles, and by opposing end them.",
    "All happy families are alike; each unhappy family is unhappy in its own way. Everything was in confusion in the Oblonskys' house. The wife had discovered that the husband was carrying on an intrigue with a French girl.",
    "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood.",
    "Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world.",
    "The man in black fled across the desert, and the gunslinger followed. The desert was the apotheosis of all deserts, huge, standing to the sky for what looked like eternity in all directions.",
    "Far out in the uncharted backwaters of the unfashionable end of the western spiral arm of the Galaxy lies a small unregarded yellow sun. Orbiting this at a distance of roughly ninety-two million miles is an utterly insignificant little blue green planet."
];

// DOM elements
const textDisplay = document.getElementById('text-display');
const inputField = document.getElementById('input-field');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const durationSelect = document.getElementById('duration');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const mistakesDisplay = document.getElementById('mistakes');
const timerDisplay = document.getElementById('timer');
const progressBar = document.getElementById('progress');

// State variables
let currentParagraph = '';
let charSpans = [];
let timer = null;
let timeLeft = 60;
let isTestActive = false;
let startTime = null;
let totalChars = 0;
let correctChars = 0;
let mistakes = 0;

// Initialize
function init() {
    selectRandomParagraph();
    setupEventListeners();
    updateTimerDisplay();
}

function selectRandomParagraph() {
    currentParagraph = paragraphs[Math.floor(Math.random() * paragraphs.length)];
    displayParagraph();
}

function displayParagraph() {
    textDisplay.innerHTML = '';
    charSpans = [];
    
    for (let char of currentParagraph) {
        const span = document.createElement('span');
        span.textContent = char;
        span.classList.add('char');
        textDisplay.appendChild(span);
        charSpans.push(span);
    }
}

function setupEventListeners() {
    startBtn.addEventListener('click', startTest);
    restartBtn.addEventListener('click', restartTest);
    inputField.addEventListener('input', handleInput);
    durationSelect.addEventListener('change', updateTimerDisplay);
}

function updateTimerDisplay() {
    const selectedDuration = parseInt(durationSelect.value);
    timerDisplay.textContent = selectedDuration + 's';
    timeLeft = selectedDuration;
    progressBar.style.width = '0%';
}

function startTest() {
    if (isTestActive) return;
    
    isTestActive = true;
    startTime = Date.now();
    inputField.disabled = false;
    inputField.focus();
    inputField.value = '';
    startBtn.disabled = true;
    durationSelect.disabled = true;
    
    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft + 's';
        const totalTime = parseInt(durationSelect.value);
        const progress = ((totalTime - timeLeft) / totalTime) * 100;
        progressBar.style.width = progress + '%';
        
        if (timeLeft <= 0) {
            endTest();
        }
    }, 1000);
}

function handleInput() {
    if (!isTestActive) {
        startTest();
    }
    
    const typedText = inputField.value;
    totalChars = typedText.length;
    correctChars = 0;
    mistakes = 0;
    
    // Update highlighting
    for (let i = 0; i < charSpans.length; i++) {
        charSpans[i].classList.remove('correct', 'incorrect');
        
        if (i < typedText.length) {
            if (typedText[i] === currentParagraph[i]) {
                charSpans[i].classList.add('correct');
                correctChars++;
            } else {
                charSpans[i].classList.add('incorrect');
                mistakes++;
            }
        }
    }
    
    updateStats();
    
    // Check if test is complete
    if (typedText.length >= currentParagraph.length) {
        endTest();
    }
}

function updateStats() {
    // Calculate WPM
    const timeElapsed = (Date.now() - startTime) / 1000 / 60; // in minutes
    const wordsTyped = totalChars / 5; // standard: 5 chars = 1 word
    const wpm = Math.round(wordsTyped / timeElapsed) || 0;
    wpmDisplay.textContent = wpm;
    
    // Calculate accuracy
    const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;
    accuracyDisplay.textContent = accuracy + '%';
    
    // Mistakes
    mistakesDisplay.textContent = mistakes;
}

function endTest() {
    isTestActive = false;
    clearInterval(timer);
    inputField.disabled = true;
    startBtn.disabled = false;
    durationSelect.disabled = false;
    
    // Final stats update
    updateStats();
}

function restartTest() {
    endTest();
    selectRandomParagraph();
    inputField.value = '';
    mistakes = 0;
    correctChars = 0;
    totalChars = 0;
    updateTimerDisplay();
    updateStats();
    accuracyDisplay.textContent = '100%';
    wpmDisplay.textContent = '0';
    mistakesDisplay.textContent = '0';
}

// Initialize the app
init();