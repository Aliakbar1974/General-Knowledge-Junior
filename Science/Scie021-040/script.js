
 // ============================================================
 // Science for Junior — MCQ BANK PART 02
 // Topic: Science| 20 Questions
 // Learning Mode + Exam Mode | 15 Seconds per Question
 // Sound Engine + Facebook Return + Result Screen
 // ============================================================

const FACEBOOK_POST_URL = "https://www.facebook.com/photo?fbid=122130828279435742&set=a.122102731923435742";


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
    id: "SCI021",
    question: "What is the smallest structural and functional unit of a living organism?",
    options: [
      "Tissue",
      "Organ",
      "Cell",
      "Organ system"
    ],
    answer: 2,
    explanation: "কোষ হলো জীবের ক্ষুদ্রতম গঠনগত ও কার্যগত একক। জীবদেহের বিভিন্ন গুরুত্বপূর্ণ কাজ কোষের মাধ্যমে সম্পন্ন হয়।",
    example: "The human body is made up of trillions of cells."
  },
  {
    id: "SCI022",
    question: "Which part of a cell is known as its control centre?",
    options: [
      "Nucleus",
      "Cell membrane",
      "Cytoplasm",
      "Vacuole"
    ],
    answer: 0,
    explanation: "নিউক্লিয়াস বা কোষকেন্দ্রকে কোষের নিয়ন্ত্রণকেন্দ্র বলা হয়। এটি কোষের বিভিন্ন কার্যক্রম নিয়ন্ত্রণ করে এবং বংশগত উপাদান ধারণ করে।",
    example: "The nucleus controls many activities of a cell."
  },
  {
    id: "SCI023",
    question: "Which special organelle helps plant cells prepare food?",
    options: [
      "Mitochondrion",
      "Ribosome",
      "Nucleus",
      "Chloroplast"
    ],
    answer: 3,
    explanation: "ক্লোরোপ্লাস্ট উদ্ভিদকোষের একটি বিশেষ অঙ্গাণু। এতে ক্লোরোফিল থাকে, যা সূর্যের আলো শোষণ করে সালোকসংশ্লেষণে সাহায্য করে।",
    example: "Chloroplasts help green plants make their own food."
  },
  {
    id: "SCI024",
    question: "What is photosynthesis?",
    options: [
      "The process of absorbing water from soil",
      "The process by which green plants make food using light energy",
      "The process of releasing carbon dioxide only",
      "The process of absorbing minerals from soil"
    ],
    answer: 1,
    explanation: "সালোকসংশ্লেষণ হলো এমন একটি প্রক্রিয়া, যার মাধ্যমে সবুজ উদ্ভিদ সূর্যালোকের শক্তি ব্যবহার করে পানি ও কার্বন ডাই-অক্সাইড থেকে খাদ্য তৈরি করে। এ প্রক্রিয়ায় সাধারণত অক্সিজেন নির্গত হয়।",
    example: "Green plants use sunlight to make food through photosynthesis."
  },
  {
    id: "SCI025",
    question: "Which two main raw materials are needed for photosynthesis?",
    options: [
      "Oxygen and nitrogen",
      "Glucose and oxygen",
      "Water and carbon dioxide",
      "Nitrogen and hydrogen"
    ],
    answer: 2,
    explanation: "সালোকসংশ্লেষণের প্রধান দুটি কাঁচামাল হলো পানি ও কার্বন ডাই-অক্সাইড। উদ্ভিদ পানি শিকড়ের মাধ্যমে এবং কার্বন ডাই-অক্সাইড পাতার মাধ্যমে গ্রহণ করে।",
    example: "Plants take in water and carbon dioxide to make food."
  },
  {
    id: "SCI026",
    question: "Which gas do plants use during photosynthesis?",
    options: [
      "Carbon dioxide",
      "Oxygen",
      "Nitrogen",
      "Hydrogen"
    ],
    answer: 0,
    explanation: "সালোকসংশ্লেষণের সময় উদ্ভিদ বায়ুমণ্ডল থেকে কার্বন ডাই-অক্সাইড গ্রহণ করে। এটি খাদ্য তৈরির অন্যতম প্রধান কাঁচামাল।",
    example: "Plants absorb carbon dioxide from the air during photosynthesis."
  },
  {
    id: "SCI027",
    question: "Which gas is generally released by plants during photosynthesis?",
    options: [
      "Nitrogen",
      "Oxygen",
      "Carbon dioxide",
      "Hydrogen"
    ],
    answer: 1,
    explanation: "সালোকসংশ্লেষণের সময় উদ্ভিদ সাধারণত অক্সিজেন নির্গত করে। এই অক্সিজেন পরিবেশের বায়ুতে মিশে যায়।",
    example: "Green plants release oxygen during photosynthesis."
  },
  {
    id: "SCI028",
    question: "Where does digestion begin in the human body?",
    options: [
      "Stomach",
      "Small intestine",
      "Oesophagus",
      "Mouth"
    ],
    answer: 3,
    explanation: "মানুষের হজম প্রক্রিয়া মুখ থেকে শুরু হয়। দাঁত খাবারকে ছোট করে এবং লালারসের এনজাইম শর্করা জাতীয় খাদ্যের হজম শুরু করে।",
    example: "Digestion begins in the mouth when we chew food."
  },
  {
    id: "SCI029",
    question: "What is the main role of the stomach in human digestion?",
    options: [
      "To store and mix food with gastric juice",
      "To absorb most nutrients",
      "To produce bile",
      "To absorb oxygen"
    ],
    answer: 0,
    explanation: "পাকস্থলী সাময়িকভাবে খাদ্য জমা রাখে এবং পেশির সংকোচনের মাধ্যমে খাদ্যকে পাকস্থলীর রসের সঙ্গে মিশিয়ে দেয়। পাকস্থলীর রস বিশেষ করে প্রোটিনের হজমে সাহায্য করে।",
    example: "The stomach mixes food with gastric juice during digestion."
  },
  {
    id: "SCI030",
    question: "Which component of blood is mainly responsible for transporting oxygen?",
    options: [
      "Platelets",
      "White blood cells",
      "Red blood cells",
      "Plasma"
    ],
    answer: 2,
    explanation: "লোহিত রক্তকণিকায় হিমোগ্লোবিন নামক প্রোটিন থাকে। এটি ফুসফুস থেকে অক্সিজেন গ্রহণ করে শরীরের বিভিন্ন অংশে পৌঁছে দেয়।",
    example: "Red blood cells carry oxygen from the lungs to body tissues."
  },
  {
    id: "SCI031",
    question: "What is the main liquid component of human blood called?",
    options: [
      "Haemoglobin",
      "Plasma",
      "Platelets",
      "White blood cells"
    ],
    answer: 1,
    explanation: "রক্তের প্রধান তরল অংশকে প্লাজমা বলা হয়। এটি রক্তকণিকা ছাড়াও পুষ্টি উপাদান, হরমোন ও বর্জ্য পদার্থ পরিবহনে সাহায্য করে।",
    example: "Plasma transports nutrients and other substances throughout the body."
  },
  {
    id: "SCI032",
    question: "Which blood cells play a special role in protecting the body against diseases?",
    options: [
      "Red blood cells",
      "Platelets",
      "Plasma cells only",
      "White blood cells"
    ],
    answer: 3,
    explanation: "শ্বেত রক্তকণিকা শরীরের রোগ প্রতিরোধ ব্যবস্থার গুরুত্বপূর্ণ অংশ। এগুলো জীবাণু ও ক্ষতিকর পদার্থের বিরুদ্ধে প্রতিরোধ গড়ে তুলতে সাহায্য করে।",
    example: "White blood cells help the body fight infections."
  },
  {
    id: "SCI033",
    question: "Which blood component helps in blood clotting?",
    options: [
      "Platelets",
      "Red blood cells",
      "Plasma only",
      "White blood cells"
    ],
    answer: 0,
    explanation: "অণুচক্রিকা বা প্লেটলেট রক্ত জমাট বাঁধতে সাহায্য করে। আঘাত লাগলে এগুলো রক্তপাত বন্ধ করার প্রক্রিয়ায় গুরুত্বপূর্ণ ভূমিকা পালন করে।",
    example: "Platelets help form clots when a blood vessel is injured."
  },
  {
    id: "SCI034",
    question: "What is the process of producing energy from food in the human body called?",
    options: [
      "Digestion",
      "Respiration",
      "Excretion",
      "Circulation"
    ],
    answer: 1,
    explanation: "শ্বসন হলো এমন একটি জৈব প্রক্রিয়া, যার মাধ্যমে কোষ খাদ্য অণু ভেঙে ব্যবহারযোগ্য শক্তি উৎপন্ন করে। কোষীয় শ্বসনের মাধ্যমে দেহের বিভিন্ন কাজের জন্য শক্তি পাওয়া যায়।",
    example: "Cells release energy from glucose through cellular respiration."
  },
  {
    id: "SCI035",
    question: "Which is the main organ of the human respiratory system?",
    options: [
      "Heart",
      "Kidney",
      "Lungs",
      "Liver"
    ],
    answer: 2,
    explanation: "ফুসফুস মানুষের শ্বাসতন্ত্রের প্রধান অঙ্গ। এর মাধ্যমে শরীর অক্সিজেন গ্রহণ করে এবং কার্বন ডাই-অক্সাইড ত্যাগ করে।",
    example: "The lungs help us take in oxygen and remove carbon dioxide."
  },
  {
    id: "SCI036",
    question: "Where does the exchange of oxygen and carbon dioxide take place in the lungs?",
    options: [
      "Trachea",
      "Bronchi",
      "Diaphragm",
      "Alveoli"
    ],
    answer: 3,
    explanation: "ফুসফুসের অ্যালভিওলাই বা বায়ুথলিতে অক্সিজেন ও কার্বন ডাই-অক্সাইডের বিনিময় ঘটে। অ্যালভিওলাইয়ের পাতলা দেয়াল দিয়ে গ্যাসগুলো রক্তের সঙ্গে আদান-প্রদান করে।",
    example: "Oxygen enters the blood through the alveoli."
  },
  {
    id: "SCI037",
    question: "What is the framework of bones in the human body called?",
    options: [
      "Skeleton",
      "Muscular system",
      "Nervous system",
      "Circulatory system"
    ],
    answer: 0,
    explanation: "মানুষের শরীরের হাড়ের কাঠামোকে কঙ্কাল বা Skeleton বলা হয়। এটি শরীরকে আকৃতি ও সমর্থন দেয় এবং গুরুত্বপূর্ণ অঙ্গগুলোকে সুরক্ষা দেয়।",
    example: "The skeleton supports the body and protects internal organs."
  },
  {
    id: "SCI038",
    question: "The human brain is the main organ of which body system?",
    options: [
      "Digestive system",
      "Nervous system",
      "Respiratory system",
      "Circulatory system"
    ],
    answer: 1,
    explanation: "মস্তিষ্ক স্নায়ুতন্ত্রের প্রধান অঙ্গ। এটি শরীরের বিভিন্ন কাজ নিয়ন্ত্রণ ও সমন্বয় করে এবং তথ্য গ্রহণ ও প্রক্রিয়াকরণ করে।",
    example: "The brain controls and coordinates many activities of the body."
  },
  {
    id: "SCI039",
    question: "Which part of a plant generally receives sunlight for photosynthesis?",
    options: [
      "Root",
      "Flower",
      "Stem only",
      "Leaves"
    ],
    answer: 3,
    explanation: "উদ্ভিদের পাতা সাধারণত সূর্যের আলো গ্রহণ করে সালোকসংশ্লেষণ সম্পন্ন করে। পাতায় থাকা ক্লোরোফিল আলোকশক্তি শোষণ করে।",
    example: "Leaves absorb sunlight to help the plant make food."
  },
  {
    id: "SCI040",
    question: "What is the process of a new plant developing from a seed called?",
    options: [
      "Pollination",
      "Fertilization",
      "Germination",
      "Transpiration"
    ],
    answer: 2,
    explanation: "বীজ থেকে নতুন উদ্ভিদের চারা বের হওয়ার প্রক্রিয়াকে অঙ্কুরোদ্গম বা Germination বলা হয়। উপযুক্ত পানি, অক্সিজেন ও তাপমাত্রা পেলে বীজের অঙ্কুরোদ্গম শুরু হয়।",
    example: "A seed begins to germinate when it gets suitable conditions."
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
