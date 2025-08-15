     // Quiz data
     const quizData = [
        {
            question: "Siapa yang menemukan teori relativitas?",
            options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Stephen Hawking"],
            correct: 1
        },
        {
            question: "Apa nama ibu kota Brasil?",
            options: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"],
            correct: 2
        },
        {
            question: "Berapa jumlah kromosom normal pada manusia?",
            options: ["44", "46", "48", "50"],
            correct: 1
        },
        {
            question: "Siapa kaisar Romawi yang terkenal membakar Roma?",
            options: ["Julius Caesar", "Augustus", "Nero", "Caligula"],
            correct: 2
        },
        {
            question: "Apa rumus kimia untuk ozon?",
            options: ["O2", "O3", "CO2", "H2O"],
            correct: 1
        },
        {
            question: "Negara mana yang memiliki garis pantai terpanjang di dunia?",
            options: ["Rusia", "Australia", "Kanada", "Indonesia"],
            correct: 2
        },
        {
            question: "Siapa penulis novel '1984'?",
            options: ["Aldous Huxley", "Ray Bradbury", "George Orwell", "H.G. Wells"],
            correct: 2
        },
        {
            question: "Apa nama proses fotosintesis yang terjadi tanpa cahaya?",
            options: ["Respirasi", "Kemosintesis", "Fermentasi", "Glikolisis"],
            correct: 1
        },
        {
            question: "Tahun berapa Tembok Berlin runtuh?",
            options: ["1987", "1988", "1989", "1990"],
            correct: 2
        },
        {
            question: "Apa nama partikel subatomik yang tidak memiliki muatan listrik?",
            options: ["Proton", "Elektron", "Neutron", "Foton"],
            correct: 2
        }
    ];

// Game state
let currentQuestion = 0;
let score = 0;
let timer = 30;
let timerInterval;
let startTime;
let selectedAnswer = null;
let totalTimeTaken = 0;

// DOM elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');
const questionCounter = document.getElementById('questionCounter');
const timerDisplay = document.getElementById('timer');
const scoreDisplay = document.getElementById('scoreDisplay');
const progressBar = document.getElementById('progressBar');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const nextBtn = document.getElementById('nextBtn');

function startQuiz() {
    startScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    startTime = Date.now();
    loadQuestion();
    startTimer();
}

function loadQuestion() {
    const question = quizData[currentQuestion];
    questionText.textContent = question.question;
    questionCounter.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
    
    // Update progress bar
    const progress = ((currentQuestion) / quizData.length) * 100;
    progressBar.style.width = progress + '%';
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    selectedAnswer = null;
    nextBtn.style.display = 'none';
    
    // Create option buttons
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.onclick = () => selectOption(index, optionElement);
        optionsContainer.appendChild(optionElement);
    });
    
    // Reset timer
    timer = 30;
    timerDisplay.textContent = timer + 's';
}

function selectOption(index, element) {
    // Remove previous selections
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Mark current selection
    element.classList.add('selected');
    selectedAnswer = index;
    
    // Auto-submit after selection
    setTimeout(() => {
        submitAnswer();
    }, 500);
}

function submitAnswer() {
    clearInterval(timerInterval);
    
    const question = quizData[currentQuestion];
    const options = document.querySelectorAll('.option');
    
    // Disable all options
    options.forEach(option => {
        option.classList.add('disabled');
    });
    
    // Show correct answer
    options[question.correct].classList.add('correct');
    
    // Show incorrect answer if wrong
    if (selectedAnswer !== null && selectedAnswer !== question.correct) {
        options[selectedAnswer].classList.add('incorrect');
    } else if (selectedAnswer === question.correct) {
        score++;
        scoreDisplay.textContent = `Score: ${score}`;
    }
    
    // Show next button
    nextBtn.style.display = 'inline-block';
}

function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < quizData.length) {
        loadQuestion();
        startTimer();
    } else {
        endQuiz();
    }
}

function startTimer() {
    timerInterval = setInterval(() => {
        timer--;
        timerDisplay.textContent = timer + 's';
        
        if (timer <= 0) {
            submitAnswer();
        }
    }, 1000);
}

function endQuiz() {
    totalTimeTaken = Math.floor((Date.now() - startTime) / 1000);
    quizScreen.style.display = 'none';
    resultScreen.style.display = 'block';
    
    // Update final results
    document.getElementById('finalScore').textContent = `${score}/${quizData.length}`;
    document.getElementById('correctAnswers').textContent = score;
    document.getElementById('incorrectAnswers').textContent = quizData.length - score;
    document.getElementById('timeTaken').textContent = totalTimeTaken + 's';
    document.getElementById('accuracy').textContent = Math.round((score / quizData.length) * 100) + '%';
    
    // Set score message
    const percentage = (score / quizData.length) * 100;
    let message = '';
    
    if (percentage >= 90) {
        message = "Outstanding! You're a quiz master!";
        createCelebration();
    } else if (percentage >= 70) {
        message = "Great job! You really know your stuff!";
    } else if (percentage >= 50) {
        message = "Good effort! Keep learning and improving!";
    } else {
        message = "Don't give up! Practice makes perfect!";
    }
    
    document.getElementById('scoreMessage').textContent = message;
}

function createCelebration() {
    const celebration = document.createElement('div');
    celebration.className = 'celebration';
    document.body.appendChild(celebration);
    
    // Create confetti
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.backgroundColor = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'][Math.floor(Math.random() * 5)];
        celebration.appendChild(confetti);
    }
    
    // Remove celebration after animation
    setTimeout(() => {
        document.body.removeChild(celebration);
    }, 4000);
}

function restartQuiz() {
    // Reset game state
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    totalTimeTaken = 0;
    
    // Reset displays
    scoreDisplay.textContent = 'Score: 0';
    progressBar.style.width = '0%';
    
    // Show start screen
    resultScreen.style.display = 'none';
    startScreen.style.display = 'block';
    
    // Clear any running timers
    if (timerInterval) {
        clearInterval(timerInterval);
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (quizScreen.style.display === 'block') {
        if (e.key >= '1' && e.key <= '4') {
            const optionIndex = parseInt(e.key) - 1;
            const options = document.querySelectorAll('.option');
            if (options[optionIndex] && !options[optionIndex].classList.contains('disabled')) {
                selectOption(optionIndex, options[optionIndex]);
            }
        } else if (e.key === 'Enter' && nextBtn.style.display === 'inline-block') {
            nextQuestion();
        }
    }
});