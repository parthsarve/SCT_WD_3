// ─── QUESTION BANK ───────────────────────────────────────────────────────────
const questions = [
  {
    type: "mcq",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: "Mars"
  },
  {
    type: "mcq",
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: "Pacific Ocean"
  },
  {
    type: "mcq",
    question: "Who wrote the play 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
    answer: "William Shakespeare"
  },
  {
    type: "multi",
    question: "Which of these are programming languages? (Select all that apply)",
    options: ["Python", "HTML", "Java", "Photoshop", "JavaScript"],
    answer: ["Python", "Java", "JavaScript"]
  },
  {
    type: "mcq",
    question: "What is the chemical symbol for Gold?",
    options: ["Gd", "Go", "Au", "Ag"],
    answer: "Au"
  },
  {
    type: "fill",
    question: "The process by which plants make food using sunlight is called ___________.",
    answer: "photosynthesis"
  },
  {
    type: "multi",
    question: "Which of these countries are in Europe? (Select all that apply)",
    options: ["Brazil", "France", "Germany", "Japan", "Italy"],
    answer: ["France", "Germany", "Italy"]
  },
  {
    type: "mcq",
    question: "How many sides does a hexagon have?",
    options: ["5", "6", "7", "8"],
    answer: "6"
  },
  {
    type: "fill",
    question: "The capital city of Japan is ___________.",
    answer: "tokyo"
  },
  {
    type: "mcq",
    question: "Which gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: "Carbon Dioxide"
  }
];

// ─── STATE ────────────────────────────────────────────────────────────────────
let currentIndex = 0;
let score = 0;
let timerInterval = null;
let timeLeft = 15;
let userAnswers = [];
const TIMER_DURATION = 15;

// ─── SCREEN MANAGEMENT ───────────────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ─── START ────────────────────────────────────────────────────────────────────
function startQuiz() {
  currentIndex = 0;
  score = 0;
  userAnswers = [];
  document.getElementById('live-score').textContent = 0;
  showScreen('quiz-screen');
  loadQuestion();
}

// ─── LOAD QUESTION ────────────────────────────────────────────────────────────
function loadQuestion() {
  const q = questions[currentIndex];

  document.getElementById('feedback-msg').textContent = '';
  document.getElementById('btn-next').textContent = 'Submit Answer';

  document.getElementById('question-text').textContent = q.question;

  const optCont = document.getElementById('options-container');
  optCont.innerHTML = '';

  if (q.type !== 'fill') {
    q.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.textContent = opt;
      btn.onclick = () => toggleOption(btn, q.type);
      optCont.appendChild(btn);
    });
  }

  startTimer();
}

// ─── OPTION TOGGLE ────────────────────────────────────────────────────────────
function toggleOption(btn, type) {
  if (type === 'mcq') {
    document.querySelectorAll('#options-container button')
      .forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  } else {
    btn.classList.toggle('selected');
  }
}

// ─── TIMER ────────────────────────────────────────────────────────────────────
function startTimer() {
  clearInterval(timerInterval);
  timeLeft = TIMER_DURATION;

  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById('timer-text').textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      autoTimeOut();
    }
  }, 1000);
}

function autoTimeOut() {
  alert("Time's up!");
  nextQuestion();
}

// ─── SUBMIT ANSWER ────────────────────────────────────────────────────────────
function submitAnswer() {
  clearInterval(timerInterval);
  const q = questions[currentIndex];
  let userAnswer;

  if (q.type === 'fill') {
    userAnswer = document.getElementById('fill-input').value.trim().toLowerCase();
  } else {
    const selected = [...document.querySelectorAll('.selected')]
      .map(b => b.textContent);
    userAnswer = q.type === 'mcq' ? selected[0] : selected;
  }

  if (JSON.stringify(userAnswer) === JSON.stringify(q.answer)) {
    score++;
  }

  userAnswers.push({ q, userAnswer });

  nextQuestion();
}

// ─── NEXT QUESTION ────────────────────────────────────────────────────────────
function nextQuestion() {
  currentIndex++;
  if (currentIndex >= questions.length) {
    showResults();
  } else {
    loadQuestion();
  }
}

// ─── RESULTS ─────────────────────────────────────────────────────────────────
function showResults() {
  showScreen('results-screen');
  document.getElementById('final-score').textContent = score;
}

// ─── RESTART ─────────────────────────────────────────────────────────────────
function restartQuiz() {
  startQuiz();
}