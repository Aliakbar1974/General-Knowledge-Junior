
 // ============================================================
 // Science for Junior — MCQ BANK PART 04
 // Topic: Science| 20 Questions
 // Learning Mode + Exam Mode | 15 Seconds per Question
 // Sound Engine + Facebook Return + Result Screen
 // ============================================================

const FACEBOOK_POST_URL = "https://www.facebook.com/photo/?fbid=122133692307435742&set=a.122102731923435742";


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
    id: "SCI061",
    question: "পদার্থের তিনটি সাধারণ অবস্থা কী?",
    options: ["কঠিন, তরল ও গ্যাস", "তাপ, আলো ও শব্দ", "মাটি, পানি ও আগুন", "বায়ু, আলো ও বিদ্যুৎ"],
    answer: 0,
    explanation: "পদার্থের তিনটি সাধারণ অবস্থা হলো কঠিন, তরল ও গ্যাস। এই তিন অবস্থায় পদার্থের আকার, আয়তন ও কণার বিন্যাসে পার্থক্য থাকে।",
    example: "বরফ কঠিন, পানি তরল এবং জলীয় বাষ্প গ্যাসীয় পদার্থের উদাহরণ।"
  },
  {
    id: "SCI062",
    question: "কঠিন পদার্থের নির্দিষ্ট কী কী বৈশিষ্ট্য থাকে?",
    options: ["নির্দিষ্ট আয়তন নেই", "নির্দিষ্ট আকার ও আয়তন থাকে", "যে পাত্রে রাখা হয় তার আকার ধারণ করে", "কণাগুলো অনেক দূরে থাকে"],
    answer: 1,
    explanation: "কঠিন পদার্থের নির্দিষ্ট আকার ও আয়তন থাকে। এর কণাগুলো খুব কাছাকাছি অবস্থান করে এবং নিজ নিজ অবস্থানের আশপাশে কম্পন করে।",
    example: "পাথর, লোহা ও বরফ কঠিন পদার্থ।"
  },
  {
    id: "SCI063",
    question: "তরল পদার্থের সাধারণ বৈশিষ্ট্য কী?",
    options: ["নির্দিষ্ট আকার ও আয়তন দুটিই থাকে", "নিজে নিজে চারদিকে ছড়িয়ে পড়ে", "নির্দিষ্ট আয়তন থাকে, কিন্তু নির্দিষ্ট আকার থাকে না", "কোনো আয়তন থাকে না"],
    answer: 2,
    explanation: "তরল পদার্থের নির্দিষ্ট আয়তন থাকে, কিন্তু নির্দিষ্ট আকার থাকে না। এটি যে পাত্রে রাখা হয়, সেই পাত্রের আকার ধারণ করে।",
    example: "এক গ্লাস পানির আকার গ্লাসের মতো হয়, কিন্তু পানির আয়তন অপরিবর্তিত থাকে।"
  },
  {
    id: "SCI064",
    question: "গ্যাসের কণাগুলো সাধারণত কীভাবে অবস্থান করে?",
    options: ["খুব কাছাকাছি ও সুশৃঙ্খলভাবে", "একটি নির্দিষ্ট সারিতে", "স্থির অবস্থায় পাশাপাশি", "অনেক দূরে দূরে ও এলোমেলোভাবে"],
    answer: 3,
    explanation: "গ্যাসের কণাগুলোর মধ্যে দূরত্ব অনেক বেশি থাকে। এগুলো দ্রুত ও এলোমেলোভাবে চলাচল করে এবং পাত্রের পুরো জায়গা দখল করে।",
    example: "বাতাস ও অক্সিজেন গ্যাসীয় পদার্থের উদাহরণ।"
  },
  {
    id: "SCI065",
    question: "কোনো বস্তুর অবস্থান পরিবর্তনকে কী বলা হয়?",
    options: ["গতি বা চলন", "তাপমাত্রা", "চাপ", "শক্তি"],
    answer: 0,
    explanation: "সময়ের সঙ্গে কোনো বস্তুর অবস্থান পরিবর্তন হলে তাকে গতি বা চলন বলে। সাধারণত কোনো নির্দিষ্ট প্রসঙ্গ বিন্দুর সাপেক্ষে এই পরিবর্তন নির্ধারণ করা হয়।",
    example: "একটি গাড়ি রাস্তা দিয়ে সামনে এগিয়ে গেলে সেটি গতিশীল থাকে।"
  },
  {
    id: "SCI066",
    question: "বস্তুর চলার হারকে কী বলা হয়?",
    options: ["বল", "দ্রুতি", "ভর", "ওজন"],
    answer: 1,
    explanation: "একক সময়ে কোনো বস্তু যে দূরত্ব অতিক্রম করে, তাকে তার দ্রুতি বলে। দ্রুতি দিয়ে বস্তুর চলার হার বোঝানো হয়।",
    example: "একটি গাড়ি ঘণ্টায় ৬০ কিলোমিটার পথ অতিক্রম করলে তার দ্রুতি ৬০ কিলোমিটার প্রতি ঘণ্টা।"
  },
  {
    id: "SCI067",
    question: "বল কী?",
    options: ["বস্তুর তাপমাত্রার পরিবর্তন", "বস্তুর ভরের পরিমাণ", "কোনো বস্তুর ওপর প্রয়োগ করা ধাক্কা বা টান", "বস্তুর আয়তন"],
    answer: 2,
    explanation: "কোনো বস্তুর ওপর প্রয়োগ করা ধাক্কা বা টানকে বল বলে। বল বস্তুর স্থির বা গতিশীল অবস্থার পরিবর্তন ঘটাতে পারে কিংবা বস্তুর আকৃতি পরিবর্তন করতে পারে।",
    example: "একটি বলকে লাথি দিলে পায়ের প্রয়োগ করা বলের কারণে বলটি চলতে শুরু করে।"
  },
  {
    id: "SCI068",
    question: "মহাকর্ষ বল কী?",
    options: ["শুধু চুম্বকের আকর্ষণ বল", "বস্তুর মধ্যে ঘর্ষণ বল", "শুধু পৃথিবীর ভেতরের বল", "ভরযুক্ত বস্তুর মধ্যে ক্রিয়াশীল পারস্পরিক আকর্ষণ বল"],
    answer: 3,
    explanation: "মহাবিশ্বের যেকোনো দুটি ভরযুক্ত বস্তুর মধ্যে পারস্পরিক আকর্ষণ বল ক্রিয়া করে। এই আকর্ষণ বলকে মহাকর্ষ বল বলে।",
    example: "পৃথিবী ও চাঁদের মধ্যে মহাকর্ষ বল ক্রিয়া করে।"
  },
  {
    id: "SCI069",
    question: "পৃথিবী কেন বস্তুগুলোকে নিজের দিকে টানে?",
    options: ["পৃথিবীর মহাকর্ষ বলের কারণে", "পৃথিবীর আলো উৎপাদনের কারণে", "বাতাসের চাপের কারণে", "পৃথিবীর চৌম্বকত্বের কারণে"],
    answer: 0,
    explanation: "পৃথিবীর ভরের কারণে এর মহাকর্ষ বল সৃষ্টি হয়। এই বলের প্রভাবে পৃথিবীর কাছাকাছি বস্তুগুলো পৃথিবীর কেন্দ্রের দিকে আকৃষ্ট হয়।",
    example: "হাত থেকে ছেড়ে দিলে একটি আপেল মাটিতে পড়ে।"
  },
  {
    id: "SCI070",
    question: "ভর ও ওজনের মধ্যে মূল পার্থক্য কী?",
    options: ["ভর ও ওজন একই বিষয়", "ভর পদার্থের পরিমাণ, আর ওজন হলো মহাকর্ষজনিত বল", "ভর শুধু তরল পদার্থের থাকে", "ওজন কখনো পরিবর্তিত হয় না"],
    answer: 1,
    explanation: "ভর কোনো বস্তুর মধ্যে পদার্থের পরিমাণ নির্দেশ করে। অন্যদিকে, ওজন হলো কোনো বস্তুর ওপর ক্রিয়াশীল মহাকর্ষ বল। স্থানভেদে ওজন পরিবর্তিত হতে পারে, কিন্তু ভর সাধারণত অপরিবর্তিত থাকে।",
    example: "চাঁদে কোনো মানুষের ভর একই থাকে, কিন্তু পৃথিবীর তুলনায় তার ওজন কম হয়।"
  },
  {
    id: "SCI071",
    question: "শক্তি কী?",
    options: ["শুধু তাপ উৎপাদনের ক্ষমতা", "শুধু বস্তুর চলার গতি", "কাজ করার সামর্থ্য", "বস্তুর আকার"],
    answer: 2,
    explanation: "কাজ করার সামর্থ্যকে শক্তি বলে। শক্তি বিভিন্ন রূপে থাকতে পারে এবং এক রূপ থেকে অন্য রূপে পরিবর্তিত হতে পারে।",
    example: "চলন্ত গাড়ির গতিশক্তি থাকে এবং খাবার থেকে মানুষ কাজ করার শক্তি পায়।"
  },
  {
    id: "SCI072",
    question: "তাপ কী?",
    options: ["বস্তুর আকার পরিবর্তন", "শুধু আলোর একটি রূপ", "বস্তুর ভর", "তাপমাত্রার পার্থক্যের কারণে এক বস্তু থেকে অন্য বস্তুতে স্থানান্তরিত শক্তি"],
    answer: 3,
    explanation: "তাপ হলো তাপমাত্রার পার্থক্যের কারণে এক বস্তু থেকে অন্য বস্তুতে স্থানান্তরিত শক্তি। তাপ স্বাভাবিকভাবে বেশি তাপমাত্রার বস্তু থেকে কম তাপমাত্রার বস্তুর দিকে প্রবাহিত হয়।",
    example: "গরম চায়ের কাপে হাত দিলে কাপ থেকে হাতে তাপ সঞ্চালিত হয়।"
  },
  {
    id: "SCI073",
    question: "তাপমাত্রা কী নির্দেশ করে?",
    options: ["কোনো বস্তু কতটা গরম বা ঠান্ডা", "বস্তুর মোট ভর", "বস্তুর আয়তন", "বস্তুর গতির দিক"],
    answer: 0,
    explanation: "তাপমাত্রা কোনো বস্তু কতটা গরম বা ঠান্ডা তা নির্দেশ করে। এটি বস্তুর কণাগুলোর গড় গতিশক্তির সঙ্গে সম্পর্কিত।",
    example: "একটি বস্তুর তাপমাত্রা ৪০° সেলসিয়াস হলে সেটি ৩০° সেলসিয়াসের বস্তুর তুলনায় বেশি উষ্ণ।"
  },
  {
    id: "SCI074",
    question: "তাপমাত্রা মাপার যন্ত্রের নাম কী?",
    options: ["ব্যারোমিটার", "থার্মোমিটার", "অ্যামিটার", "কম্পাস"],
    answer: 1,
    explanation: "থার্মোমিটার হলো তাপমাত্রা মাপার যন্ত্র। এটি বিভিন্ন বস্তুর বা পরিবেশের তাপমাত্রা পরিমাপ করতে ব্যবহৃত হয়।",
    example: "জ্বর হলে শরীরের তাপমাত্রা মাপতে ক্লিনিক্যাল থার্মোমিটার ব্যবহার করা হয়।"
  },
  {
    id: "SCI075",
    question: "বৈদ্যুতিক প্রবাহ কী?",
    options: ["তাপের চলাচল", "আলোর প্রতিফলন", "বৈদ্যুতিক আধানের প্রবাহ", "শব্দের কম্পন"],
    answer: 2,
    explanation: "কোনো পরিবাহকের মধ্য দিয়ে বৈদ্যুতিক আধানের প্রবাহকে বৈদ্যুতিক প্রবাহ বলে। বৈদ্যুতিক প্রবাহের একক অ্যাম্পিয়ার।",
    example: "একটি বন্ধ বৈদ্যুতিক বর্তনীতে তারের মধ্য দিয়ে আধান প্রবাহিত হলে বৈদ্যুতিক প্রবাহ সৃষ্টি হয়।"
  },
  {
    id: "SCI076",
    question: "বিদ্যুৎ পরিবহনে কোন ধরনের পদার্থ সাধারণত ভালো?",
    options: ["কাঠ", "রাবার", "প্লাস্টিক", "ধাতু"],
    answer: 3,
    explanation: "ধাতু সাধারণত বিদ্যুতের ভালো পরিবাহক। ধাতুর মধ্যে মুক্ত ইলেকট্রন থাকায় সহজে বৈদ্যুতিক প্রবাহ চলতে পারে।",
    example: "তামা ও অ্যালুমিনিয়াম বৈদ্যুতিক তার তৈরিতে ব্যবহৃত হয়।"
  },
  {
    id: "SCI077",
    question: "পরিবাহক ও অপরিবাহকের মধ্যে পার্থক্য কী?",
    options: ["পরিবাহক বিদ্যুৎ চলতে দেয়, অপরিবাহক বিদ্যুৎ চলতে বাধা দেয়", "উভয়ই সমানভাবে বিদ্যুৎ পরিবহন করে", "অপরিবাহক সব সময় বিদ্যুৎ উৎপন্ন করে", "পরিবাহক শুধু তাপমাত্রা মাপে"],
    answer: 0,
    explanation: "পরিবাহক পদার্থের মধ্য দিয়ে বৈদ্যুতিক প্রবাহ সহজে চলতে পারে। অপরিবাহক পদার্থের মধ্য দিয়ে বৈদ্যুতিক প্রবাহ সহজে চলতে পারে না।",
    example: "তামা একটি পরিবাহক, আর রাবার একটি অপরিবাহক।"
  },
  {
    id: "SCI078",
    question: "চুম্বকের দুটি মেরুর নাম কী?",
    options: ["ডান ও বাম মেরু", "উত্তর ও দক্ষিণ মেরু", "উপর ও নিচ মেরু", "পূর্ব ও পশ্চিম মেরু"],
    answer: 1,
    explanation: "প্রতিটি সাধারণ চুম্বকের দুটি মেরু থাকে। এগুলো হলো উত্তর মেরু ও দক্ষিণ মেরু।",
    example: "একটি দণ্ড চুম্বকের দুই প্রান্তে উত্তর ও দক্ষিণ মেরু থাকে।"
  },
  {
    id: "SCI079",
    question: "একই ধরনের চুম্বক মেরু একে অপরের সঙ্গে কী করে?",
    options: ["একে অপরকে আকর্ষণ করে", "একে অপরকে নিরপেক্ষ করে", "একে অপরকে বিকর্ষণ করে", "কোনো প্রভাব ফেলে না"],
    answer: 2,
    explanation: "চুম্বকের একই ধরনের মেরু পরস্পরকে বিকর্ষণ করে। অর্থাৎ উত্তর-উত্তর এবং দক্ষিণ-দক্ষিণ মেরু একে অপরকে দূরে ঠেলে দেয়।",
    example: "দুটি চুম্বকের উত্তর মেরু কাছাকাছি আনলে তারা পরস্পরকে বিকর্ষণ করে।"
  },
  {
    id: "SCI080",
    question: "ভিন্ন ধরনের চুম্বক মেরু একে অপরের সঙ্গে কী করে?",
    options: ["একে অপরকে বিকর্ষণ করে", "কোনো প্রভাব ফেলে না", "একে অপরকে নিরপেক্ষ করে", "একে অপরকে আকর্ষণ করে"],
    answer: 3,
    explanation: "চুম্বকের ভিন্ন ধরনের মেরু পরস্পরকে আকর্ষণ করে। অর্থাৎ উত্তর মেরু ও দক্ষিণ মেরু একে অপরের দিকে টানে।",
    example: "একটি চুম্বকের উত্তর মেরুর কাছে অন্য চুম্বকের দক্ষিণ মেরু আনলে তারা পরস্পরকে আকর্ষণ করে।"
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
