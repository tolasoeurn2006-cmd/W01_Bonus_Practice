// DOM ELEMENTS
const dom_start = document.getElementById("start");
const startBtn = document.getElementById("start-btn");
const dom_quiz = document.getElementById("quiz");
const dom_score = document.getElementById("score");

const dom_question = document.getElementById("question");
const dom_choiceA = document.getElementById("A");
const dom_choiceB = document.getElementById("B");
const dom_choiceC = document.getElementById("C");
const dom_choiceD = document.getElementById("D");

// DATA
const questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets",
    choiceD: "I don't know!",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "JavaScript",
    choiceD: "RonanScript",
    correct: "C",
  }
];

let runningQuestionIndex = 0;
let score = 0;

// UTIL FUNCTIONS
function hide(el) {
  el.style.display = "none";
}

function show(el) {
  el.style.display = "block";
}

// INITIAL STATE
show(dom_start);
hide(dom_quiz);
hide(dom_score);

// EVENTS
startBtn.addEventListener("click", onStart);

// START QUIZ
function onStart() {
  runningQuestionIndex = 0;
  score = 0;

  hide(dom_start);
  hide(dom_score);
  show(dom_quiz);

  renderQuestion();
}

// RENDER QUESTION
function renderQuestion() {
  const q = questions[runningQuestionIndex];

  dom_question.textContent = q.title;
  dom_choiceA.textContent = q.choiceA;
  dom_choiceB.textContent = q.choiceB;
  dom_choiceC.textContent = q.choiceC;
  dom_choiceD.textContent = q.choiceD;
}

// HANDLE ANSWER
function onPlayerSubmit(answer) {
  if (answer === questions[runningQuestionIndex].correct) {
    score++;
  }

  runningQuestionIndex++;

  if (runningQuestionIndex < questions.length) {
    renderQuestion();
  } else {
    hide(dom_quiz);
    show(dom_score);
    renderScore();
  }
}

// RENDER SCORE
function renderScore() {
  const percent = Math.round((score / questions.length) * 100);
  let emoji = percent >= 80 ? "🏆" : percent >= 50 ? "😊" : "😢";

  dom_score.innerHTML = `
    <h2>Your Score</h2>
    <p>${score} / ${questions.length}</p>
    <p>${percent}%</p>
    <h1>${emoji}</h1>
  `;
}
