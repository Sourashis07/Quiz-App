let questions = [];
let currentIndex = 0;
let score = 0;
let timer;
let timeLeft = 60;
let selectedQuestions = [];

// Load questions.json
async function loadQuestions() {
  try {
    const res = await fetch("questions.json");
    questions = await res.json();

    // Pick how many questions user selected
    const quizLength = parseInt(localStorage.getItem("quizLength")) || 10;
    selectedQuestions = questions.slice(0, quizLength);

    startQuiz();
  } catch (err) {
    console.error("Error loading questions:", err);
  }
}

function startQuiz() {
  currentIndex = 0;
  score = 0;
  showQuestion();
  startTimer();
}

function showQuestion() {
  if (currentIndex >= selectedQuestions.length) {
    endQuiz();
    return;
  }

  const q = selectedQuestions[currentIndex];
  document.getElementById("question").textContent = q.question;

  const optionsList = document.getElementById("options");
  optionsList.innerHTML = "";
  q.options.forEach((opt, i) => {
    const li = document.createElement("li");
    li.textContent = opt;
    li.onclick = () => selectAnswer(opt, q.answer);
    optionsList.appendChild(li);
  });

  // Update progress bar
  const progress = ((currentIndex) / selectedQuestions.length) * 100;
  document.getElementById("progressBar").style.width = progress + "%";
}

function selectAnswer(choice, correct) {
  if (choice === correct) {
    score++;
  }
  currentIndex++;
  showQuestion();
}

function startTimer() {
  timeLeft = 60;
  document.getElementById("timer").textContent = `Time: ${timeLeft}s`;
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = `Time: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      endQuiz();
    }
  }, 1000);
}

function endQuiz() {
  clearInterval(timer);
  document.querySelector(".quiz-container").style.display = "none";
  const modal = document.getElementById("scoreModal");
  modal.classList.remove("hidden");
  document.getElementById("scoreText").textContent =
    `You scored ${score} / ${selectedQuestions.length}`;
}

// Init
if (window.location.pathname.includes("quiz.html")) {
  loadQuestions();
}
