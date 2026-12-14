
 // ============================================================
 // Science for Junior — MCQ BANK PART 01
 // Topic: Mathematics| 20 Questions
 // Learning Mode + Exam Mode | 15 Seconds per Question
 // Sound Engine + Facebook Return + Result Screen
 // ============================================================

const FACEBOOK_POST_URL = "https://www.facebook.com/photo?fbid=122130090243435742&set=a.122102731923435742";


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
    id: "SCI001",
    question: "আমরা কোন গ্রহে বাস করি?",
    options: [
      "মঙ্গল",
      "পৃথিবী",
      "শুক্র",
      "বৃহস্পতি"
    ],
    answer: 1,
    explanation: "আমরা পৃথিবী গ্রহে বাস করি। পৃথিবী সূর্য থেকে তৃতীয় গ্রহ এবং এখন পর্যন্ত প্রাণের অস্তিত্বের জন্য পরিচিত একমাত্র গ্রহ।",
    example: "পৃথিবীতে মানুষ, প্রাণী ও উদ্ভিদ বসবাস করে।"
  },
  {
    id: "SCI002",
    question: "মানুষের শরীরে সাধারণত মোট কয়টি চোখ থাকে?",
    options: [
      "একটি",
      "তিনটি",
      "চারটি",
      "দুটি"
    ],
    answer: 3,
    explanation: "মানুষের শরীরে সাধারণত দুটি চোখ থাকে। চোখের সাহায্যে আমরা বিভিন্ন বস্তু দেখতে পাই।",
    example: "আমরা দুই চোখ দিয়ে বই পড়ি ও চারপাশের দৃশ্য দেখি।"
  },
  {
    id: "SCI003",
    question: "মানুষ প্রধানত কোন অঙ্গের সাহায্যে শ্বাস নেয়?",
    options: [
      "ফুসফুস",
      "হৃদপিণ্ড",
      "পাকস্থলী",
      "যকৃৎ"
    ],
    answer: 0,
    explanation: "ফুসফুস মানুষের শ্বাস-প্রশ্বাসের প্রধান অঙ্গ। এর মাধ্যমে শরীর অক্সিজেন গ্রহণ করে এবং কার্বন ডাই-অক্সাইড বের করে দেয়।",
    example: "দৌড়ানোর সময় আমাদের শ্বাস-প্রশ্বাস দ্রুত হয়।"
  },
  {
    id: "SCI004",
    question: "মানুষ কোন অঙ্গ দিয়ে দেখে?",
    options: [
      "কান",
      "নাক",
      "চোখ",
      "জিহ্বা"
    ],
    answer: 2,
    explanation: "চোখ মানুষের দৃষ্টির প্রধান অঙ্গ। চোখের সাহায্যে আমরা আলো, রং ও বিভিন্ন বস্তু দেখতে পাই।",
    example: "আমরা চোখ দিয়ে দূরের গাছপালা দেখতে পারি।"
  },
  {
    id: "SCI005",
    question: "মানুষ কোন অঙ্গ দিয়ে শুনে?",
    options: [
      "চোখ",
      "কান",
      "নাক",
      "ত্বক"
    ],
    answer: 1,
    explanation: "কান হলো শ্রবণের অঙ্গ। কানের সাহায্যে আমরা বিভিন্ন শব্দ শুনতে পাই।",
    example: "আমরা কানে শিক্ষকের কথা শুনি।"
  },
  {
    id: "SCI006",
    question: "উদ্ভিদ সালোকসংশ্লেষণের সময় সাধারণত কোন গ্যাস গ্রহণ করে?",
    options: [
      "অক্সিজেন",
      "নাইট্রোজেন",
      "হাইড্রোজেন",
      "কার্বন ডাই-অক্সাইড"
    ],
    answer: 3,
    explanation: "সালোকসংশ্লেষণের সময় উদ্ভিদ বায়ু থেকে কার্বন ডাই-অক্সাইড গ্রহণ করে এবং অক্সিজেন নির্গত করে।",
    example: "সূর্যের আলোতে সবুজ উদ্ভিদ খাদ্য তৈরি করে।"
  },
  {
    id: "SCI007",
    question: "মানুষ শ্বাস নেওয়ার সময় প্রধানত কোন গ্যাস গ্রহণ করে?",
    options: [
      "অক্সিজেন",
      "কার্বন ডাই-অক্সাইড",
      "হিলিয়াম",
      "হাইড্রোজেন"
    ],
    answer: 0,
    explanation: "মানুষ শ্বাস নেওয়ার সময় বায়ু থেকে অক্সিজেন গ্রহণ করে। অক্সিজেন শরীরের কোষে শক্তি উৎপাদনের জন্য প্রয়োজনীয়।",
    example: "বিশুদ্ধ বাতাসে শ্বাস নেওয়া শরীরের জন্য গুরুত্বপূর্ণ।"
  },
  {
    id: "SCI008",
    question: "পানির রাসায়নিক সংকেত কী?",
    options: [
      "CO₂",
      "O₂",
      "H₂O",
      "NaCl"
    ],
    answer: 2,
    explanation: "পানির রাসায়নিক সংকেত H₂O। পানির একটি অণুতে দুটি হাইড্রোজেন পরমাণু ও একটি অক্সিজেন পরমাণু থাকে।",
    example: "বিশুদ্ধ পানির রাসায়নিক সংকেত H₂O।"
  },
  {
    id: "SCI009",
    question: "সূর্য একটি গ্রহ নাকি নক্ষত্র?",
    options: [
      "গ্রহ",
      "উপগ্রহ",
      "ধূমকেতু",
      "নক্ষত্র"
    ],
    answer: 3,
    explanation: "সূর্য একটি নক্ষত্র। এটি নিজস্ব আলো ও তাপ উৎপন্ন করে এবং সৌরজগতের কেন্দ্রস্থলে রয়েছে।",
    example: "সূর্যের আলো ও তাপ পৃথিবীতে জীবনের জন্য অত্যন্ত গুরুত্বপূর্ণ।"
  },
  {
    id: "SCI010",
    question: "চাঁদ কী?",
    options: [
      "নক্ষত্র",
      "পৃথিবীর প্রাকৃতিক উপগ্রহ",
      "গ্রহ",
      "ধূমকেতু"
    ],
    answer: 1,
    explanation: "চাঁদ পৃথিবীর একমাত্র প্রাকৃতিক উপগ্রহ। এটি পৃথিবীকে কেন্দ্র করে ঘোরে এবং সূর্যের আলো প্রতিফলিত করে।",
    example: "রাতে আকাশে আমরা চাঁদ দেখতে পাই।"
  },
  {
    id: "SCI011",
    question: "উদ্ভিদের সবুজ রঙের জন্য কোন রঞ্জক দায়ী?",
    options: [
      "ক্লোরোফিল",
      "হিমোগ্লোবিন",
      "মেলানিন",
      "ক্যারোটিন"
    ],
    answer: 0,
    explanation: "ক্লোরোফিল হলো উদ্ভিদের সবুজ রঞ্জক। এটি সূর্যের আলো শোষণ করে সালোকসংশ্লেষণে সাহায্য করে।",
    example: "পাতায় থাকা ক্লোরোফিলের কারণে অধিকাংশ পাতা সবুজ দেখায়।"
  },
  {
    id: "SCI012",
    question: "মানুষের শরীরে রক্ত কোন অঙ্গ পাম্প করে?",
    options: [
      "ফুসফুস",
      "মস্তিষ্ক",
      "হৃদপিণ্ড",
      "পাকস্থলী"
    ],
    answer: 2,
    explanation: "হৃদপিণ্ড সংকোচন ও প্রসারণের মাধ্যমে সারা শরীরে রক্ত পাম্প করে।",
    example: "দৌড়ানোর সময় হৃদপিণ্ড সাধারণত দ্রুত রক্ত পাম্প করে।"
  },
  {
    id: "SCI013",
    question: "বরফ পানির কোন অবস্থা?",
    options: [
      "তরল",
      "কঠিন",
      "গ্যাসীয়",
      "বাষ্পীয়"
    ],
    answer: 1,
    explanation: "বরফ হলো পানির কঠিন অবস্থা। পানি জমে বরফে পরিণত হয়।",
    example: "ফ্রিজে পানি জমে বরফ তৈরি হয়।"
  },
  {
    id: "SCI014",
    question: "জলীয়বাষ্প পানির কোন অবস্থা?",
    options: [
      "কঠিন",
      "তরল",
      "গ্যাসীয়",
      "জমাট"
    ],
    answer: 2,
    explanation: "জলীয়বাষ্প হলো পানির গ্যাসীয় অবস্থা। পানি বাষ্পীভূত হলে জলীয়বাষ্প তৈরি হয়।",
    example: "ফুটন্ত পানি থেকে জলীয়বাষ্প বের হয়।"
  },
  {
    id: "SCI015",
    question: "পৃথিবীর সবচেয়ে কাছের নক্ষত্র কোনটি?",
    options: [
      "সূর্য",
      "সিরিয়াস",
      "প্রক্সিমা সেন্টরি",
      "ধ্রুবতারা"
    ],
    answer: 0,
    explanation: "সূর্য পৃথিবীর সবচেয়ে কাছের নক্ষত্র। এটি পৃথিবী থেকে প্রায় ১৫ কোটি কিলোমিটার দূরে অবস্থিত।",
    example: "সূর্য আমাদের সৌরজগতের প্রধান নক্ষত্র।"
  },
  {
    id: "SCI016",
    question: "একটি সাধারণ চুম্বক কোন ধাতুকে আকর্ষণ করে?",
    options: [
      "তামা",
      "অ্যালুমিনিয়াম",
      "সোনা",
      "লোহা"
    ],
    answer: 3,
    explanation: "চুম্বক সাধারণত লোহাকে আকর্ষণ করে। লোহা একটি চৌম্বকীয় পদার্থ।",
    example: "চুম্বকের কাছে লোহার পেরেক ধরলে তা আকৃষ্ট হয়।"
  },
  {
    id: "SCI017",
    question: "শব্দ কি শূন্যস্থানে চলতে পারে?",
    options: [
      "হ্যাঁ, সবসময়",
      "শুধু রাতে",
      "না, পারে না",
      "শুধু গরম অবস্থায়"
    ],
    answer: 2,
    explanation: "শব্দ চলাচলের জন্য বায়ু, পানি বা কঠিন পদার্থের মতো কোনো মাধ্যম প্রয়োজন। শূন্যস্থানে মাধ্যম না থাকায় শব্দ চলতে পারে না।",
    example: "মহাকাশের শূন্যস্থানে সাধারণ শব্দ শোনা যায় না।"
  },
  {
    id: "SCI018",
    question: "কোনো বস্তু দেখতে আমাদের কী প্রয়োজন?",
    options: [
      "শব্দ",
      "আলো",
      "চুম্বক",
      "তাপ"
    ],
    answer: 1,
    explanation: "কোনো বস্তু দেখতে আলো প্রয়োজন। বস্তু থেকে প্রতিফলিত আলো আমাদের চোখে প্রবেশ করলে আমরা বস্তুটি দেখতে পাই।",
    example: "অন্ধকার ঘরে টর্চ জ্বালালে বস্তু দেখা যায়।"
  },
  {
    id: "SCI019",
    question: "গাছের কোন অংশ সাধারণত মাটি থেকে পানি শোষণ করে?",
    options: [
      "মূল",
      "পাতা",
      "ফুল",
      "ফল"
    ],
    answer: 0,
    explanation: "গাছের মূল মাটি থেকে পানি ও খনিজ লবণ শোষণ করে। পরে এগুলো গাছের অন্যান্য অংশে পৌঁছায়।",
    example: "গাছের শিকড় মাটির গভীর থেকে পানি সংগ্রহ করে।"
  },
  {
    id: "SCI020",
    question: "আমাদের শরীরের হাড় দিয়ে গঠিত শক্ত কাঠামোটিকে কী বলে?",
    options: [
      "পেশিতন্ত্র",
      "স্নায়ুতন্ত্র",
      "রক্তসংবহনতন্ত্র",
      "কঙ্কালতন্ত্র"
    ],
    answer: 3,
    explanation: "মানুষের শরীরের হাড়গুলো মিলে কঙ্কালতন্ত্র গঠন করে। এটি শরীরকে আকৃতি ও কাঠামো দেয় এবং গুরুত্বপূর্ণ অঙ্গকে সুরক্ষা দেয়।",
    example: "মাথার খুলির হাড় মস্তিষ্ককে সুরক্ষা দেয়।"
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
