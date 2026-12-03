
 // ============================================================
 // Mathematics for Junior — MCQ BANK PART 04
 // Topic: Mathematics| 15 Questions
 // Learning Mode + Exam Mode | 15 Seconds per Question
 // Sound Engine + Facebook Return + Result Screen
 // ============================================================

const FACEBOOK_POST_URL = "https://www.facebook.com/photo/?fbid=122128349379435742&set=a.122102731923435742";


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
    id: "Math056",
    question: "১২৫ × ৪ = কত?",
    options: ["৪০০", "৪৫০", "৫০০", "৫২৫"],
    answer: 2,
    explanation: "১২৫ × ৪ = ৫০০। অর্থাৎ ১২৫-কে ৪ দিয়ে গুণ করলে ৫০০ হয়।",
    example: "১২৫টি আমের ৪টি সমান ঝুড়িতে মোট আমের সংখ্যা হবে ১২৫ × ৪ = ৫০০টি।"
  },
  {
    id: "Math057",
    question: "৪৫০ ÷ ৯ = কত?",
    options: ["৫০", "৪৫", "৫৫", "৬০"],
    answer: 0,
    explanation: "৪৫০ ÷ ৯ = ৫০। কারণ ৯ × ৫০ = ৪৫০।",
    example: "৪৫০টি চকোলেট ৯ জনের মধ্যে সমানভাবে ভাগ করলে প্রত্যেকে ৫০টি করে পাবে।"
  },
  {
    id: "Math058",
    question: "২৪ × ১৫ = কত?",
    options: ["৩২০", "৩৪০", "৩৫০", "৩৬০"],
    answer: 3,
    explanation: "২৪ × ১৫ = ২৪ × (১০ + ৫) = ২৪০ + ১২০ = ৩৬০।",
    example: "২৪টি বাক্সে প্রতিটিতে ১৫টি করে বল থাকলে মোট বল হবে ৩৬০টি।"
  },
  {
    id: "Math059",
    question: "৩৬০ ÷ ১২ = কত?",
    options: ["২৫", "৩০", "৩৫", "৪০"],
    answer: 1,
    explanation: "৩৬০ ÷ ১২ = ৩০। কারণ ১২ × ৩০ = ৩৬০।",
    example: "৩৬০টি কলম ১২ জন শিক্ষার্থীর মধ্যে সমানভাবে ভাগ করলে প্রত্যেকে ৩০টি করে পাবে।"
  },
  {
    id: "Math060",
    question: "১৮ × ২৫ = কত?",
    options: ["৪০০", "৪২৫", "৪৫০", "৪৭৫"],
    answer: 2,
    explanation: "১৮ × ২৫ = ১৮ × (১০০ ÷ ৪) = ১৮০০ ÷ ৪ = ৪৫০।",
    example: "১৮টি প্যাকেটে প্রতিটিতে ২৫টি করে বিস্কুট থাকলে মোট বিস্কুট হবে ৪৫০টি।"
  },
  {
    id: "Math061",
    question: "৬২৫ ÷ ২৫ = কত?",
    options: ["২৫", "২০", "৩০", "৩৫"],
    answer: 0,
    explanation: "৬২৫ ÷ ২৫ = ২৫। কারণ ২৫ × ২৫ = ৬২৫।",
    example: "৬২৫টি ফুল ২৫টি তোড়ায় সমানভাবে সাজালে প্রতি তোড়ায় ২৫টি ফুল থাকবে।"
  },
  {
    id: "Math062",
    question: "একটি বাক্সে ১২টি পেন্সিল আছে। এমন ৮টি বাক্সে মোট কয়টি পেন্সিল থাকবে?",
    options: ["৮৪টি", "৯০টি", "৯২টি", "৯৬টি"],
    answer: 3,
    explanation: "প্রতি বাক্সে পেন্সিল ১২টি। ৮টি বাক্সে পেন্সিল = ১২ × ৮ = ৯৬টি।",
    example: "একই সংখ্যক পেন্সিল থাকা ৮টি বাক্সে মোট ৯৬টি পেন্সিল থাকবে।"
  },
  {
    id: "Math063",
    question: "৯৬টি বই ৮টি তাকের মধ্যে সমানভাবে রাখলে প্রতি তাকে কয়টি বই থাকবে?",
    options: ["১০টি", "১২টি", "১৪টি", "১৬টি"],
    answer: 1,
    explanation: "প্রতি তাকে বইয়ের সংখ্যা = ৯৬ ÷ ৮ = ১২টি।",
    example: "৮টি তাকে সমানভাবে ৯৬টি বই সাজালে প্রতিটি তাকে ১২টি করে বই থাকবে।"
  },
  {
    id: "Math064",
    question: "একটি কলমের দাম ১৫ টাকা। ৭টি কলমের দাম কত?",
    options: ["১০৫ টাকা", "৯৫ টাকা", "১১০ টাকা", "১২০ টাকা"],
    answer: 0,
    explanation: "একটি কলমের দাম ১৫ টাকা। ৭টি কলমের দাম = ১৫ × ৭ = ১০৫ টাকা।",
    example: "১৫ টাকা দামের ৭টি কলম কিনতে মোট ১০৫ টাকা প্রয়োজন হবে।"
  },
  {
    id: "Math065",
    question: "১২০ টাকা দিয়ে ৮টি সমান দামের খাতা কিনলে প্রতিটি খাতার দাম কত?",
    options: ["১২ টাকা", "১৪ টাকা", "১৫ টাকা", "১৬ টাকা"],
    answer: 2,
    explanation: "প্রতিটি খাতার দাম = ১২০ ÷ ৮ = ১৫ টাকা।",
    example: "১২০ টাকায় ৮টি খাতা কিনলে প্রতিটি খাতার জন্য ১৫ টাকা দিতে হবে।"
  },
  {
    id: "Math066",
    question: "একটি গাড়ি ১ ঘণ্টায় ৫০ কিলোমিটার যায়। ৩ ঘণ্টায় কত কিলোমিটার যাবে?",
    options: ["১০০ কিলোমিটার", "১২০ কিলোমিটার", "১৪০ কিলোমিটার", "১৫০ কিলোমিটার"],
    answer: 3,
    explanation: "১ ঘণ্টায় যায় ৫০ কিলোমিটার। ৩ ঘণ্টায় যাবে = ৫০ × ৩ = ১৫০ কিলোমিটার।",
    example: "একই গতিতে চললে ৩ ঘণ্টায় গাড়িটি মোট ১৫০ কিলোমিটার পথ অতিক্রম করবে।"
  },
  {
    id: "Math067",
    question: "একটি দোকানে প্রতিদিন ২৫টি পণ্য বিক্রি হয়। ৪ দিনে মোট কতটি পণ্য বিক্রি হবে?",
    options: ["৭৫টি", "১০০টি", "১২৫টি", "১৫০টি"],
    answer: 1,
    explanation: "প্রতিদিন বিক্রি হয় ২৫টি পণ্য। ৪ দিনে বিক্রি হবে = ২৫ × ৪ = ১০০টি।",
    example: "প্রতিদিন ২৫টি করে পণ্য বিক্রি হলে ৪ দিনে মোট ১০০টি পণ্য বিক্রি হবে।"
  },
  {
    id: "Math068",
    question: "৫টি সংখ্যার যোগফল ১০০ হলে তাদের গড় কত?",
    options: ["১৫", "১৮", "২০", "২৫"],
    answer: 2,
    explanation: "গড় = সংখ্যাগুলোর যোগফল ÷ মোট সংখ্যা = ১০০ ÷ ৫ = ২০।",
    example: "১০, ১৫, ২০, ২৫ ও ৩০-এর গড় = ১০০ ÷ ৫ = ২০।"
  },
  {
    id: "Math069",
    question: "৪৮-এর অর্ধেক কত?",
    options: ["২৪", "২০", "২৬", "২৮"],
    answer: 0,
    explanation: "অর্ধেক মানে ২ দিয়ে ভাগ করা। ৪৮ ÷ ২ = ২৪।",
    example: "৪৮টি আম ২ জনের মধ্যে সমানভাবে ভাগ করলে প্রত্যেকে ২৪টি করে পাবে।"
  },
  {
    id: "Math070",
    question: "৮০-এর এক-চতুর্থাংশ কত?",
    options: ["১০", "১৫", "২৫", "২০"],
    answer: 3,
    explanation: "এক-চতুর্থাংশ মানে ৪ দিয়ে ভাগ করা। ৮০ ÷ ৪ = ২০।",
    example: "৮০টি ফুলের এক-চতুর্থাংশ হলো ২০টি ফুল।"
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
