
 // ============================================================
 // Mathematics for Junior — MCQ BANK PART 05
 // Topic: Mathematics| 15 Questions
 // Learning Mode + Exam Mode | 15 Seconds per Question
 // Sound Engine + Facebook Return + Result Screen
 // ============================================================

const FACEBOOK_POST_URL = "https://www.facebook.com/photo/?fbid=122129611101435742&set=a.122102731923435742";


// ============================================================
// SOUND ENGINE
// ============================================================

const sounds = {
    start: new Audio("Sounds/Start.wav"),
    correct: new Audio("Sounds/Correct.wav"),
    wrong: new Audio("Sounds/Wrong.wav"),
    tryAgain: new Audio("Sounds/TryAgain.wav"),
    success: new Audio("Sounds/Success.wav"),
    victory: new Audio("Sounds/Victory.wav"),
    complete: new Audio("Sounds/Complete.wav")
};

function playSound(soundName) {
    const sound = sounds[soundName];
    if (!sound) return;

    sound.currentTime = 0;

    sound.play().catch(error => {
        console.log("Sound could not play:", error);
    });
}


// ============================================================
// QUIZ DATA
// explanation এবং example আলাদা রাখা হয়েছে
// answer index: 0=A, 1=B, 2=C, 3=D
// ============================================================



const quizData = [
  {
    id: "Math071",
    question: "১/২ + ১/২ = কত?",
    options: ["১/২", "১/৪", "১", "২"],
    answer: 2,
    explanation: "সমান হরবিশিষ্ট ভগ্নাংশ যোগ করতে লব দুটি যোগ করতে হয়। তাই ১/২ + ১/২ = ২/২ = ১।",
    example: "যেমন: ১/৪ + ৩/৪ = ৪/৪ = ১।"
  },
  {
    id: "Math072",
    question: "১/৪ + ১/৪ = কত?",
    options: ["১/২", "১/৪", "৩/৪", "১"],
    answer: 0,
    explanation: "হর একই থাকলে লব যোগ করতে হয়। তাই ১/৪ + ১/৪ = ২/৪ = ১/২।",
    example: "যেমন: ২/৬ + ১/৬ = ৩/৬ = ১/২।"
  },
  {
    id: "Math073",
    question: "৩/৪ − ১/৪ = কত?",
    options: ["১/৪", "৩/৪", "১", "১/২"],
    answer: 3,
    explanation: "হর একই থাকলে লব বিয়োগ করতে হয়। তাই ৩/৪ − ১/৪ = ২/৪ = ১/২।",
    example: "যেমন: ৫/৮ − ১/৮ = ৪/৮ = ১/২।"
  },
  {
    id: "Math074",
    question: "১/৩ + ১/৩ = কত?",
    options: ["১/৩", "২/৩", "১", "৩/৩"],
    answer: 1,
    explanation: "সমান হরবিশিষ্ট ভগ্নাংশ যোগ করলে লব দুটি যোগ হয়। তাই ১/৩ + ১/৩ = ২/৩।",
    example: "যেমন: ২/৫ + ১/৫ = ৩/৫।"
  },
  {
    id: "Math075",
    question: "৫/৬ − ২/৬ = কত?",
    options: ["২/৬", "১/৬", "১/২", "৩/৬"],
    answer: 2,
    explanation: "৫/৬ − ২/৬ = ৩/৬। সরল করলে ৩/৬ = ১/২।",
    example: "যেমন: ৪/৮ − ২/৮ = ২/৮ = ১/৪।"
  },
  {
    id: "Math076",
    question: "২/৫ + ১/৫ = কত?",
    options: ["২/৫", "১/৫", "৪/৫", "৩/৫"],
    answer: 3,
    explanation: "হর একই থাকায় লব যোগ করতে হবে। তাই ২/৫ + ১/৫ = ৩/৫।",
    example: "যেমন: ১/৭ + ৩/৭ = ৪/৭।"
  },
  {
    id: "Math077",
    question: "৭/৮ − ৩/৮ = কত?",
    options: ["১/২", "৩/৮", "৫/৮", "৪/৮"],
    answer: 0,
    explanation: "৭/৮ − ৩/৮ = ৪/৮। সরল করলে ৪/৮ = ১/২।",
    example: "যেমন: ৬/১০ − ২/১০ = ৪/১০ = ২/৫।"
  },
  {
    id: "Math078",
    question: "২/৩-এর সমতুল্য একটি ভগ্নাংশ লেখো, যার হর ৯।",
    options: ["৩/৯", "৬/৯", "৪/৯", "৮/৯"],
    answer: 1,
    explanation: "৩-কে ৯ করতে ৩ দিয়ে গুণ করতে হয়। তাই লব ও হর উভয়কে ৩ দিয়ে গুণ করলে ২/৩ = ৬/৯।",
    example: "যেমন: ১/২ = ৩/৬। কারণ লব ও হর উভয়কে ৩ দিয়ে গুণ করা হয়েছে।"
  },
  {
    id: "Math079",
    question: "৩/৪-এর সমতুল্য একটি ভগ্নাংশ লেখো, যার হর ১২।",
    options: ["৬/১২", "৮/১২", "১২/১২", "৯/১২"],
    answer: 3,
    explanation: "৪-কে ১২ করতে ৩ দিয়ে গুণ করতে হয়। তাই লব ও হর উভয়কে ৩ দিয়ে গুণ করলে ৩/৪ = ৯/১২।",
    example: "যেমন: ২/৫ = ৬/১৫।"
  },
  {
    id: "Math080",
    question: "১২/১৬ ভগ্নাংশটিকে সরল করো।",
    options: ["২/৪", "৪/৮", "৩/৪", "১/২"],
    answer: 2,
    explanation: "১২ ও ১৬-এর গরিষ্ঠ সাধারণ গুণনীয়ক ৪। উভয়কে ৪ দিয়ে ভাগ করলে ১২/১৬ = ৩/৪।",
    example: "যেমন: ৮/১২ = ২/৩।"
  },
  {
    id: "Math081",
    question: "১৫/২০ ভগ্নাংশটিকে সরল করো।",
    options: ["৩/৪", "২/৫", "৪/৫", "১/৪"],
    answer: 0,
    explanation: "১৫ ও ২০-এর গরিষ্ঠ সাধারণ গুণনীয়ক ৫। উভয়কে ৫ দিয়ে ভাগ করলে ১৫/২০ = ৩/৪।",
    example: "যেমন: ১০/১৫ = ২/৩।"
  },
  {
    id: "Math082",
    question: "২/৩ ও ৩/৪-এর মধ্যে কোনটি বড়?",
    options: ["২/৩", "দুটিই সমান", "কোনোটিই নয়", "৩/৪"],
    answer: 3,
    explanation: "২/৩ = ৮/১২ এবং ৩/৪ = ৯/১২। যেহেতু ৯/১২ বড়, তাই ৩/৪ বড়।",
    example: "যেমন: ১/২ = ৪/৮ এবং ৫/৮ = ৫/৮। তাই ৫/৮ বড়।"
  },
  {
    id: "Math083",
    question: "৫/৮ ও ১/২-এর মধ্যে কোনটি বড়?",
    options: ["১/২", "৫/৮", "দুটিই সমান", "কোনোটিই নয়"],
    answer: 1,
    explanation: "১/২ = ৪/৮। এখন ৫/৮ ও ৪/৮ তুলনা করলে দেখা যায়, ৫/৮ বড়।",
    example: "যেমন: ৩/৪ = ৬/৮। তাই ৩/৪, ৫/৮-এর চেয়ে বড়।"
  },
  {
    id: "Math084",
    question: "১ ১/২-কে অপ্রকৃত ভগ্নাংশে প্রকাশ করো।",
    options: ["২/২", "৪/২", "৩/২", "৫/২"],
    answer: 2,
    explanation: "মিশ্র ভগ্নাংশকে অপ্রকৃত ভগ্নাংশে রূপান্তর করতে পূর্ণ সংখ্যাকে হর দিয়ে গুণ করে লব যোগ করতে হয়। তাই (১ × ২ + ১)/২ = ৩/২।",
    example: "যেমন: ২ ১/৩ = (২ × ৩ + ১)/৩ = ৭/৩।"
  },
  {
    id: "Math085",
    question: "৭/৩-কে মিশ্র ভগ্নাংশে প্রকাশ করো।",
    options: ["২ ১/৩", "১ ২/৩", "৩ ১/৩", "২ ২/৩"],
    answer: 0,
    explanation: "৭-কে ৩ দিয়ে ভাগ করলে ভাগফল ২ এবং ভাগশেষ ১ হয়। তাই ৭/৩ = ২ ১/৩।",
    example: "যেমন: ৮/৩ = ২ ২/৩।"
  }
];



// ============================================================
// GLOBAL VARIABLES
// ============================================================

let currentQuestion = 0;
let score = 0;
let selectedMode = "";
let timer;
let timeLeft = 15;
let answered = false;


// ============================================================
// DOM ELEMENTS
// ============================================================

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionNumber = document.getElementById("question-number");
const totalQuestions = document.getElementById("total-questions");

const timerElement = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");

const feedbackElement = document.getElementById("feedback");
const correctMessage = document.getElementById("correct-message");
const wrongMessage = document.getElementById("wrong-message");
const exampleText = document.getElementById("example-text");

const scoreElement = document.getElementById("score");
const percentageElement = document.getElementById("percentage");
const resultMessage = document.getElementById("result-message");

const statusElement = document.getElementById("status");
const socialMessage = document.querySelector(".social-message");


// ============================================================
// INITIAL SETUP
// ============================================================

if (totalQuestions) {
    totalQuestions.textContent = quizData.length;
}

if (quizScreen) quizScreen.style.display = "none";
if (resultScreen) resultScreen.style.display = "none";
if (feedbackElement) feedbackElement.style.display = "none";


// ============================================================
// SHOW FEEDBACK — explanation এবং example আলাদাভাবে
// ============================================================

function showFeedbackContent(q) {
    if (!exampleText) return;

    // পুরোনো কনটেন্ট মুছে ফেলুন
    exampleText.replaceChildren();

    const explanationLabel = document.createElement("strong");
    explanationLabel.textContent = "ব্যাখ্যা: ";

    const explanationText = document.createTextNode(
        q.explanation || "কোনো ব্যাখ্যা দেওয়া হয়নি।"
    );

    const exampleLabel = document.createElement("strong");
    exampleLabel.textContent = "উদাহরণ: ";

    const exampleValue = document.createTextNode(
        q.example || "কোনো উদাহরণ দেওয়া হয়নি।"
    );

    exampleText.appendChild(explanationLabel);
    exampleText.appendChild(explanationText);
    exampleText.appendChild(document.createElement("br"));
    exampleText.appendChild(document.createElement("br"));
    exampleText.appendChild(exampleLabel);
    exampleText.appendChild(exampleValue);
}


// ============================================================
// START QUIZ
// ============================================================

function startQuiz(mode) {
    selectedMode = mode;
    currentQuestion = 0;
    score = 0;
    answered = false;

    clearInterval(timer);

    if (startScreen) startScreen.style.display = "none";
    if (resultScreen) resultScreen.style.display = "none";
    if (quizScreen) quizScreen.style.display = "block";
    if (statusElement) statusElement.textContent = "";

    playSound("start");
    showQuestion();
}


// ============================================================
// SHOW QUESTION
// ============================================================

function showQuestion() {
    clearInterval(timer);
    answered = false;

    const q = quizData[currentQuestion];

    if (!q) {
        showResult();
        return;
    }

    if (questionNumber) {
        questionNumber.textContent = currentQuestion + 1;
    }

    if (totalQuestions) {
        totalQuestions.textContent = quizData.length;
    }

    if (progressBar) {
        progressBar.style.width =
            ((currentQuestion + 1) / quizData.length) * 100 + "%";
    }

    if (questionElement) {
        questionElement.textContent = q.question;
    }

    if (optionsElement) {
        optionsElement.innerHTML = "";
    }

    if (feedbackElement) feedbackElement.style.display = "none";
    if (correctMessage) correctMessage.textContent = "";
    if (wrongMessage) wrongMessage.textContent = "";

    if (exampleText) {
        exampleText.replaceChildren();
    }

    const oldButton = document.getElementById("next-question-btn");
    if (oldButton) oldButton.remove();

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "answer-option";
        button.type = "button";

        const letter = document.createElement("span");
        letter.className = "option-letter";
        letter.textContent = String.fromCharCode(65 + index);

        const optionText = document.createElement("span");
        optionText.className = "option-text";
        optionText.textContent = option;

        button.appendChild(letter);
        button.appendChild(optionText);

        button.addEventListener("click", function () {
            selectAnswer(index, button);
        });

        if (optionsElement) {
            optionsElement.appendChild(button);
        }
    });

    if (selectedMode === "exam") {
        timeLeft = 15;
        updateTimer();

        timer = setInterval(() => {
            timeLeft--;
            updateTimer();

            if (timeLeft <= 0) {
                clearInterval(timer);
                timeUp();
            }
        }, 1000);
    } else if (timerElement) {
        timerElement.textContent = "∞";
        timerElement.classList.remove("timer-danger");
    }
}


// ============================================================
// TIMER DISPLAY
// ============================================================

function updateTimer() {
    if (!timerElement) return;

    timerElement.textContent = timeLeft;

    if (timeLeft <= 5) {
        timerElement.classList.add("timer-danger");
    } else {
        timerElement.classList.remove("timer-danger");
    }
}


// ============================================================
// SELECT ANSWER
// ============================================================

function selectAnswer(selectedIndex, clickedButton) {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    const q = quizData[currentQuestion];

    const buttons = optionsElement
        ? optionsElement.querySelectorAll(".answer-option")
        : [];

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === q.answer) {
        score++;

        if (clickedButton) {
            clickedButton.classList.add("correct");
        }

        playSound("correct");

        if (correctMessage) {
            correctMessage.textContent = "✓ সঠিক উত্তর!";
        }

        if (wrongMessage) {
            wrongMessage.textContent = "";
        }
    } else {
        if (clickedButton) {
            clickedButton.classList.add("wrong");
        }

        if (buttons[q.answer]) {
            buttons[q.answer].classList.add("correct");
        }

        playSound("wrong");

        if (wrongMessage) {
            wrongMessage.textContent = "✗ ভুল উত্তর!";
        }

        if (correctMessage) {
            correctMessage.textContent =
                "সঠিক উত্তর: " + q.options[q.answer];
        }
    }

    // Learning Mode-এ সঠিক উত্তরেও ব্যাখ্যা দেখাবে।
    // Exam Mode-এ উত্তর দেওয়ার পর ব্যাখ্যা দেখাবে।
    if (
        selectedMode === "learning" ||
        selectedMode === "exam"
    ) {
        if (feedbackElement) {
            feedbackElement.style.display = "block";
        }

        showFeedbackContent(q);
    }

    showNextButton();
}


// ============================================================
// TIME UP
// ============================================================

function timeUp() {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    const q = quizData[currentQuestion];

    const buttons = optionsElement
        ? optionsElement.querySelectorAll(".answer-option")
        : [];

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (buttons[q.answer]) {
        buttons[q.answer].classList.add("correct");
    }

    playSound("tryAgain");

    if (wrongMessage) {
        wrongMessage.textContent = "⏰ সময় শেষ!";
    }

    if (correctMessage) {
        correctMessage.textContent =
            "সঠিক উত্তর: " + q.options[q.answer];
    }

    if (feedbackElement) {
        feedbackElement.style.display = "block";
    }

    showFeedbackContent(q);
    showNextButton();
}


// ============================================================
// NEXT QUESTION BUTTON
// ============================================================

function showNextButton() {
    const oldButton = document.getElementById("next-question-btn");

    if (oldButton) oldButton.remove();

    const nextButton = document.createElement("button");

    nextButton.id = "next-question-btn";
    nextButton.className = "next-question-btn";
    nextButton.type = "button";

    if (currentQuestion < quizData.length - 1) {
        nextButton.textContent = "পরবর্তী প্রশ্ন →";
        nextButton.addEventListener("click", nextQuestion);
    } else {
        nextButton.textContent = "ফলাফল দেখো 🎉";
        nextButton.addEventListener("click", showResult);
    }

    if (quizScreen) {
        quizScreen.appendChild(nextButton);
    }
}


// ============================================================
// NEXT QUESTION
// ============================================================

function nextQuestion() {
    clearInterval(timer);
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        showQuestion();
    } else {
        showResult();
    }
}


// ============================================================
// SHOW RESULT
// ============================================================

function showResult() {
    clearInterval(timer);

    if (quizScreen) quizScreen.style.display = "none";
    if (resultScreen) resultScreen.style.display = "block";

    const nextButton = document.getElementById("next-question-btn");
    if (nextButton) nextButton.remove();

    const percentage = Math.round((score / quizData.length) * 100);

    if (scoreElement) {
        scoreElement.textContent = `${score} / ${quizData.length}`;
    }

    if (percentageElement) {
        percentageElement.textContent = `${percentage}%`;
    }

    if (resultMessage) {
        if (percentage >= 90) {
            resultMessage.textContent =
                "🏆 অসাধারণ! তোমার প্রস্তুতি খুবই ভালো।";
            playSound("victory");
        } else if (percentage >= 75) {
            resultMessage.textContent =
                "🌟 খুব ভালো! আরও একটু অনুশীলন করলে আরও ভালো করবে।";
            playSound("success");
        } else if (percentage >= 50) {
            resultMessage.textContent =
                "👍 ভালো চেষ্টা! নিয়মিত অনুশীলন চালিয়ে যাও।";
            playSound("complete");
        } else {
            resultMessage.textContent =
                "📚 আরও অনুশীলন করতে হবে। পরবর্তী কুইজে আরও ভালো করবে।";
            playSound("tryAgain");
        }
    }

    if (socialMessage) {
        socialMessage.style.display = "block";
    }
}


// ============================================================
// RETURN TO FACEBOOK
// ============================================================

function returnToFacebook() {
    if (
        FACEBOOK_POST_URL &&
        FACEBOOK_POST_URL !== "PASTE_YOUR_FACEBOOK_POST_URL_HERE"
    ) {
        window.location.href = FACEBOOK_POST_URL;
    } else {
        alert(
            "Facebook post link এখনো যোগ করা হয়নি।\n\n" +
            "script.js-এর FACEBOOK_POST_URL-এ " +
            "আপনার Facebook post link বসান।"
        );
    }
}


// ============================================================
// PLAY AGAIN
// ============================================================

function reloadQuiz() {
    clearInterval(timer);

    currentQuestion = 0;
    score = 0;
    answered = false;
    selectedMode = "";

    if (resultScreen) resultScreen.style.display = "none";
    if (quizScreen) quizScreen.style.display = "none";
    if (startScreen) startScreen.style.display = "block";

    if (statusElement) statusElement.textContent = "";
    if (socialMessage) socialMessage.style.display = "none";

    const nextButton = document.getElementById("next-question-btn");
    if (nextButton) nextButton.remove();

    if (progressBar) progressBar.style.width = "0%";

    if (timerElement) {
        timerElement.textContent = "15";
        timerElement.classList.remove("timer-danger");
    }

    if (feedbackElement) feedbackElement.style.display = "none";
    if (correctMessage) correctMessage.textContent = "";
    if (wrongMessage) wrongMessage.textContent = "";
    if (exampleText) exampleText.replaceChildren();

    playSound("start");
}


// ============================================================
// ANSWER DISTRIBUTION AND DATA VALIDATION
// ============================================================

(function checkAnswerDistribution() {
    const distribution = [0, 0, 0, 0];
    const questionIds = new Set();
    let hasErrors = false;

    quizData.forEach(q => {
        if (questionIds.has(q.id)) {
            console.error("Duplicate question ID:", q.id);
            hasErrors = true;
        }
        questionIds.add(q.id);

        if (!Array.isArray(q.options) || q.options.length !== 4) {
            console.error(
                "Question must have exactly four options:",
                q.id
            );
            hasErrors = true;
            return;
        }

        if (
            !Number.isInteger(q.answer) ||
            q.answer < 0 ||
            q.answer >= q.options.length
        ) {
            console.error("Invalid answer index:", q.id);
            hasErrors = true;
        } else {
            distribution[q.answer]++;
        }

        if (!q.explanation || !q.example) {
            console.error(
                "Missing explanation or example:",
                q.id
            );
            hasErrors = true;
        }
    });

    console.log(
        "Answer Distribution:",
        `A=${distribution[0]},`,
        `B=${distribution[1]},`,
        `C=${distribution[2]},`,
        `D=${distribution[3]}`
    );

    console.log("Total Questions:", quizData.length);

    if (distribution.some(count => count < 3)) {
        console.warn(
            "Warning: One or more answer positions have fewer than 3 correct answers."
        );
    }

    if (!hasErrors) {
        console.log("Quiz data validation completed without detected errors.");
    }
})();
