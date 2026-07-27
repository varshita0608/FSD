 const questionBank = {
      math: [
        { q: "What i", options: ["25", "27", "29", "30"], answer: 1 },
        { q: "What is the square root of 64?", options: ["6", "7", "8", "9"], answer: 2 },
        { q: "What is 7 multiplied by 8?", options: ["54", "56", "58", "60"], answer: 1 },
        { q: "What is 100 divided by 4?", options: ["20", "25", "30", "40"], answer: 1 },
        { q: "What is 15 - 8?", options: ["5", "6", "7", "8"], answer: 2 },
        { q: "What is 3 squared?", options: ["6", "9", "12", "15"], answer: 1 },
        { q: "What is 50% of 200?", options: ["50", "100", "150", "200"], answer: 1 },
        { q: "Solve for x: x + 5 = 12", options: ["5", "6", "7", "8"], answer: 2 },
        { q: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: 1 },
        { q: "What is 9 + 10?", options: ["18", "19", "20", "21"], answer: 1 }
      ],
      science: [
        { q: "What planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1 },
        { q: "What gas do plants absorb from the air?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], answer: 2 },
        { q: "What is the boiling point of water at sea level?", options: ["90°C", "100°C", "110°C", "120°C"], answer: 1 },
        { q: "Which element does 'O' represent on the periodic table?", options: ["Gold", "Oxygen", "Osmium", "Zinc"], answer: 1 },
        { q: "How many bones are in the adult human body?", options: ["206", "208", "210", "212"], answer: 0 },
        { q: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Platinum"], answer: 2 },
        { q: "Which organ pumps blood throughout the human body?", options: ["Lungs", "Brain", "Heart", "Liver"], answer: 2 },
        { q: "What force pulls objects toward the Earth?", options: ["Magnetism", "Gravity", "Friction", "Tension"], answer: 1 },
        { q: "What is the center of an atom called?", options: ["Electron", "Proton", "Nucleus", "Neutron"], answer: 2 },
        { q: "Which speed is fastest?", options: ["Speed of Light", "Speed of Sound", "Speed of Wind", "Speed of Orbit"], answer: 0 }
      ]
    };

    // --- State Variables ---
    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let timerInterval = null;
    let timeLeft = 20;

    // --- DOM Elements ---
    const loginCard = document.getElementById('login-card');
    const subjectCard = document.getElementById('subject-card');
    const quizCard = document.getElementById('quiz-card');
    const resultCard = document.getElementById('result-card');

    const loginForm = document.getElementById('login-form');
    const subjectForm = document.getElementById('subject-form');
    const quizForm = document.getElementById('quiz-form');

    const questionTracker = document.getElementById('question-tracker');
    const timerDisplay = document.getElementById('timer');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');

    const finalScore = document.getElementById('final-score');
    const resultMessage = document.getElementById('result-message');
    const restartBtn = document.getElementById('restart-btn');

    // --- Handlers ---

    // 1. Handle Login
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      loginCard.classList.add('hidden');
      subjectCard.classList.remove('hidden');
    });

    // 2. Handle Subject Selection
    subjectForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const selectedSubject = document.getElementById('subject').value;
      
      if (!selectedSubject) return;

      currentQuestions = questionBank[selectedSubject];
      currentQuestionIndex = 0;
      score = 0;

      subjectCard.classList.add('hidden');
      quizCard.classList.remove('hidden');

      loadQuestion();
    });

    // 3. Load & Render Question
    function loadQuestion() {
      clearInterval(timerInterval);
      timeLeft = 20;
      updateTimerDisplay();

      const qData = currentQuestions[currentQuestionIndex];
      questionTracker.textContent = `Question ${currentQuestionIndex + 1}/10`;
      questionText.textContent = qData.q;

      // Populate options
      optionsContainer.innerHTML = '';
      qData.options.forEach((opt, idx) => {
        const label = document.createElement('label');
        label.className = 'option-item';
        label.innerHTML = `
          <input type="radio" name="option" value="${idx}">
          <span>${opt}</span>
        `;
        optionsContainer.appendChild(label);
      });

      // Start countdown
      timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
          clearInterval(timerInterval);
          // Timeout: no mark awarded, skip directly to next question
          nextQuestion();
        }
      }, 1000);
    }

    function updateTimerDisplay() {
      timerDisplay.textContent = `Time: ${timeLeft}s`;
    }

    // 4. Handle Question Submission
    quizForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearInterval(timerInterval);

      const selectedOption = document.querySelector('input[name="option"]:checked');
      
      if (selectedOption) {
        const chosenAnswer = parseInt(selectedOption.value, 10);
        if (chosenAnswer === currentQuestions[currentQuestionIndex].answer) {
          score++;
        }
      }

      nextQuestion();
    });

    // 5. Advance to next question or show results
    function nextQuestion() {
      currentQuestionIndex++;
      if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
      } else {
        showResults();
      }
    }

    // 6. Show Results
    function showResults() {
      quizCard.classList.add('hidden');
      resultCard.classList.remove('hidden');

      finalScore.textContent = `${score} / 10`;

      if (score < 5) {
        resultMessage.textContent = "Improvement Needed";
      } else if (score >= 5 && score <= 7) {
        resultMessage.textContent = "Good Effort";
      } else {
        resultMessage.textContent = "Nice Progress";
      }
    }

    // 7. Restart Quiz
    restartBtn.addEventListener('click', () => {
      resultCard.classList.add('hidden');
      subjectCard.classList.remove('hidden');
      document.getElementById('subject').value = "";
    });