
 // ============================================================
 // Mathematics for Junior — MCQ BANK PART 06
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
    id: "Math086",
    question: "০.৫ + ০.২ = কত?",
    options: ["০.৬", "০.৭", "০.৮", "০.৯"],
    answer: 1,
    explanation: "দশমিক সংখ্যার যোগ করার সময় দশমিক বিন্দু একই বরাবর রেখে যোগ করতে হয়। ০.৫ + ০.২ = ০.৭।",
    example: "০.৩ + ০.৪ = ০.৭"
  },
  {
    id: "Math087",
    question: "১.৫ − ০.৭ = কত?",
    options: ["০.৬", "০.৭", "০.৮", "০.৯"],
    answer: 2,
    explanation: "দশমিক বিন্দু একই বরাবর রেখে বিয়োগ করতে হয়। ১.৫ − ০.৭ = ০.৮।",
    example: "২.৫ − ১.২ = ১.৩"
  },
  {
    id: "Math088",
    question: "০.৪ × ৫ = কত?",
    options: ["২", "১.৫", "২.৫", "৩"],
    answer: 0,
    explanation: "০.৪ × ৫ = ২.০। তাই সঠিক উত্তর ২।",
    example: "০.২ × ৫ = ১"
  },
  {
    id: "Math089",
    question: "২.৪ ÷ ৩ = কত?",
    options: ["০.৬", "০.৭", "০.৯", "০.৮"],
    answer: 3,
    explanation: "২.৪-কে ৩ দিয়ে ভাগ করলে ০.৮ পাওয়া যায়।",
    example: "১.২ ÷ ৩ = ০.৪"
  },
  {
    id: "Math090",
    question: "৩.২৫ + ১.৫ = কত?",
    options: ["৪.২৫", "৪.৭৫", "৪.৫০", "৫.৭৫"],
    answer: 1,
    explanation: "দশমিক বিন্দু একই বরাবর রেখে যোগ করলে ৩.২৫ + ১.৫০ = ৪.৭৫ হয়।",
    example: "২.২৫ + ১.৫০ = ৩.৭৫"
  },
  {
    id: "Math091",
    question: "৫.৮ − ২.৩৫ = কত?",
    options: ["৩.২৫", "৩.৫৫", "৩.৪৫", "৩.৬৫"],
    answer: 2,
    explanation: "৫.৮০ − ২.৩৫ = ৩.৪৫। প্রয়োজনে দশমিকের পরে শূন্য যোগ করা যায়।",
    example: "৪.৫০ − ১.২৫ = ৩.২৫"
  },
  {
    id: "Math092",
    question: "১ টাকা ৫০ পয়সাকে দশমিক সংখ্যায় কীভাবে প্রকাশ করবে?",
    options: ["১.৫০ টাকা", "১.০৫ টাকা", "১.৫৫ টাকা", "১.১৫ টাকা"],
    answer: 0,
    explanation: "১০০ পয়সায় ১ টাকা। তাই ৫০ পয়সা = ০.৫০ টাকা। সুতরাং ১ টাকা ৫০ পয়সা = ১.৫০ টাকা।",
    example: "২ টাকা ২৫ পয়সা = ২.২৫ টাকা"
  },
  {
    id: "Math093",
    question: "০.৭৫-কে শতকরায় প্রকাশ করো।",
    options: ["২৫%", "৫০%", "৭০%", "৭৫%"],
    answer: 3,
    explanation: "দশমিক সংখ্যাকে শতকরায় প্রকাশ করতে ১০০ দিয়ে গুণ করে % চিহ্ন বসাতে হয়। ০.৭৫ × ১০০ = ৭৫%।",
    example: "০.৫০ = ৫০%"
  },
  {
    id: "Math094",
    question: "৪০% কে ভগ্নাংশে প্রকাশ করো।",
    options: ["১/৪", "২/৫", "৩/৫", "৪/৫"],
    answer: 1,
    explanation: "৪০% = ৪০/১০০। লব ও হরকে ২০ দিয়ে ভাগ করলে ২/৫ পাওয়া যায়।",
    example: "২০% = ২০/১০০ = ১/৫"
  },
  {
    id: "Math095",
    question: "২৫% কে দশমিক সংখ্যায় প্রকাশ করো।",
    options: ["০.২০", "০.২০৫", "০.২৫", "০.৫০"],
    answer: 2,
    explanation: "শতকরাকে দশমিক সংখ্যায় প্রকাশ করতে ১০০ দিয়ে ভাগ করতে হয়। ২৫ ÷ ১০০ = ০.২৫।",
    example: "৫০% = ০.৫০"
  },
  {
    id: "Math096",
    question: "২০০-এর ১০% কত?",
    options: ["২০", "১০", "৩০", "৪০"],
    answer: 0,
    explanation: "কোনো সংখ্যার ১০% বের করতে সংখ্যাটিকে ১০০ দিয়ে ভাগ করে ১০ দিয়ে গুণ করতে হয়। ২০০ × ১০/১০০ = ২০।",
    example: "৩০০-এর ১০% = ৩০"
  },
  {
    id: "Math097",
    question: "৮০-এর ২৫% কত?",
    options: ["১০", "১৫", "২৫", "২০"],
    answer: 3,
    explanation: "২৫% = ১/৪। তাই ৮০-এর ২৫% = ৮০ ÷ ৪ = ২০।",
    example: "১০০-এর ২৫% = ২৫"
  },
  {
    id: "Math098",
    question: "১৫০-এর ২০% কত?",
    options: ["২০", "৩০", "৪০", "৫০"],
    answer: 1,
    explanation: "১৫০ × ২০/১০০ = ৩০। তাই ১৫০-এর ২০% হলো ৩০।",
    example: "২০০-এর ২০% = ৪০"
  },
  {
    id: "Math099",
    question: "একটি পরীক্ষায় ১০০ নম্বরের মধ্যে একজন ৭৫ পেয়েছে। তার শতকরা নম্বর কত?",
    options: ["৫০%", "৬০%", "৭৫%", "৮০%"],
    answer: 2,
    explanation: "শতকরা নম্বর = (প্রাপ্ত নম্বর ÷ মোট নম্বর) × ১০০। তাই (৭৫ ÷ ১০০) × ১০০ = ৭৫%।",
    example: "৫০ নম্বরের পরীক্ষায় ৪০ পেলে শতকরা নম্বর = (৪০ ÷ ৫০) × ১০০ = ৮০%।"
  },
  {
    id: "Math100",
    question: "৫০০ টাকার ১৫% কত?",
    options: ["৭৫ টাকা", "৫০ টাকা", "১০০ টাকা", "১২৫ টাকা"],
    answer: 0,
    explanation: "৫০০ × ১৫/১০০ = ৭৫। তাই ৫০০ টাকার ১৫% হলো ৭৫ টাকা।",
    example: "৪০০ টাকার ১৫% = ৬০ টাকা"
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
