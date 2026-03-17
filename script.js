// Game Data
const questionsPart1 = [
    { text: "To move from one place to another.", options: ["Run", "Go", "Stay"], answer: 1 }, 
    { text: "To put food in your mouth and swallow it.", options: ["Drink", "Make", "Eat"], answer: 2 },
    { text: "To use your eyes to look at something.", options: ["See", "Hear", "Speak"], answer: 0 },
    { text: "To give money to get something from a shop.", options: ["Sell", "Buy", "Find"], answer: 1 },
    { text: "To rest your eyes and body at night.", options: ["Dream", "Sleep", "Sit"], answer: 1 },
    { text: "To use a pen or pencil to put words on paper.", options: ["Draw", "Read", "Write"], answer: 2 },
    { text: "To move very fast using your legs.", options: ["Walk", "Run", "Jump"], answer: 1 },
    { text: "To say words to another person.", options: ["Listen", "Speak", "Think"], answer: 1 },
    { text: "To create or build something.", options: ["Make", "Break", "Take"], answer: 0 },
    { text: "To put liquid in your mouth and swallow it.", options: ["Eat", "Cook", "Drink"], answer: 2 },
    { text: "To have a sound come into your ears.", options: ["Hear", "See", "Smell"], answer: 0 },
    { text: "To understand or have information about something.", options: ["Forget", "Know", "Guess"], answer: 1 },
    { text: "To go to bed and have stories in your head.", options: ["Sleep", "Think", "Dream"], answer: 2 },
    { text: "To arrive at a place.", options: ["Go", "Come", "Leave"], answer: 1 },
    { text: "To find something you were looking for.", options: ["Lose", "Find", "Hide"], answer: 1 },
    { text: "To travel by using a bike or a horse.", options: ["Drive", "Walk", "Ride"], answer: 2 },
    { text: "To get something into your hands.", options: ["Take", "Give", "Put"], answer: 0 },
    { text: "To use a car to go somewhere.", options: ["Ride", "Fly", "Drive"], answer: 2 },
    { text: "To prepare food using heat.", options: ["Eat", "Cook", "Wash"], answer: 1 },
    { text: "To go through the air like a bird.", options: ["Run", "Swim", "Fly"], answer: 2 }
];

const questionsPart2 = [
    { verb: "Go", past: "Went" },
    { verb: "Eat", past: "Ate" },
    { verb: "See", past: "Saw" },
    { verb: "Buy", past: "Bought" },
    { verb: "Sleep", past: "Slept" },
    { verb: "Write", past: "Wrote" },
    { verb: "Run", past: "Ran" },
    { verb: "Speak", past: "Spoke" },
    { verb: "Make", past: "Made" },
    { verb: "Drink", past: "Drank" },
    { verb: "Hear", past: "Heard" },
    { verb: "Know", past: "Knew" },
    { verb: "Dream", past: "Dreamt / Dreamed" },
    { verb: "Come", past: "Came" },
    { verb: "Find", past: "Found" },
    { verb: "Ride", past: "Rode" },
    { verb: "Take", past: "Took" },
    { verb: "Drive", past: "Drove" },
    { verb: "Cook", past: "Cooked" },
    { verb: "Fly", past: "Flew" },
    { verb: "Give", past: "Gave" },
    { verb: "Sing", past: "Sang" },
    { verb: "Swim", past: "Swam" },
    { verb: "Read", past: "Read" },
    { verb: "Break", past: "Broke" },
    { verb: "Think", past: "Thought" },
    { verb: "Bring", past: "Brought" },
    { verb: "Forget", past: "Forgot" },
    { verb: "Win", past: "Won" },
    { verb: "Sell", past: "Sold" }
];

const questionsPart3 = [
    { rawWords: ["I", "English", "every", "day", "study"], answer: "I study English every day" },
    { rawWords: ["She", "an", "apple", "ate", "yesterday"], answer: "She ate an apple yesterday" },
    { rawWords: ["They", "football", "playing", "are"], answer: "They are playing football" },
    { rawWords: ["We", "went", "park", "to", "the"], answer: "We went to the park" },
    { rawWords: ["He", "a", "book", "reading", "is"], answer: "He is reading a book" },
    { rawWords: ["My", "car", "bought", "a", "dad"], answer: "My dad bought a car" },
    { rawWords: ["You", "are", "my", "friend", "best"], answer: "You are my best friend" },
    { rawWords: ["The", "sleeping", "dog", "is"], answer: "The dog is sleeping" },
    { rawWords: ["I", "listening", "music", "like", "to"], answer: "I like listening to music" },
    { rawWords: ["She", "picture", "a", "drew", "beautiful"], answer: "She drew a beautiful picture" }
];

// Game State
let currentPart = 0;
let currentIndex = 0;
let isAnswerRevealed = false;
let selectedWords = [];
let availableWords = [];

// DOM Elements
const screens = document.querySelectorAll('.screen');

// Part 1 Elements
const p1Progress = document.getElementById('p1-progress');
const p1Question = document.getElementById('p1-question');
const p1Options = document.getElementById('p1-options');
const p1ShowBtn = document.getElementById('p1-show-btn');

// Part 2 Elements
const p2Progress = document.getElementById('p2-progress');
const p2Verb = document.getElementById('p2-verb');
const p2AnswerBox = document.getElementById('p2-answer-box');
const p2Answer = document.getElementById('p2-answer');
const p2ShowBtn = document.getElementById('p2-show-btn');

// Part 3 Elements
const p3Progress = document.getElementById('p3-progress');
const p3Constructed = document.getElementById('p3-constructed');
const p3Words = document.getElementById('p3-words');
const p3ResultMsg = document.getElementById('p3-result-msg');
const p3ShowBtn = document.getElementById('p3-show-btn');

function showScreen(screenId) {
    screens.forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function startGame(partNumber) {
    currentPart = partNumber;
    currentIndex = 0;
    loadQuestion();
    showScreen(`part${partNumber}-screen`);
}

function backToMenu() {
    currentPart = 0;
    showScreen('start-screen');
}

function loadQuestion() {
    isAnswerRevealed = false;
    
    if (currentPart === 1) {
        if (currentIndex >= questionsPart1.length) {
            showScreen('result-screen');
            return;
        }
        
        const q = questionsPart1[currentIndex];
        p1Progress.textContent = `${currentIndex + 1} / ${questionsPart1.length}`;
        p1Question.textContent = q.text;
        
        const letters = ['A', 'B', 'C'];
        p1Options.innerHTML = '';
        q.options.forEach((opt, idx) => {
            const div = document.createElement('div');
            div.className = 'option';
            div.id = `p1-opt-${idx}`;
            div.innerHTML = `<span class="letter">${letters[idx]}</span> ${opt}`;
            p1Options.appendChild(div);
        });
        p1ShowBtn.textContent = "Show Answer";
        
    } else if (currentPart === 2) {
        if (currentIndex >= questionsPart2.length) {
            showScreen('result-screen');
            return;
        }
        
        const q = questionsPart2[currentIndex];
        p2Progress.textContent = `${currentIndex + 1} / ${questionsPart2.length}`;
        p2Verb.textContent = q.verb;
        p2Answer.textContent = q.past;
        p2AnswerBox.classList.add('hidden');
        p2ShowBtn.textContent = "Reveal Answer";
        
    } else if (currentPart === 3) {
        if (currentIndex >= questionsPart3.length) {
            showScreen('result-screen');
            return;
        }
        
        const q = questionsPart3[currentIndex];
        p3Progress.textContent = `${currentIndex + 1} / ${questionsPart3.length}`;
        
        selectedWords = [];
        // Shuffle the raw words so they aren't in the exact answer order if randomly matched
        availableWords = [...q.rawWords].sort(() => Math.random() - 0.5);
        
        p3ResultMsg.classList.add('hidden');
        p3ShowBtn.textContent = "Show Answer";
        renderPart3();
    }
}

function showAnswer(part) {
    if (isAnswerRevealed) return;
    
    if (part === 1) {
        const q = questionsPart1[currentIndex];
        const correctOpt = document.getElementById(`p1-opt-${q.answer}`);
        if(correctOpt) correctOpt.classList.add('correct');
    } else if (part === 2) {
        p2AnswerBox.classList.remove('hidden');
    } else if (part === 3) {
        const q = questionsPart3[currentIndex];
        p3Constructed.innerHTML = '';
        p3Constructed.className = 'constructed-sentence'; 
        
        const correctWords = q.answer.split(' ');
        correctWords.forEach(w => {
            const span = document.createElement('span');
            span.className = 'sentence-word';
            span.textContent = w;
            p3Constructed.appendChild(span);
        });
        
        p3Words.innerHTML = ''; 
        
        p3ResultMsg.textContent = "The correct answer is shown above!";
        p3ResultMsg.className = "result-msg success";
        p3ResultMsg.classList.remove('hidden');
    }
    
    isAnswerRevealed = true;
}

function nextQuestion(part) {
    currentIndex++;
    loadQuestion();
}

// ============== Part 3 Logic ==============
function renderPart3() {
    p3Constructed.innerHTML = '';
    
    if (selectedWords.length === 0) {
        p3Constructed.className = 'constructed-sentence empty';
    } else {
        p3Constructed.className = 'constructed-sentence';
        selectedWords.forEach((wordObj, i) => {
            const span = document.createElement('span');
            span.className = 'sentence-word';
            span.textContent = wordObj.word;
            span.onclick = () => removeWord(i);
            p3Constructed.appendChild(span);
        });
    }
    
    p3Words.innerHTML = '';
    availableWords.forEach((word, i) => {
        const isUsed = selectedWords.some(sw => sw.index === i);
        const btn = document.createElement('button');
        btn.className = `word-btn ${isUsed ? 'used' : ''}`;
        btn.textContent = word;
        if (!isUsed) {
            btn.onclick = () => selectWord(word, i);
        }
        p3Words.appendChild(btn);
    });
    
    checkSentence();
}

function selectWord(word, index) {
    if (isAnswerRevealed) return;
    selectedWords.push({ word, index });
    renderPart3();
}

function removeWord(selectedArrIndex) {
    if (isAnswerRevealed) return;
    selectedWords.splice(selectedArrIndex, 1);
    renderPart3();
}

function resetSentence() {
    if (isAnswerRevealed) return;
    selectedWords = [];
    p3ResultMsg.classList.add('hidden');
    renderPart3();
}

function checkSentence() {
    const q = questionsPart3[currentIndex];
    if (selectedWords.length === q.rawWords.length) {
        const built = selectedWords.map(sw => sw.word).join(' ');
        if (built.toLowerCase() === q.answer.toLowerCase()) {
            p3ResultMsg.textContent = "Correct! Well done!";
            p3ResultMsg.className = "result-msg success";
            p3ResultMsg.classList.remove('hidden');
            isAnswerRevealed = true;
        } else {
            p3ResultMsg.textContent = "Not quite right. Try again!";
            p3ResultMsg.className = "result-msg error";
            p3ResultMsg.classList.remove('hidden');
            
            setTimeout(() => {
                if(!isAnswerRevealed) p3ResultMsg.classList.add('hidden');
            }, 2500);
        }
    }
}

// ============== Scoreboard Logic ==============
function updateScore(teamId, change) {
    const input = document.getElementById(`score-${teamId}`);
    let val = parseInt(input.value) || 0;
    val += change;
    input.value = Math.max(0, val); // Prevent negative numbers if you prefer, or remove Math.max if negative allowed
}

function manualScoreUpdate(teamId) {
    const input = document.getElementById(`score-${teamId}`);
    let val = parseInt(input.value);
    if (isNaN(val)) input.value = 0;
}
