"use strict";
const easyQuestions = [
    {
        question: "What is TypeScript?",
        answers: [
            "A CSS framework",
            "A superset of JavaScript",
            "A database",
            "A browser",
        ],
        correctAnswer: 1,
    },
    {
        question: "Which type represents text?",
        answers: ["number", "boolean", "string", "void"],
        correctAnswer: 2,
    },
    {
        question: "Which keyword prevents reassignment?",
        answers: ["let", "var", "const", "static"],
        correctAnswer: 2,
    },
    {
        question: "Which type represents true or false?",
        answers: ["string", "boolean", "number", "any"],
        correctAnswer: 1,
    },
    {
        question: "How do you define an array of numbers?",
        answers: ["number[]", "numbers()", "array<number>", "Number[]()"],
        correctAnswer: 0,
    },
];
const mediumQuestions = [
    {
        question: "What does 'any' type do?",
        answers: [
            "Restricts type strictly",
            "Disables type checking",
            "Makes variable readonly",
            "Creates a union type",
        ],
        correctAnswer: 1,
    },
    {
        question: "What is a union type?",
        answers: [
            "A type that can be multiple possible types",
            "A merged class",
            "A readonly object",
            "An interface extension",
        ],
        correctAnswer: 0,
    },
    {
        question: "What does 'readonly' do?",
        answers: [
            "Makes property optional",
            "Prevents modification",
            "Makes it global",
            "Deletes the property",
        ],
        correctAnswer: 1,
    },
    {
        question: "Which keyword is used for inheritance?",
        answers: ["implements", "extends", "super", "override"],
        correctAnswer: 1,
    },
    {
        question: "What is a tuple?",
        answers: [
            "An object",
            "A function",
            "An array with fixed types and length",
            "A loop",
        ],
        correctAnswer: 2,
    },
];
const hardQuestions = [
    {
        question: "What does the 'never' type represent?",
        answers: [
            "A nullable value",
            "A function that never returns",
            "An optional type",
            "A deprecated feature",
        ],
        correctAnswer: 1,
    },
    {
        question: "What is a generic?",
        answers: [
            "A reusable type parameter",
            "A built-in function",
            "A global variable",
            "A decorator",
        ],
        correctAnswer: 0,
    },
    {
        question: "What does 'keyof' return?",
        answers: [
            "Object values",
            "Object keys as a type",
            "Array indexes",
            "Boolean result",
        ],
        correctAnswer: 1,
    },
    {
        question: "What does 'Partial<T>' do?",
        answers: [
            "Makes all properties optional",
            "Deletes properties",
            "Makes properties readonly",
            "Freezes object",
        ],
        correctAnswer: 0,
    },
    {
        question: "What does 'infer' do in conditional types?",
        answers: [
            "Imports a type",
            "Automatically extracts a type inside conditional types",
            "Extends an interface",
            "Declares a variable",
        ],
        correctAnswer: 1,
    },
];
const questions = {
    easy: easyQuestions,
    medium: mediumQuestions,
    hard: hardQuestions,
};
function shuffleQuestions(questions) {
    // Deep copy to avoid mutating original
    const cloned = questions.map((q) => ({
        question: q.question,
        answers: [...q.answers],
        correctAnswer: q.correctAnswer,
    }));
    // Shuffle questions
    for (let i = cloned.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cloned[i], cloned[j]] = [cloned[j], cloned[i]];
    }
    // Shuffle answers inside each question
    cloned.forEach((q) => {
        const correctValue = q.answers[q.correctAnswer];
        // Shuffle answers
        for (let i = q.answers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [q.answers[i], q.answers[j]] = [q.answers[j], q.answers[i]];
        }
        // Update correctAnswer index
        q.correctAnswer = q.answers.indexOf(correctValue);
    });
    return cloned;
}
class QuestionsManager {
    constructor(questions) {
        this.Questions = [...questions];
        this.currentQuestion = 0;
        this.currentScore = 0;
        this.onQuestionFinished = () => { };
    }
    getCurrentQuestion() {
        return this.Questions[this.currentQuestion];
    }
    checkAnswer(index) {
        const currentQuestion = this.getCurrentQuestion();
        const correct = currentQuestion.correctAnswer === index;
        if (correct)
            this.currentScore++;
        return {
            correct,
            correctIndex: currentQuestion.correctAnswer,
        };
    }
    reset() {
        this.currentQuestion = 0;
        this.currentScore = 0;
        QuestionsManager.stopEvent = false;
    }
    getQuestionsCount() {
        return this.Questions.length;
    }
    nextQuestion() {
        if (this.currentQuestion == this.Questions.length - 1) {
            this.onQuestionFinished();
            return null;
        }
        this.currentQuestion++;
        return this.getCurrentQuestion();
    }
    getCurrentIndex() {
        return this.currentQuestion;
    }
    getScore() {
        return this.currentScore;
    }
    setQuestions(questions) {
        this.currentQuestion = 0;
        this.Questions = [...questions];
    }
}
QuestionsManager.stopEvent = false;
class Timer {
    constructor(timeLimit, timeOut) {
        this.freezeTimer = false;
        this.timestamp = timeLimit;
        this.timeLimit = timeLimit;
        this.timerContainer = document.querySelector("#timer");
        this.updateTimerContainer();
        this.timer = setInterval(() => {
            this.decrement();
            this.updateTimerContainer();
        }, 1000);
        this.onTimeOut = timeOut;
    }
    updateTimerContainer() {
        if (this.timerContainer)
            this.timerContainer.textContent = `${Math.floor(this.timestamp / 60)
                .toString()
                .padStart(2, "0")}:${(this.timestamp % 60).toString().padStart(2, "0")}`;
    }
    decrement() {
        if (this.freezeTimer)
            return;
        this.timestamp--;
        console.log(this.timestamp);
        if (this.timestamp < 0)
            this.onTimeOut();
    }
    reset() {
        this.timestamp = this.timeLimit;
        this.freezeTimer = false;
        this.updateTimerContainer();
    }
    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
            console.log("Timer stopped");
        }
    }
    restartTimer() {
        this.stopTimer();
        this.timer = setInterval(() => {
            this.decrement();
            this.updateTimerContainer();
        }, 1000);
    }
}
class BoardManager {
    constructor() {
        this.questionCounter = 0;
        this.QuestionContainer = document.querySelector(".question h1");
        const answers = document.querySelectorAll(".answerCard");
        this.answers = [];
        this.counter = document.querySelector(".question span");
        this.resultBlocker = document.querySelector("#resultBlocker");
        this.onAnswerCardClicked = (item) => { };
        answers.forEach((element) => {
            this.answers.push(element);
        });
        this.bindHandlers();
    }
    bindHandlers() {
        this.answers.forEach((answerCard, index) => {
            answerCard.onclick = () => this.onAnswerCardClicked(index);
        });
    }
    updateQuestion(question) {
        if (!question)
            return;
        if (this.QuestionContainer)
            this.QuestionContainer.textContent = question;
    }
    updateAnswersCards(answers) {
        this.answers.forEach((element, index) => {
            element.textContent = answers[index];
        });
    }
    updatecount(count, totalCount) {
        if (this.counter)
            this.counter.textContent = `${count} out of ${totalCount}`;
    }
    handleCorrectAnswer(index) {
        const answerCard = this.answers[index];
        answerCard.classList.add("correct");
    }
    handleWrongAnswer(index) {
        const answerCard = this.answers[index];
        answerCard.classList.add("wrong");
    }
    resetAnswers() {
        this.answers.forEach((element) => {
            element.classList.remove("correct");
            element.classList.remove("wrong");
        });
    }
    showResultBoard() {
        if (this.resultBlocker)
            this.resultBlocker.style.display = "flex";
    }
    hideResultBoard() {
        if (this.resultBlocker)
            this.resultBlocker.style.display = "none";
    }
}
class ResultManger {
    constructor(name, score, totalQuestion, difficulty, onReplay) {
        this.resetButton = document.querySelector(".replayButton");
        if (this.resetButton)
            this.resetButton.onclick = () => onReplay();
        document.querySelector(".result span").textContent =
            `${score}/${totalQuestion}`;
        this.renderTable(name, score, totalQuestion, difficulty);
    }
    renderTable(name, score, totalQuestions, difficulty) {
        let leaderBoard;
        switch (difficulty) {
            case "medium":
                leaderBoard =
                    JSON.parse(localStorage.getItem("mediumLeaderboard") ?? "[]") ?? [];
                break;
            case "hard":
                leaderBoard =
                    JSON.parse(localStorage.getItem("hardLeaderboard") ?? "[]") ?? [];
                break;
            default:
                leaderBoard =
                    JSON.parse(localStorage.getItem("easyLeaderboard") ?? "[]") ?? [];
        }
        let index = -1;
        let result = [];
        for (let i = 0; i < leaderBoard?.length; i++) {
            if (leaderBoard[i].score < score && index === -1) {
                result.push({ name, score });
                index = i;
            }
            result.push(leaderBoard[i]);
        }
        if (result.length === 0 || index === -1)
            result.push({ name, score });
        result = result.slice(0, 10);
        switch (difficulty) {
            case "medium":
                localStorage.setItem("mediumLeaderboard", JSON.stringify(result));
                break;
            case "hard":
                localStorage.setItem("hardLeaderboard", JSON.stringify(result));
                break;
            default:
                localStorage.setItem("easyLeaderboard", JSON.stringify(result));
        }
        const tableBody = document.querySelector(".leaderBoard_Table tbody");
        tableBody.innerHTML = "";
        console.log(result);
        result.forEach((element, index) => {
            tableBody.innerHTML += `<tr>
                  <td>${index + 1}</td>
                  <td>${element.name}</td>
                  <td>${element.score}/${totalQuestions}</td>
                </tr>`;
        });
    }
}
class StartScreen {
    constructor() {
        this.blocker = document.querySelector("#StartBlocker");
        this.startButton = document.querySelector(".StartButton");
        this.input = document.querySelector("#username");
        this.difficulty = document.querySelector("#difficulty");
        this.userName = "";
        this.onStart = () => { };
        this.initialInput();
        if (this.startButton)
            this.startButton.onclick = () => this.onStart();
    }
    initialInput() {
        if (!this.input)
            return;
        // Set initial value
        this.input.value = this.userName;
        // Add new listener
        const handleInputChange = (e) => {
            if (e?.target) {
                this.userName = e.target.value;
            }
        };
        this.input.onchange = (e) => handleInputChange(e);
        this.input.onblur = (e) => handleInputChange(e);
        this.input.oninput = (e) => handleInputChange(e);
    }
    hide() {
        if (this.blocker)
            this.blocker.style.display = "none";
    }
    show() {
        if (this.blocker)
            this.blocker.style.display = "flex";
    }
    getUserName() {
        return this.userName;
    }
    getdifficulty() {
        if (this.difficulty)
            return this.difficulty.value;
        return "easy";
    }
    clearInput() {
        if (this.input)
            this.input.value = "";
    }
}
let boardManager = new BoardManager();
let questionManager = new QuestionsManager(shuffleQuestions(questions.easy));
const start = new StartScreen();
const timer = new Timer(10, () => {
    console.log("worked");
    if (!questionManager || !questionManager.getCurrentQuestion())
        return;
    const next = questionManager.nextQuestion();
    if (!next)
        return;
    boardManager.updateQuestion(next.question);
    boardManager.updateAnswersCards(questionManager.getCurrentQuestion().answers);
    boardManager.updatecount(questionManager.getCurrentIndex() + 1, questionManager.getQuestionsCount());
    boardManager.resetAnswers();
    timer.reset();
});
timer.stopTimer();
boardManager.onAnswerCardClicked = (choice) => {
    if (QuestionsManager.stopEvent)
        return;
    QuestionsManager.stopEvent = true;
    timer.freezeTimer = true;
    const { correct, correctIndex } = questionManager.checkAnswer(choice);
    if (correct)
        boardManager.handleCorrectAnswer(choice);
    else {
        boardManager.handleWrongAnswer(choice);
        boardManager.handleCorrectAnswer(correctIndex);
    }
    setTimeout(() => {
        const next = questionManager.nextQuestion();
        if (!next) {
            QuestionsManager.stopEvent = false;
            return;
        }
        timer.reset();
        boardManager.updateQuestion(next.question);
        boardManager.updateAnswersCards(next.answers);
        boardManager.updatecount(questionManager.getCurrentIndex() + 1, questionManager.getQuestionsCount());
        boardManager.resetAnswers();
        QuestionsManager.stopEvent = false;
    }, 2000);
    console.log("Answered");
};
questionManager.onQuestionFinished = () => {
    timer.stopTimer();
    boardManager.showResultBoard();
    new ResultManger(start.getUserName(), questionManager.getScore(), questionManager.getQuestionsCount(), start.getdifficulty(), () => {
        questionManager.reset();
        boardManager.resetAnswers();
        timer.reset();
        boardManager.updateQuestion(questionManager.getCurrentQuestion().question);
        boardManager.updateAnswersCards(questionManager.getCurrentQuestion().answers);
        boardManager.updatecount(1, questionManager.getQuestionsCount());
        boardManager.hideResultBoard();
        start.show();
    });
};
start.onStart = () => {
    console.log(start.getdifficulty());
    switch (start.getdifficulty().toLocaleLowerCase()) {
        case "easy":
            questionManager.setQuestions(shuffleQuestions(easyQuestions));
            break;
        case "medium":
            questionManager.setQuestions(shuffleQuestions(mediumQuestions));
            break;
        case "hard":
            questionManager.setQuestions(shuffleQuestions(hardQuestions));
            break;
    }
    console.log(start.getdifficulty());
    if (start.getUserName().trim().length == 0)
        return;
    start.clearInput();
    boardManager.updateQuestion(questionManager.getCurrentQuestion().question);
    boardManager.updateAnswersCards(questionManager.getCurrentQuestion().answers);
    boardManager.updatecount(1, questionManager.getQuestionsCount());
    timer.restartTimer();
    start.hide();
};
