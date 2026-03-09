// ========== GAME VARIABLES ==========
let score = 0;
let timeLeft = 60;
let timerInterval = null;
let gameActive = false;
let currentQuestion = {
    text: '5 + 3 = ?',
    answer: 8
};

// ========== NAVIGATION FUNCTION ==========
function showSection(sectionId) {
    // Hide all sections
    document.getElementById('cv').classList.remove('active');
    document.getElementById('portfolio').classList.remove('active');
    document.getElementById('game').classList.remove('active');
    
    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active class to clicked nav link
    const buttons = document.querySelectorAll('.nav-link');
    if (sectionId === 'cv') buttons[0].classList.add('active');
    if (sectionId === 'portfolio') buttons[1].classList.add('active');
    if (sectionId === 'game') buttons[2].classList.add('active');
    
    // If game section is shown, reset game
    if (sectionId === 'game') {
        resetGame();
    }
}

// ========== PHOTO UPLOAD FUNCTIONALITY ==========
function initPhotoUpload() {
    const uploadInput = document.getElementById('photoUpload');
    const profilePhoto = document.getElementById('profilePhoto');
    
    if (uploadInput) {
        uploadInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    profilePhoto.src = event.target.result;
                    // Save to localStorage so photo persists after refresh
                    localStorage.setItem('profilePhoto', event.target.result);
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Load saved photo from localStorage
    const savedPhoto = localStorage.getItem('profilePhoto');
    if (savedPhoto && profilePhoto) {
        profilePhoto.src = savedPhoto;
    }
}

// ========== GAME FUNCTIONS ==========
function generateQuestion() {
    const operators = [
        { symbol: '+', func: (a, b) => a + b },
        { symbol: '-', func: (a, b) => a - b },
        { symbol: '×', func: (a, b) => a * b }
    ];
    
    const operator = operators[Math.floor(Math.random() * operators.length)];
    
    let num1, num2;
    
    switch(operator.symbol) {
        case '+':
            num1 = Math.floor(Math.random() * 20) + 1;
            num2 = Math.floor(Math.random() * 20) + 1;
            break;
        case '-':
            num1 = Math.floor(Math.random() * 30) + 10;
            num2 = Math.floor(Math.random() * num1);
            break;
        case '×':
            num1 = Math.floor(Math.random() * 10) + 1;
            num2 = Math.floor(Math.random() * 10) + 1;
            break;
    }
    
    const answer = operator.func(num1, num2);
    
    currentQuestion = {
        text: `${num1} ${operator.symbol} ${num2} = ?`,
        answer: answer
    };
    
    document.getElementById('questionDisplay').textContent = currentQuestion.text;
}

function checkAnswer() {
    if (!gameActive) {
        showMessage('⏰ Game sudah selesai! Klik Reset untuk bermain lagi.', '#f8d7da');
        return;
    }
    
    const input = document.getElementById('answerInput');
    const userAnswer = parseInt(input.value);
    
    if (isNaN(userAnswer)) {
        showMessage('❌ Masukkan angka terlebih dahulu!', '#f8d7da');
        return;
    }
    
    if (userAnswer === currentQuestion.answer) {
        score += 10;
        showMessage('✅ Benar! +10 poin', '#d4edda');
    } else {
        score -= 5;
        showMessage(`❌ Salah! -5 poin. Jawaban: ${currentQuestion.answer}`, '#f8d7da');
    }
    
    // Update score display
    document.getElementById('scoreValue').textContent = score;
    
    // Clear input and generate new question
    input.value = '';
    generateQuestion();
    
    // Focus back on input
    input.focus();
}

function startTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timerValue').textContent = timeLeft;
        
        if (timeLeft <= 0) {
            timeLeft = 0;
            gameActive = false;
            clearInterval(timerInterval);
            document.getElementById('timerValue').textContent = '0';
            showMessage('⏰ Waktu habis! Game Over. Klik Reset untuk bermain lagi.', '#f8d7da');
            document.getElementById('answerInput').disabled = true;
        }
    }, 1000);
}

function resetGame() {
    // Reset variables
    score = 0;
    timeLeft = 60;
    gameActive = true;
    
    // Clear timer
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // Update displays
    document.getElementById('scoreValue').textContent = score;
    document.getElementById('timerValue').textContent = timeLeft;
    
    // Clear input
    const input = document.getElementById('answerInput');
    input.value = '';
    input.disabled = false;
    
    // Generate first question
    generateQuestion();
    
    // Show welcome message
    showMessage('🎮 Game dimulai! Selamat bermain!', '#d1ecf1');
    
    // Start timer
    startTimer();
    
    // Focus on input
    input.focus();
}

function showMessage(message, bgColor) {
    const messageDisplay = document.getElementById('messageDisplay');
    messageDisplay.textContent = message;
    messageDisplay.style.background = bgColor;
}

// ========== EVENT LISTENERS ==========
document.addEventListener('DOMContentLoaded', function() {
    // Initialize photo upload
    initPhotoUpload();
    
    // Initialize game
    generateQuestion();
    
    // Add enter key support
    const answerInput = document.getElementById('answerInput');
    if (answerInput) {
        answerInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                checkAnswer();
            }
        });
    }
    
    // Handle portfolio image errors
    const portfolioImages = document.querySelectorAll('.portfolio-img');
    portfolioImages.forEach(img => {
        img.addEventListener('error', function() {
            this.style.display = 'none';
            const fallback = this.parentElement.querySelector('.portfolio-img-fallback');
            if (fallback) {
                fallback.style.display = 'block';
            }
        });
    });
});
