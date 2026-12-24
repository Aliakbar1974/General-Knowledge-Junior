
 // ============================================================
 // Science for Junior — MCQ BANK PART 03
 // Topic: Science| 20 Questions
 // Learning Mode + Exam Mode | 15 Seconds per Question
 // Sound Engine + Facebook Return + Result Screen
 // ============================================================

const FACEBOOK_POST_URL = "https://www.facebook.com/photo/?fbid=122131719903435742&set=a.122102731923435742";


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
    id: "SCI041",
    question: "স্তন্যপায়ী প্রাণী বলতে কী বোঝায়?",
    options: [
      "যেসব প্রাণী শুধু পানিতে বাস করে",
      "যেসব প্রাণী ডিম পাড়ে",
      "যেসব প্রাণীর স্ত্রী প্রাণী বাচ্চাকে দুধ পান করায়",
      "যেসব প্রাণীর শরীরে পালক থাকে"
    ],
    answer: 2,
    explanation: "যেসব প্রাণীর স্ত্রী প্রাণীর দেহে দুধ উৎপাদনকারী গ্রন্থি থাকে এবং তারা বাচ্চাকে দুধ পান করায়, তাদের স্তন্যপায়ী প্রাণী বলে।",
    example: "গরু, ছাগল, বিড়াল ও মানুষ স্তন্যপায়ী প্রাণীর উদাহরণ।"
  },
  {
    id: "SCI042",
    question: "পাখিদের শরীর সাধারণত কী দিয়ে আবৃত থাকে?",
    options: [
      "পালক",
      "আঁশ",
      "লোম",
      "শক্ত খোলস"
    ],
    answer: 0,
    explanation: "পাখিদের শরীর সাধারণত পালক দিয়ে আবৃত থাকে। পালক তাদের শরীর উষ্ণ রাখতে এবং উড়তে সাহায্য করে।",
    example: "কাক, কবুতর ও মুরগির শরীর পালকে আবৃত থাকে।"
  },
  {
    id: "SCI043",
    question: "মাছ পানিতে শ্বাস নিতে কোন অঙ্গ ব্যবহার করে?",
    options: [
      "ফুসফুস",
      "ত্বক",
      "নাক",
      "ফুলকা"
    ],
    answer: 3,
    explanation: "মাছ ফুলকার সাহায্যে পানিতে দ্রবীভূত অক্সিজেন গ্রহণ করে শ্বাস-প্রশ্বাস চালায়।",
    example: "রুই মাছ ফুলকার সাহায্যে পানিতে শ্বাস নেয়।"
  },
  {
    id: "SCI044",
    question: "উভচর প্রাণী বলতে কী বোঝায়?",
    options: [
      "যেসব প্রাণী শুধু পানিতে বাস করে",
      "যেসব প্রাণী জল ও স্থল উভয় পরিবেশে জীবনযাপন করতে পারে",
      "যেসব প্রাণী শুধু স্থলে বাস করে",
      "যেসব প্রাণী উড়তে পারে"
    ],
    answer: 1,
    explanation: "যেসব প্রাণী জীবনের বিভিন্ন পর্যায়ে জল ও স্থল উভয় পরিবেশে বসবাস করতে পারে, তাদের উভচর প্রাণী বলে।",
    example: "ব্যাঙ একটি পরিচিত উভচর প্রাণী।"
  },
  {
    id: "SCI045",
    question: "সরীসৃপ প্রাণীর একটি সাধারণ বৈশিষ্ট্য কী?",
    options: [
      "শরীর পালকে আবৃত থাকে",
      "তারা বাচ্চাকে দুধ পান করায়",
      "শরীর সাধারণত শুষ্ক ও আঁশযুক্ত হয়",
      "তাদের ফুলকা থাকে"
    ],
    answer: 2,
    explanation: "সরীসৃপ প্রাণীর শরীর সাধারণত শুষ্ক ও আঁশযুক্ত ত্বকে আবৃত থাকে।",
    example: "সাপ, টিকটিকি ও কুমির সরীসৃপ প্রাণীর উদাহরণ।"
  },
  {
    id: "SCI046",
    question: "পতঙ্গের দেহ সাধারণত কয়টি প্রধান অংশে বিভক্ত?",
    options: [
      "তিনটি",
      "দুটি",
      "চারটি",
      "পাঁচটি"
    ],
    answer: 0,
    explanation: "পতঙ্গের দেহ সাধারণত তিনটি প্রধান অংশে বিভক্ত—মাথা, বক্ষ ও উদর।",
    example: "পিঁপড়ার দেহ মাথা, বক্ষ ও উদর—এই তিনটি অংশে বিভক্ত।"
  },
  {
    id: "SCI047",
    question: "মেরুদণ্ডী প্রাণী বলতে কী বোঝায়?",
    options: [
      "যেসব প্রাণীর ডানা থাকে",
      "যেসব প্রাণীর মেরুদণ্ড বা শিরদাঁড়া থাকে",
      "যেসব প্রাণী পানিতে বাস করে",
      "যেসব প্রাণীর দেহে পালক থাকে"
    ],
    answer: 1,
    explanation: "যেসব প্রাণীর দেহে মেরুদণ্ড বা শিরদাঁড়া থাকে, তাদের মেরুদণ্ডী প্রাণী বলে।",
    example: "মানুষ, মাছ, ব্যাঙ, পাখি ও গরু মেরুদণ্ডী প্রাণী।"
  },
  {
    id: "SCI048",
    question: "খাদ্যশৃঙ্খল কী?",
    options: [
      "প্রাণীদের চলাচলের পথ",
      "উদ্ভিদের বৃদ্ধির প্রক্রিয়া",
      "প্রাণীদের বাসস্থান",
      "এক জীব থেকে অন্য জীবে খাদ্য ও শক্তি স্থানান্তরের ধারাবাহিক সম্পর্ক"
    ],
    answer: 3,
    explanation: "খাদ্যশৃঙ্খল হলো এমন একটি ধারাবাহিক সম্পর্ক, যার মাধ্যমে এক জীব অন্য জীবকে খাদ্য হিসেবে গ্রহণ করে এবং শক্তি স্থানান্তরিত হয়।",
    example: "ঘাস → ঘাসফড়িং → ব্যাঙ → সাপ একটি খাদ্যশৃঙ্খলের উদাহরণ।"
  },
  {
    id: "SCI049",
    question: "একটি খাদ্যশৃঙ্খলে উদ্ভিদকে সাধারণত কোন স্তরে রাখা হয়?",
    options: [
      "প্রথম স্তরে",
      "দ্বিতীয় স্তরে",
      "তৃতীয় স্তরে",
      "শেষ স্তরে"
    ],
    answer: 0,
    explanation: "উদ্ভিদ সূর্যের আলো ব্যবহার করে নিজের খাদ্য তৈরি করে। তাই খাদ্যশৃঙ্খলে উদ্ভিদ উৎপাদক হিসেবে প্রথম স্তরে থাকে।",
    example: "ঘাস → ঘাসফড়িং → ব্যাঙ—এই খাদ্যশৃঙ্খলে ঘাস প্রথম স্তরে রয়েছে।"
  },
  {
    id: "SCI050",
    question: "তৃণভোজী প্রাণী কী খায়?",
    options: [
      "শুধু মাছ",
      "শুধু মাংস",
      "উদ্ভিদ ও উদ্ভিদের বিভিন্ন অংশ",
      "শুধু পোকামাকড়"
    ],
    answer: 2,
    explanation: "যেসব প্রাণী ঘাস, পাতা, ফল, বীজসহ উদ্ভিদের বিভিন্ন অংশ খেয়ে বেঁচে থাকে, তাদের তৃণভোজী প্রাণী বলে।",
    example: "গরু, ছাগল ও হরিণ তৃণভোজী প্রাণী।"
  },
  {
    id: "SCI051",
    question: "মাংসাশী প্রাণী কী খায়?",
    options: [
      "শুধু ঘাস",
      "অন্য প্রাণীর মাংস",
      "শুধু ফল",
      "শুধু শস্যদানা"
    ],
    answer: 1,
    explanation: "যেসব প্রাণী খাদ্য হিসেবে অন্য প্রাণীকে শিকার করে বা তাদের মাংস খায়, তাদের মাংসাশী প্রাণী বলে।",
    example: "বাঘ, সিংহ ও চিতা মাংসাশী প্রাণী।"
  },
  {
    id: "SCI052",
    question: "সর্বভুক প্রাণী বলতে কী বোঝায়?",
    options: [
      "যেসব প্রাণী শুধু ঘাস খায়",
      "যেসব প্রাণী শুধু মাংস খায়",
      "যেসব প্রাণী শুধু ফল খায়",
      "যেসব প্রাণী উদ্ভিদ ও প্রাণী উভয়ই খায়"
    ],
    answer: 3,
    explanation: "যেসব প্রাণী খাদ্য হিসেবে উদ্ভিদ ও অন্য প্রাণী উভয়ই গ্রহণ করে, তাদের সর্বভুক প্রাণী বলে।",
    example: "মানুষ, কাক ও ভালুক সর্বভুক প্রাণীর উদাহরণ।"
  },
  {
    id: "SCI053",
    question: "জীব ও তাদের পরিবেশের পারস্পরিক সম্পর্কের অধ্যয়নকে কী বলা হয়?",
    options: [
      "বাস্তুবিদ্যা",
      "জ্যোতির্বিজ্ঞান",
      "ভূতত্ত্ব",
      "পদার্থবিজ্ঞান"
    ],
    answer: 0,
    explanation: "জীব ও তাদের পরিবেশের মধ্যে পারস্পরিক সম্পর্ক নিয়ে যে বিজ্ঞান আলোচনা করে, তাকে বাস্তুবিদ্যা বলে।",
    example: "একটি পুকুরের মাছ, উদ্ভিদ, পানি ও তাদের পারস্পরিক সম্পর্ক বাস্তুবিদ্যার আলোচ্য বিষয়।"
  },
  {
    id: "SCI054",
    question: "পরিবেশের জীবিত উপাদানকে কী বলা হয়?",
    options: [
      "অজীব উপাদান",
      "প্রাকৃতিক সম্পদ",
      "জীবজ উপাদান",
      "খনিজ উপাদান"
    ],
    answer: 2,
    explanation: "পরিবেশের সব জীবিত উপাদানকে জীবজ উপাদান বলা হয়। এর মধ্যে উদ্ভিদ, প্রাণী ও অণুজীব অন্তর্ভুক্ত।",
    example: "গাছপালা, পাখি, মানুষ ও ব্যাকটেরিয়া জীবজ উপাদান।"
  },
  {
    id: "SCI055",
    question: "পরিবেশের অজীব উপাদানের একটি উদাহরণ কী?",
    options: [
      "পাখি",
      "সূর্যের আলো",
      "গাছ",
      "মানুষ"
    ],
    answer: 1,
    explanation: "যেসব পরিবেশগত উপাদানের জীবন নেই, সেগুলোকে অজীব উপাদান বলে। সূর্যের আলো এমন একটি উপাদান।",
    example: "বায়ু, পানি, মাটি ও সূর্যের আলো পরিবেশের অজীব উপাদান।"
  },
  {
    id: "SCI056",
    question: "বায়ুদূষণ কী?",
    options: [
      "বাতাসে অক্সিজেনের স্বাভাবিক উপস্থিতি",
      "বাতাসের স্বাভাবিক প্রবাহ",
      "বাতাসে জলীয় বাষ্পের উপস্থিতি",
      "বাতাসে ক্ষতিকর ধোঁয়া, গ্যাস ও ধূলিকণা মিশে যাওয়ার ফলে বায়ুর মান নষ্ট হওয়া"
    ],
    answer: 3,
    explanation: "বাতাসে ক্ষতিকর ধোঁয়া, গ্যাস ও ধূলিকণা অতিরিক্ত পরিমাণে মিশে গেলে বায়ুর স্বাভাবিক গুণাগুণ নষ্ট হয়। একে বায়ুদূষণ বলে।",
    example: "যানবাহন ও কলকারখানার ধোঁয়া বায়ুদূষণের কারণ হতে পারে।"
  },
  {
    id: "SCI057",
    question: "পানিদূষণ কী?",
    options: [
      "পানিতে ক্ষতিকর পদার্থ মিশে পানি ব্যবহারের অনুপযোগী হয়ে পড়া",
      "পানির স্বাভাবিক প্রবাহ",
      "পানির বাষ্পে পরিণত হওয়া",
      "পানির তাপমাত্রা কমে যাওয়া"
    ],
    answer: 0,
    explanation: "পানিতে ক্ষতিকর রাসায়নিক পদার্থ, জীবাণু বা বর্জ্য মিশে পানি দূষিত ও ব্যবহার অনুপযোগী হলে তাকে পানিদূষণ বলে।",
    example: "নদীতে কারখানার বর্জ্য ও ময়লা ফেলা পানিদূষণের কারণ।"
  },
  {
    id: "SCI058",
    question: "গাছপালা পরিবেশের জন্য কেন গুরুত্বপূর্ণ?",
    options: [
      "বায়ুদূষণ বাড়ায়",
      "পানির অপচয় করে",
      "কার্বন ডাই-অক্সাইড গ্রহণ করে অক্সিজেন ছাড়ে এবং জীবের আশ্রয় দেয়",
      "মাটির উর্বরতা সবসময় কমিয়ে দেয়"
    ],
    answer: 2,
    explanation: "গাছপালা সালোকসংশ্লেষণের সময় কার্বন ডাই-অক্সাইড গ্রহণ করে এবং অক্সিজেন ছাড়ে। এগুলো খাদ্য, ছায়া ও জীবের আশ্রয়ও দেয়।",
    example: "গাছের কারণে মানুষ ও অন্যান্য প্রাণী অক্সিজেন পায় এবং অনেক প্রাণী গাছে আশ্রয় নেয়।"
  },
  {
    id: "SCI059",
    question: "পৃথিবীর গড় তাপমাত্রা দীর্ঘ সময় ধরে বেড়ে যাওয়ার ঘটনাকে কী বলা হয়?",
    options: [
      "বায়ুদূষণ",
      "বিশ্ব উষ্ণায়ন",
      "পানিচক্র",
      "শব্দদূষণ"
    ],
    answer: 1,
    explanation: "বায়ুমণ্ডলে গ্রিনহাউস গ্যাসের পরিমাণ বেড়ে যাওয়ার ফলে পৃথিবীর গড় তাপমাত্রা দীর্ঘ সময় ধরে বৃদ্ধি পাওয়াকে বিশ্ব উষ্ণায়ন বলে।",
    example: "জীবাশ্ম জ্বালানি পোড়ানোর ফলে কার্বন ডাই-অক্সাইড বাড়ে, যা বিশ্ব উষ্ণায়নে ভূমিকা রাখে।"
  },
  {
    id: "SCI060",
    question: "ওজোন স্তর পৃথিবীকে প্রধানত কোন ধরনের ক্ষতিকর রশ্মি থেকে রক্ষা করে?",
    options: [
      "শব্দ তরঙ্গ",
      "বেতার তরঙ্গ",
      "অবলোহিত রশ্মি",
      "অতিবেগুনি রশ্মি"
    ],
    answer: 3,
    explanation: "বায়ুমণ্ডলের ওজোন স্তর সূর্য থেকে আসা ক্ষতিকর অতিবেগুনি রশ্মির অধিকাংশ শোষণ করে পৃথিবীর জীবজগতকে সুরক্ষা দেয়।",
    example: "ওজোন স্তর সূর্যের ক্ষতিকর অতিবেগুনি রশ্মি থেকে মানুষ, প্রাণী ও উদ্ভিদকে রক্ষা করতে সাহায্য করে।"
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
