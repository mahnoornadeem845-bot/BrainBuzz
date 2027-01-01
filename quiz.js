
// ===================================
// 1. QUIZ QUESTIONS DATA
// ===================================

const quizData = {

    // American History
    "american-history": {
        title: "American History",

        questions: [
            {
                question: "Which document declared the American colonies' independence?",
                options: [
                    "Constitution",
                    "Declaration of Independence",
                    "Bill of Rights",
                    "Magna Carta"
                ],
                answer: "Declaration of Independence"
            },
            {
                question: "Who was the first President of the United States?",
                options: [
                    "Abraham Lincoln",
                    "John Adams",
                    "George Washington",
                    "Thomas Jefferson"
                ],
                answer: "George Washington"
            },
            {
                question: "In which year was the Declaration of Independence adopted?",
                options: [
                    "1776",
                    "1789",
                    "1800",
                    "1861"
                ],
                answer: "1776"
            }
        ]
    },


    // Pop Culture
    "pop-culture": {
        title: "Pop Culture",

        questions: [
            {
                question: "What is a meme?",
                options: [
                    "A computer program",
                    "A widely shared humorous idea or image",
                    "A news channel",
                    "A music instrument"
                ],
                answer: "A widely shared humorous idea or image"
            },
            {
                question: "What is a devoted group of fans called?",
                options: [
                    "Fandom",
                    "Audience",
                    "Team",
                    "Community Center"
                ],
                answer: "Fandom"
            },
            {
                question: "What does viral content mean?",
                options: [
                    "Content that is deleted",
                    "Content that spreads quickly online",
                    "Content that is private",
                    "Content that is never shared"
                ],
                answer: "Content that spreads quickly online"
            }
        ]
    },


    // Sports
    "sports": {
        title: "Sports",

        questions: [
            {
                question: "How many players are on the field for one football team?",
                options: [
                    "9",
                    "10",
                    "11",
                    "12"
                ],
                answer: "11"
            },
            {
                question: "Which sport uses a shuttlecock?",
                options: [
                    "Tennis",
                    "Badminton",
                    "Cricket",
                    "Football"
                ],
                answer: "Badminton"
            },
            {
                question: "How many points is a basketball free throw worth?",
                options: [
                    "1",
                    "2",
                    "3",
                    "4"
                ],
                answer: "1"
            }
        ]
    },


    // Science
    "science": {
        title: "Science",

        questions: [
            {
                question: "Which planet is known as the Red Planet?",
                options: [
                    "Earth",
                    "Mars",
                    "Jupiter",
                    "Venus"
                ],
                answer: "Mars"
            },
            {
                question: "What is the chemical formula of water?",
                options: [
                    "CO2",
                    "O2",
                    "H2O",
                    "NaCl"
                ],
                answer: "H2O"
            },
            {
                question: "Which organ pumps blood throughout the human body?",
                options: [
                    "Lungs",
                    "Heart",
                    "Eyes",
                    "Stomach"
                ],
                answer: "Heart"
            }
        ]
    },


    // Movies
    "movies": {
        title: "Movies",

        questions: [
            {
                question: "What is the person who directs a movie called?",
                options: [
                    "Producer",
                    "Actor",
                    "Director",
                    "Editor"
                ],
                answer: "Director"
            },
            {
                question: "What is an animated movie mainly created with?",
                options: [
                    "Drawings or computer-generated images",
                    "Live news reports",
                    "Audio recordings only",
                    "Photographs of real events only"
                ],
                answer: "Drawings or computer-generated images"
            },
            {
                question: "What is a movie soundtrack?",
                options: [
                    "A movie poster",
                    "The music and sounds used in a movie",
                    "The movie ticket",
                    "The movie script"
                ],
                answer: "The music and sounds used in a movie"
            }
        ]
    },


    // Brain Rot TikTok
    "brain-rot-tiktok": {
        title: "Brain Rot TikTok",

        questions: [
            {
                question: "What does POV stand for?",
                options: [
                    "Point of View",
                    "Power of Video",
                    "Picture of Voice",
                    "Personal Online View"
                ],
                answer: "Point of View"
            },
            {
                question: "What does the slang word 'rizz' commonly mean?",
                options: [
                    "Confidence or charm",
                    "A type of dance",
                    "A video filter",
                    "A gaming device"
                ],
                answer: "Confidence or charm"
            },
            {
                question: "What is the general meaning of 'brain rot' in internet slang?",
                options: [
                    "Learning a new skill",
                    "Spending time outdoors",
                    "Consuming lots of trivial or repetitive online content",
                    "Reading a textbook"
                ],
                answer: "Consuming lots of trivial or repetitive online content"
            }
        ]
    }

};


// ===================================
// 2. GET SELECTED CATEGORY
// ===================================

const params = new URLSearchParams(window.location.search);

const category = params.get("category");

const selectedQuiz = quizData[category];


// ===================================
// 3. SELECT QUESTIONS
// ===================================

const allQuestions = Object.values(quizData).flatMap(
    quiz => quiz.questions
);

const questions = selectedQuiz
    ? selectedQuiz.questions
    : allQuestions;


// ===================================
// 4. GET HTML ELEMENTS
// ===================================

const quizContainer = document.querySelector(".quiz-container");

const quizHeader = document.querySelector(".quiz-header");

const questionCard = document.querySelector(".question-card");

const categoryName = document.getElementById("category-name");

const timerElement = document.getElementById("timer");

const questionNumber = document.getElementById("question-number");

const questionText = document.getElementById("question-text");

const optionsContainer = document.getElementById("options-container");

const nextButton = document.getElementById("next-btn");


// ===================================
// 5. QUIZ VARIABLES
// ===================================

let currentQuestion = 0;

let score = 0;

let timeLeft = 30;

let countdown;

let answered = false;


// ===================================
// 6. DISPLAY CATEGORY NAME
// ===================================

categoryName.textContent = selectedQuiz
    ? selectedQuiz.title + " Quiz"
    : "Mixed Quiz";


// ===================================
// 7. SHOW QUESTION
// ===================================

function showQuestion() {

    clearInterval(countdown);

    // Clear the previous answer message
    const messageElement = document.querySelector(".answer-message");

    if (messageElement) {
        messageElement.textContent = "";
    }

    answered = false;

    timeLeft = 30;

    timerElement.textContent = timeLeft;

    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "See Results"
            : "Next Question ➜";


    const current = questions[currentQuestion];


    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionText.textContent = current.question;


    // Remove previous options

    optionsContainer.innerHTML = "";


    // Create new options

    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "option";

        button.type = "button";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;


        // Save option answer

        button.dataset.answer = option;


        // Check answer on click

        button.addEventListener("click", function() {

            checkAnswer(button, option, current);

        });


        optionsContainer.appendChild(button);

    });


    startTimer();

}


// ===================================
// 8. CHECK ANSWER
// ===================================

function checkAnswer(selectedButton, selectedOption, current) {

    if (answered) {
        return;
    }

    answered = true;

    clearInterval(countdown);


    const allOptions =
        optionsContainer.querySelectorAll(".option");


    // Disable all options

    allOptions.forEach(button => {

        button.disabled = true;

    });


    // Check selected answer

    if (selectedOption === current.answer) {

        selectedButton.classList.add("correct");

        score++;

        showMessage("Correct Answer! 🎉");

    }

    else {

        selectedButton.classList.add("wrong");


        // Show correct answer in green

        allOptions.forEach(button => {

            if (button.dataset.answer === current.answer) {

                button.classList.add("correct");

            }

        });

        showMessage("Wrong Answer!");

    }


    nextButton.disabled = false;

}


// ===================================
// 9. SHOW ANSWER MESSAGE
// ===================================

function showMessage(message) {

    let messageElement =
        document.querySelector(".answer-message");


    if (!messageElement) {

        messageElement = document.createElement("p");

        messageElement.className = "answer-message";

        optionsContainer.after(messageElement);

    }


    messageElement.textContent = message;

}


// ===================================
// 10. START TIMER
// ===================================

function startTimer() {

    clearInterval(countdown);

    countdown = setInterval(function() {

        timeLeft--;

        timerElement.textContent = timeLeft;


        if (timeLeft <= 0) {

            clearInterval(countdown);

            timeUp();

        }

    }, 1000);

}


// ===================================
// 11. TIME UP
// ===================================

function timeUp() {

    if (answered) {
        return;
    }

    answered = true;


    const current = questions[currentQuestion];

    const allOptions =
        optionsContainer.querySelectorAll(".option");


    // Disable all options

    allOptions.forEach(button => {

        button.disabled = true;


        // Highlight correct answer

        if (button.dataset.answer === current.answer) {

            button.classList.add("correct");

        }

    });


    showMessage("Time is up! ⏰");

    nextButton.disabled = false;

}


// ===================================
// 12. NEXT QUESTION
// ===================================

nextButton.addEventListener("click", function() {

    if (nextButton.disabled) {
        return;
    }


    currentQuestion++;


    if (currentQuestion < questions.length) {

        showQuestion();

    }

    else {

        showResult();

    }

});


// ===================================
// 13. SHOW FINAL RESULT
// ===================================

function showResult() {

    clearInterval(countdown);


    // Hide quiz elements

    quizHeader.hidden = true;

    questionCard.hidden = true;

    nextButton.hidden = true;


    // Create result section

    const resultCard = document.createElement("div");

    resultCard.className = "result-card";

    resultCard.innerHTML = `
        <h2>🎉 Quiz Completed!</h2>

        <p>Your Score</p>

        <h1>${score} / ${questions.length}</h1>

        <p>Great effort! Keep learning and improving.</p>

        <button id="restart-btn" type="button">
            Restart Quiz ↻
        </button>
    `;


    quizContainer.appendChild(resultCard);


    // Restart button

    const restartButton =
        document.getElementById("restart-btn");


    restartButton.addEventListener("click", function() {

        currentQuestion = 0;

        score = 0;


        resultCard.remove();

        quizHeader.hidden = false;

        questionCard.hidden = false;

        nextButton.hidden = false;


        showQuestion();

    });

}


// ===================================
// 14. START FIRST QUESTION
// ===================================

showQuestion();
