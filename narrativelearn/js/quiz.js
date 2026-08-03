/* =========================================================
   NarrativeLearn — quiz.js
   Pure JavaScript quiz engine (no backend, no database)
   ========================================================= */

const quizQuestions = [
  {
    question: "What is the main purpose of a narrative text?",
    options: [
      "To entertain the reader with a story",
      "To explain how to operate a machine",
      "To report daily weather conditions",
      "To advertise a product"
    ],
    correct: 0
  },
  {
    question: "Which tense is mostly used in narrative text?",
    options: ["Simple Present Tense", "Simple Past Tense", "Future Tense", "Present Continuous Tense"],
    correct: 1
  },
  {
    question: "The part of a narrative text that introduces the characters, time, and place is called...",
    options: ["Resolution", "Complication", "Orientation", "Climax"],
    correct: 2
  },
  {
    question: "The Complication stage consists of Rising Action, Climax, and ...",
    options: ["Falling Action", "Introduction", "Ending Note", "Preview"],
    correct: 0
  },
  {
    question: "The part where the problem in the story is finally solved is called...",
    options: ["Orientation", "Complication", "Rising Action", "Resolution"],
    correct: 3
  },
  {
    question: "In the story \"The Wise Deer and the Golden Forest\", what did Arka find trapped in a net?",
    options: ["A rabbit", "A golden deer", "A tiger", "A bird"],
    correct: 1
  },
  {
    question: "Why did the greedy hunters want to catch the deer?",
    options: [
      "To take care of it",
      "To sell it for a lot of money",
      "To give it to the village",
      "To set it free"
    ],
    correct: 1
  },
  {
    question: "What kind of ending does \"The Wise Deer and the Golden Forest\" have?",
    options: ["Sad Ending", "Cliffhanger", "Happy Ending", "No ending"],
    correct: 2
  },
  {
    question: "What is the Indonesian meaning of the word \"grateful\"?",
    options: ["Takut", "Berani", "Berterima kasih", "Serakah"],
    correct: 2
  },
  {
    question: "What is the meaning of the word \"escape\" as used in the story?",
    options: ["Melarikan diri", "Menangkap", "Menjual", "Menolong"],
    correct: 0
  }
];

let currentQuestion = 0;
let userAnswers = new Array(quizQuestions.length).fill(null);

document.addEventListener('DOMContentLoaded', () => {
  renderQuestion();
  document.getElementById('btnPrev').addEventListener('click', goPrev);
  document.getElementById('btnNext').addEventListener('click', goNext);
});

function renderQuestion() {
  const q = quizQuestions[currentQuestion];
  const total = quizQuestions.length;

  document.getElementById('quizCounter').textContent = `Question ${currentQuestion + 1} of ${total}`;
  document.getElementById('quizProgressFill').style.width = `${((currentQuestion) / total) * 100}%`;
  document.getElementById('quizQuestionText').textContent = q.question;

  const optionsWrap = document.getElementById('quizOptions');
  optionsWrap.innerHTML = '';

  const letters = ['A', 'B', 'C', 'D'];
  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'quiz-option';
    if (userAnswers[currentQuestion] === i) div.classList.add('selected');
    div.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
    div.addEventListener('click', () => selectAnswer(i));
    optionsWrap.appendChild(div);
  });

  document.getElementById('btnPrev').disabled = currentQuestion === 0;
  document.getElementById('btnNext').textContent = currentQuestion === total - 1 ? 'Finish Quiz' : 'Next';
  document.getElementById('btnNext').disabled = userAnswers[currentQuestion] === null;
}

function selectAnswer(index) {
  userAnswers[currentQuestion] = index;
  renderQuestion();
}

function goPrev() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
}

function goNext() {
  if (userAnswers[currentQuestion] === null) return;

  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  let score = 0;
  const reviewData = quizQuestions.map((q, i) => {
    const isCorrect = userAnswers[i] === q.correct;
    if (isCorrect) score++;
    return {
      question: q.question,
      userAnswer: userAnswers[i] !== null ? q.options[userAnswers[i]] : 'No answer',
      correctAnswer: q.options[q.correct],
      isCorrect
    };
  });

  sessionStorage.setItem('nl_score', score);
  sessionStorage.setItem('nl_total', quizQuestions.length);
  sessionStorage.setItem('nl_review', JSON.stringify(reviewData));

  window.location.href = 'result.html';
}
