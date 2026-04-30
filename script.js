const questions = [
  {
    question: "What does HTML stand for?",
    choices: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Markup Logic",
      "Home Tool Markup Language",
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    question: "Which keyword declares a variable that cannot be reassigned?",
    choices: ["let", "var", "const", "define"],
    answer: "const",
  },
  {
    question: "What does CSS stand for?",
    choices: [
      "Cascading Style Sheets",
      "Computer Style System",
      "Creative Style Syntax",
      "Cascading System Sheets",
    ],
    answer: "Cascading Style Sheets",
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    choices: ["//", "##", "**", "%%"],
    answer: "//",
  },
  {
    question: "What method adds an item to the end of an array?",
    choices: [".push()", ".pop()", ".shift()", ".add()"],
    answer: ".push()",
  },
];
let currentQuestion = 0;
let score = 0;

let questionEl = document.getElementById("question");
let choicesEl = document.getElementById("choices");
let nextBtn = document.getElementById("next-btn");
let scoreEl = document.getElementById("score");

function loadQuestion() {
  let current = questions[currentQuestion];
  questionEl.textContent = current.question;
  choicesEl.innerHTML = "";

  for (let i = 0; i < current.choices.length; i++) {
    let btn = document.createElement("button");
    btn.textContent = current.choices[i];
    btn.addEventListener("click", function () {
      checkAnswer(current.choices[i]);
    });
    choicesEl.appendChild(btn);
  }
}
loadQuestion();

function checkAnswer(selected) {
  let current = questions[currentQuestion];
  if (selected === current.answer) {
    score++;
    scoreEl.textContent = "Score: " + score;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    questionEl.textContent =
      "Quiz complete! Your score: " + score + "/" + questions.length;
    choicesEl.innerHTML = "";
    nextBtn.style.display = "none";
    scoreEl.style.display = "none";
  }
}

nextBtn.addEventListener("click", function () {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    questionEl.textContent =
      "Quiz complete! Your score: " + score + "/" + questions.length;
    choicesEl.innerHTML = "";
    nextBtn.style.display = "none";
  }
});
