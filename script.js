
const questions = [
    {
        question: "Which language is used to structure a webpage?",
        answers: ["CSS", "HTML", "Python", "Java"],
        correct: "HTML"
    },
    {
        question: "What does CPU stand for?",
        answers: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        correct: "Central Processing Unit"
    },
    {
        question: "What is 25 × 4?",
        answers: ["80", "90", "100", "120"],
        correct: "100"
    },
    {
        question: "What is the square root of 144?",
        answers: ["10", "11", "12", "14"],
        correct: "12"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: "Mars"
    },
    {
        question: "Which gas do humans need to breathe?",
        answers: ["Carbon dioxide", "Oxygen", "Hydrogen", "Nitrogen"],
        correct: "Oxygen"
    },
    {
        question: "Who was the first Prime Minister of India?",
        answers: [
            "Mahatma Gandhi",
            "Jawaharlal Nehru",
            "Sardar Patel",
            "Dr. Rajendra Prasad"
        ],
        correct: "Jawaharlal Nehru"
    },
    {
        question: "In which year did India gain independence?",
        answers: ["1945", "1946", "1947", "1950"],
        correct: "1947"
    },
    {
        question: "Which is the largest ocean in the world?",
        answers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: "Pacific Ocean"
    },
    {
        question: "What is the chemical formula of water?",
        answers: ["CO2", "O2", "H2O", "NaCl"],
        correct: "H2O"
    }
];

let currentQuestionIndex = 0;
let score = 0;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;

    startScreen.classList.add("hide");
    resultScreen.classList.add("hide");
    quizScreen.classList.remove("hide");

    showQuestion();
}

function showQuestion() {
    resetState();

    let currentQuestion = questions[currentQuestionIndex];

    questionElement.textContent = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer;

        button.addEventListener("click", () => selectAnswer(button, answer));

        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextBtn.classList.add("hide");
    answerButtons.innerHTML = "";
}


function selectAnswer(selectedButton, answer) {
    const correctAnswer = questions[currentQuestionIndex].correct;
    const buttons = answerButtons.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.style.background = "#198754";
        }
    });

    if (answer === correctAnswer) {
        score++;
    } else {
        selectedButton.style.background = "#dc3545";
    }

    nextBtn.classList.remove("hide");
}
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");

    scoreElement.textContent =
        "Your Score: " + score + " / " + questions.length;
}

function showResult() {
    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");

    scoreElement.innerHTML =
        "Your Score: " + score + " / " + questions.length;

    let message = "";

    if (score === 10) {
        message = "Excellent Work! 🏆";
    } else if (score >= 7) {
        message = "Great Job! 🎉";
    } else if (score >= 5) {
        message = "Good Job! Keep Going! 👏";
    } else {
        message = "Keep Practicing! You Can Do It! 💜";
    }

    scoreElement.innerHTML +=
        "<br><br><strong>" + message + "</strong>";
}