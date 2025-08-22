const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Paris", "London", "Madrid"],
    answer: 1
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "Python", "JavaScript", "C++"],
    answer: 2
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Van Gogh", "Da Vinci", "Picasso", "Rembrandt"],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next');
const resultEl = document.getElementById('result');

function loadQuestion() {
  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = '';
  resultEl.textContent = '';
  selectedOption = null;

  q.options.forEach((option, idx) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.textContent = option;
    btn.className = 'option-btn';
    btn.onclick = () => selectOption(idx, btn);
    li.appendChild(btn);
    optionsEl.appendChild(li);
  });
}

function selectOption(idx, btn) {
  selectedOption = idx;
  document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

nextBtn.onclick = () => {
  if (selectedOption === null) {
    resultEl.textContent = "Please select an option.";
    return;
  }
  if (selectedOption === quizData[currentQuestion].answer) {
    score++;
    resultEl.textContent = "Correct!";
  } else {
    resultEl.textContent = "Wrong!";
  }
  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
      loadQuestion();
    } else {
      showScore();
    }
  }, 700);
};

function showScore() {
  questionEl.textContent = "Quiz Finished!";
  optionsEl.innerHTML = '';
  nextBtn.style.display = 'none';
  resultEl.textContent = `Your score: ${score} / ${quizData.length}`;
}

loadQuestion();