// Bad words filter
const bannedWords = [
    'fuck', 'shit', 'asshole', 'bitch', 'bastard', 'damn', 'hell',
    'stupid', 'idiot', 'moron', 'dumb', 'retard', 'crap',
    'sex', 'porn', 'dick', 'cock', 'pussy', 'whore', 'slut',
    'naked', 'rape', 'kill', 'murder', 'die', 'dead',
    // Nepali bad words
    'randi', 'chikne', 'chikney', 'muji', 'madarchod', 'behenchod',
    'gadha', 'kukur', 'harami', 'lauda', 'lund', 'chutiya'
];

function filterBadWords(text) {
    let filteredText = text.toLowerCase();
    bannedWords.forEach(word => {
        const regex = new RegExp(word, 'gi');
        filteredText = filteredText.replace(regex, '****');
    });
    return filteredText;
}

// Quiz questions
const electionQuiz = [
    {
        question: "What is the minimum voting age in Nepal?",
        options: ["16 years", "18 years", "21 years", "25 years"],
        answer: 1,
        points: 10
    },
    {
        question: "How many levels of government elections are held in Nepal?",
        options: ["1 Level", "2 Levels", "3 Levels", "4 Levels"],
        answer: 2,
        points: 10
    },
    {
        question: "What must you bring to vote?",
        options: ["Mobile Phone", "Citizenship Certificate", "Driving License", "School ID"],
        answer: 1,
        points: 10
    },
    {
        question: "Which is NOT allowed in voting booth?",
        options: ["Taking photos", "Marking ballot", "Asking for help", "Both 1 & 3"],
        answer: 3,
        points: 15
    },
    {
        question: "What does FPTP stand for?",
        options: ["First People To Poll", "First Past The Post", "Federal Plan", "Fair Process"],
        answer: 1,
        points: 15
    },
    {
        question: "How many provinces in Nepal?",
        options: ["5", "6", "7", "8"],
        answer: 2,
        points: 10
    },
    {
        question: "Term length for House of Representatives?",
        options: ["4 years", "5 years", "6 years", "7 years"],
        answer: 1,
        points: 15
    },
    {
        question: "When was current constitution made?",
        options: ["2007", "2012", "2015", "2018"],
        answer: 2,
        points: 15
    },
    {
        question: "Who conducts elections?",
        options: ["Supreme Court", "Election Commission", "Prime Minister", "Ministry"],
        answer: 1,
        points: 10
    },
    {
        question: "What marks voter's finger?",
        options: ["Blue ink", "Red ink", "Black ink", "Indelible ink"],
        answer: 3,
        points: 10
    },
    {
        question: "Members in National Assembly?",
        options: ["59", "110", "275", "334"],
        answer: 0,
        points: 20
    },
    {
        question: "Reserved seat categories?",
        options: ["Women", "Dalit", "Indigenous", "All of above"],
        answer: 3,
        points: 15
    },
    {
        question: "Seats reserved for women?",
        options: ["25%", "33%", "40%", "50%"],
        answer: 1,
        points: 15
    },
    {
        question: "Head of state in Nepal?",
        options: ["Prime Minister", "President", "King", "Chief Justice"],
        answer: 1,
        points: 10
    },
    {
        question: "Voting time on election day?",
        options: ["6 AM - 4 PM", "7 AM - 5 PM", "8 AM - 6 PM", "9 AM - 7 PM"],
        answer: 1,
        points: 10
    },
    {
        question: "Not an election symbol?",
        options: ["Tree", "Sun", "Elephant", "Lotus"],
        answer: 3,
        points: 20
    },
    {
        question: "Nepal became republic in?",
        options: ["2006", "2008", "2010", "2015"],
        answer: 1,
        points: 20
    },
    {
        question: "Minimum age for Prime Minister?",
        options: ["25 years", "30 years", "35 years", "No limit"],
        answer: 0,
        points: 15
    }
];

// Quiz variables
let selectedQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let timer;
let timeLeft = 15;
let totalTimeUsed = 0;
let quizActive = false;
let totalScore = 0;

// Get DOM elements
const startScreen = document.getElementById('startScreen');
const questionScreen = document.getElementById('questionScreen');
const resultsScreen = document.getElementById('resultsScreen');
const startQuizBtn = document.getElementById('startQuizBtn');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const currentQuestionEl = document.getElementById('currentQuestion');
const timeLeftEl = document.getElementById('timeLeft');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitQuizBtn = document.getElementById('submitQuizBtn');
const scorePercentEl = document.getElementById('scorePercent');
const correctCountEl = document.getElementById('correctCount');
const wrongCountEl = document.getElementById('wrongCount');
const timeUsedEl = document.getElementById('timeUsed');
const resultMessageEl = document.getElementById('resultMessage');
const restartQuizBtn = document.getElementById('restartQuizBtn');

// Initialize quiz
function initQuiz() {
    startQuizBtn.addEventListener('click', startQuiz);
    prevBtn.addEventListener('click', showPreviousQuestion);
    nextBtn.addEventListener('click', showNextQuestion);
    submitQuizBtn.addEventListener('click', showResults);
    restartQuizBtn.addEventListener('click', restartQuiz);
    
    showScreen('startScreen');
}

// Show different screens
function showScreen(screenName) {
    startScreen.classList.remove('active');
    questionScreen.classList.remove('active');
    resultsScreen.classList.remove('active');
    
    document.getElementById(screenName).classList.add('active');
}

// Start quiz
function startQuiz() {
    // Get 5 random questions
    const shuffled = [...electionQuiz].sort(() => 0.5 - Math.random());
    selectedQuestions = shuffled.slice(0, 5);
    
    // Reset variables
    currentQuestionIndex = 0;
    userAnswers = new Array(5).fill(null);
    timeLeft = 15;
    totalTimeUsed = 0;
    totalScore = 0;
    quizActive = true;
    
    // Show question screen
    showScreen('questionScreen');
    loadQuestion();
    startTimer();
}

// Load current question
function loadQuestion() {
    const question = selectedQuestions[currentQuestionIndex];
    
    // Display question
    questionText.textContent = question.question;
    currentQuestionEl.textContent = currentQuestionIndex + 1;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Add new options
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
        
        // Mark if selected
        if (userAnswers[currentQuestionIndex] === index) {
            optionElement.classList.add('selected');
        }
        
        // Add click event
        optionElement.addEventListener('click', () => selectOption(index));
        
        optionsContainer.appendChild(optionElement);
    });
    
    // Update button states
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = currentQuestionIndex === selectedQuestions.length - 1;
    
    // Reset timer
    resetTimer();
}

// Select an option
function selectOption(optionIndex) {
    if (!quizActive) return;
    
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // Update UI
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        option.classList.remove('selected');
        if (index === optionIndex) {
            option.classList.add('selected');
        }
    });
}

// Timer functions
function startTimer() {
    clearInterval(timer);
    updateTimerDisplay();
    
    timer = setInterval(() => {
        timeLeft--;
        totalTimeUsed++;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            
            // Auto move to next or finish
            if (currentQuestionIndex < selectedQuestions.length - 1) {
                showNextQuestion();
            } else {
                showResults();
            }
        }
    }, 1000);
}

function resetTimer() {
    timeLeft = 15;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    timeLeftEl.textContent = timeLeft;
    
    // Warning for low time
    if (timeLeft <= 5) {
        timeLeftEl.style.color = '#e63946';
    } else {
        timeLeftEl.style.color = '';
    }
}

// Navigation
function showPreviousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

function showNextQuestion() {
    if (currentQuestionIndex < selectedQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
        startTimer();
    }
}

// Show results
function showResults() {
    quizActive = false;
    clearInterval(timer);
    
    // Calculate score
    let correct = 0;
    let wrong = 0;
    
    selectedQuestions.forEach((question, index) => {
        if (userAnswers[index] === question.answer) {
            correct++;
            totalScore += question.points;
        } else if (userAnswers[index] !== null) {
            wrong++;
        }
    });
    
    const percentage = Math.round((correct / selectedQuestions.length) * 100);
    
    // Update display
    scorePercentEl.textContent = `${percentage}%`;
    correctCountEl.textContent = correct;
    wrongCountEl.textContent = wrong;
    timeUsedEl.textContent = `${totalTimeUsed}s`;
    
    // Show message
    let message = '';
    if (percentage >= 90) {
        message = "Excellent! You're a true expert! 🎓";
    } else if (percentage >= 70) {
        message = "Great job! You know Nepal's elections well! 👍";
    } else if (percentage >= 50) {
        message = "Good effort! Keep learning about elections! 📚";
    } else {
        message = "Keep trying! Review the voting guide and try again! 💪";
    }
    
    resultMessageEl.textContent = message;
    
    // Ask for name with nice alert
    setTimeout(() => {
        showNameInput(totalScore);
    }, 500);
    
    // Show results screen
    showScreen('resultsScreen');
}

// Name input dialog
function showNameInput(score) {
    const nameDialog = document.createElement('div');
    nameDialog.className = 'name-dialog';
    nameDialog.innerHTML = `
        <div class="dialog-content">
            <h3><i class="fas fa-trophy"></i> Great Score: ${score} points!</h3>
            <p>Enter your name for the scoreboard:</p>
            <input type="text" id="playerName" placeholder="Your Name" maxlength="20">
            <div class="dialog-buttons">
                <button id="saveScoreBtn" class="dialog-btn save">Save Score</button>
                <button id="skipBtn" class="dialog-btn skip">Skip</button>
            </div>
            <p class="warning"><i class="fas fa-exclamation-triangle"></i> Please use appropriate language</p>
        </div>
    `;
    
    document.body.appendChild(nameDialog);
    
    // Focus on input
    setTimeout(() => {
        document.getElementById('playerName').focus();
    }, 100);
    
    // Save score button
    document.getElementById('saveScoreBtn').addEventListener('click', function() {
        const playerName = document.getElementById('playerName').value.trim();
        
        if (playerName) {
            // Check for bad words
            const filteredName = filterBadWords(playerName);
            
            if (filteredName.includes('****')) {
                alert("Please use appropriate language in your name.");
                return;
            }
            
            // Save to localStorage
            saveScore(filteredName, score);
            nameDialog.remove();
            
            // Show confirmation
            showToast("Score saved successfully!");
        } else {
            alert("Please enter your name.");
        }
    });
    
    // Skip button
    document.getElementById('skipBtn').addEventListener('click', function() {
        nameDialog.remove();
    });
    
    // Close on outside click
    nameDialog.addEventListener('click', function(e) {
        if (e.target === nameDialog) {
            nameDialog.remove();
        }
    });
}

// Save score to localStorage
function saveScore(name, score) {
    let scores = JSON.parse(localStorage.getItem('electionQuizScores')) || [];
    scores.push({
        name: name,
        score: score,
        date: new Date().toLocaleDateString(),
        time: totalTimeUsed
    });
    
    // Keep only top 10 scores
    scores.sort((a, b) => b.score - a.score);
    scores = scores.slice(0, 10);
    
    localStorage.setItem('electionQuizScores', JSON.stringify(scores));
}

// Toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }, 100);
}

// Restart quiz
function restartQuiz() {
    showScreen('startScreen');
    timeLeftEl.style.color = '';
}

// Start everything
document.addEventListener('DOMContentLoaded', initQuiz);

// Add styles for dialog and toast
const style = document.createElement('style');
style.textContent = `
    .name-dialog {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    }
    
    .dialog-content {
        background: white;
        padding: 30px;
        border-radius: 10px;
        max-width: 400px;
        width: 90%;
        text-align: center;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    }
    
    .dialog-content h3 {
        color: #2a9d8f;
        margin-bottom: 15px;
    }
    
    .dialog-content input {
        width: 100%;
        padding: 12px;
        margin: 15px 0;
        border: 2px solid #ddd;
        border-radius: 5px;
        font-size: 1rem;
    }
    
    .dialog-content input:focus {
        border-color: #2a9d8f;
        outline: none;
    }
    
    .dialog-buttons {
        display: flex;
        gap: 10px;
        margin-top: 20px;
    }
    
    .dialog-btn {
        flex: 1;
        padding: 12px;
        border: none;
        border-radius: 5px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s;
    }
    
    .dialog-btn.save {
        background: #2a9d8f;
        color: white;
    }
    
    .dialog-btn.save:hover {
        background: #45b7aa;
    }
    
    .dialog-btn.skip {
        background: #f1f2f6;
        color: #666;
    }
    
    .dialog-btn.skip:hover {
        background: #dfe4ea;
    }
    
    .warning {
        color: #e63946;
        font-size: 0.9rem;
        margin-top: 15px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
    }
    
    .toast {
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: #2a9d8f;
        color: white;
        padding: 15px 30px;
        border-radius: 5px;
        box-shadow: 0 3px 10px rgba(0,0,0,0.2);
        transition: transform 0.3s ease;
        z-index: 10001;
    }
    
    .toast.show {
        transform: translateX(-50%) translateY(0);
    }
`;
document.head.appendChild(style);