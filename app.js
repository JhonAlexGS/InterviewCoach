// Estado de la aplicación
let currentQuiz = {
    category: '',
    difficulty: '',
    questions: [],
    currentIndex: 0,
    correctCount: 0,
    incorrectCount: 0,
    streak: 0,
    selectedAnswer: null
};

// Estadísticas globales
let globalStats = {
    totalSessions: 0,
    totalQuestions: 0,
    correctAnswers: 0,
    incorrectAnswers: 0,
    bestStreak: 0,
    currentStreak: 0,
    byCategory: {},
    byDifficulty: {}
};

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    loadStats();
    updateHomeStats();
    setupEventListeners();
    initializeStudySection();
});

// Event Listeners
function setupEventListeners() {
    // Navegación
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const section = e.target.dataset.section;
            navigateTo(section);
        });
    });

    // Click en categorías desde home
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const category = e.currentTarget.dataset.category;
            navigateTo('practice');
            document.getElementById('category-select').value = category;
        });
    });
}

// Navegación entre secciones
function navigateTo(sectionName) {
    // Actualizar navegación
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.section === sectionName) {
            btn.classList.add('active');
        }
    });

    // Actualizar secciones
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionName).classList.add('active');

    // Cargar datos específicos de la sección
    if (sectionName === 'stats') {
        displayStats();
    } else if (sectionName === 'study') {
        // La sección de estudio ya está cargada
    }
}

// Iniciar práctica
function startPractice() {
    const category = document.getElementById('category-select').value;
    const difficulty = document.getElementById('difficulty-select').value;
    const count = parseInt(document.getElementById('questions-count').value);

    // Generar preguntas
    currentQuiz.questions = generateQuestions(category, difficulty, count);
    currentQuiz.category = category;
    currentQuiz.difficulty = difficulty;
    currentQuiz.currentIndex = 0;
    currentQuiz.correctCount = 0;
    currentQuiz.incorrectCount = 0;
    currentQuiz.selectedAnswer = null;

    // Mostrar quiz
    document.querySelector('.practice-setup').style.display = 'none';
    document.querySelector('.quiz-container').style.display = 'block';
    document.querySelector('.results-container').style.display = 'none';

    // Mostrar primera pregunta
    displayQuestion();
}

// Generar preguntas según configuración
function generateQuestions(category, difficulty, count) {
    let questionPool = [];

    if (category === 'mixed') {
        // Mezclar todas las categorías
        Object.keys(questionsDatabase).forEach(cat => {
            if (difficulty === 'mixed') {
                Object.keys(questionsDatabase[cat]).forEach(diff => {
                    questionPool.push(...questionsDatabase[cat][diff].map(q => ({
                        ...q,
                        category: cat,
                        difficulty: diff
                    })));
                });
            } else {
                questionPool.push(...questionsDatabase[cat][difficulty].map(q => ({
                    ...q,
                    category: cat,
                    difficulty: difficulty
                })));
            }
        });
    } else {
        if (difficulty === 'mixed') {
            Object.keys(questionsDatabase[category]).forEach(diff => {
                questionPool.push(...questionsDatabase[category][diff].map(q => ({
                    ...q,
                    category: category,
                    difficulty: diff
                })));
            });
        } else {
            questionPool = questionsDatabase[category][difficulty].map(q => ({
                ...q,
                category: category,
                difficulty: difficulty
            }));
        }
    }

    // Mezclar y seleccionar
    return shuffleArray(questionPool).slice(0, Math.min(count, questionPool.length));
}

// Mostrar pregunta actual
function displayQuestion() {
    const question = currentQuiz.questions[currentQuiz.currentIndex];

    // Actualizar header
    document.getElementById('current-question').textContent = currentQuiz.currentIndex + 1;
    document.getElementById('total-questions').textContent = currentQuiz.questions.length;
    document.getElementById('current-category').textContent = getCategoryLabel(question.category);
    document.getElementById('current-difficulty').textContent = getDifficultyLabel(question.difficulty);
    document.getElementById('correct-count').textContent = currentQuiz.correctCount;
    document.getElementById('incorrect-count').textContent = currentQuiz.incorrectCount;

    // Actualizar barra de progreso
    const progress = ((currentQuiz.currentIndex) / currentQuiz.questions.length) * 100;
    document.getElementById('quiz-progress').style.width = progress + '%';

    // Mostrar pregunta
    document.getElementById('question-text').textContent = question.question;

    // Mostrar opciones
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.dataset.index = index;
        optionDiv.textContent = option;
        optionDiv.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionDiv);
    });

    // Reset estado
    currentQuiz.selectedAnswer = null;
    document.getElementById('feedback').style.display = 'none';
    document.getElementById('submit-btn').style.display = 'inline-block';
    document.getElementById('next-btn').style.display = 'none';
}

// Seleccionar opción
function selectOption(index) {
    // Remover selección previa
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });

    // Seleccionar nueva opción
    document.querySelectorAll('.option')[index].classList.add('selected');
    currentQuiz.selectedAnswer = index;
}

// Enviar respuesta
function submitAnswer() {
    if (currentQuiz.selectedAnswer === null) {
        alert('Por favor selecciona una respuesta');
        return;
    }

    const question = currentQuiz.questions[currentQuiz.currentIndex];
    const isCorrect = currentQuiz.selectedAnswer === question.correct;

    // Actualizar contadores
    if (isCorrect) {
        currentQuiz.correctCount++;
        currentQuiz.streak++;
        globalStats.currentStreak++;
        if (globalStats.currentStreak > globalStats.bestStreak) {
            globalStats.bestStreak = globalStats.currentStreak;
        }
    } else {
        currentQuiz.incorrectCount++;
        currentQuiz.streak = 0;
        globalStats.currentStreak = 0;
    }

    // Mostrar feedback visual
    document.querySelectorAll('.option').forEach((opt, index) => {
        opt.style.pointerEvents = 'none';
        if (index === question.correct) {
            opt.classList.add('correct');
        } else if (index === currentQuiz.selectedAnswer && !isCorrect) {
            opt.classList.add('incorrect');
        }
    });

    // Mostrar feedback textual
    const feedback = document.getElementById('feedback');
    const feedbackText = document.getElementById('feedback-text');
    const explanation = document.getElementById('explanation');

    feedbackText.textContent = isCorrect ?
        '¡Correcto! Excelente respuesta.' :
        'Incorrecto. La respuesta correcta es: ' + question.options[question.correct];
    feedbackText.className = isCorrect ? 'correct-feedback' : 'incorrect-feedback';
    explanation.textContent = question.explanation;
    feedback.style.display = 'block';

    // Cambiar botones
    document.getElementById('submit-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'inline-block';
}

// Siguiente pregunta
function nextQuestion() {
    currentQuiz.currentIndex++;

    if (currentQuiz.currentIndex < currentQuiz.questions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

// Mostrar resultados
function showResults() {
    // Actualizar estadísticas globales
    globalStats.totalSessions++;
    globalStats.totalQuestions += currentQuiz.questions.length;
    globalStats.correctAnswers += currentQuiz.correctCount;
    globalStats.incorrectAnswers += currentQuiz.incorrectCount;

    // Actualizar por categoría
    currentQuiz.questions.forEach((q, index) => {
        if (!globalStats.byCategory[q.category]) {
            globalStats.byCategory[q.category] = {
                total: 0,
                correct: 0
            };
        }
        globalStats.byCategory[q.category].total++;
        if (index < currentQuiz.correctCount + currentQuiz.incorrectCount) {
            const wasCorrect = index < currentQuiz.correctCount;
            if (wasCorrect) {
                globalStats.byCategory[q.category].correct++;
            }
        }
    });

    // Actualizar por dificultad
    currentQuiz.questions.forEach((q, index) => {
        if (!globalStats.byDifficulty[q.difficulty]) {
            globalStats.byDifficulty[q.difficulty] = {
                total: 0,
                correct: 0
            };
        }
        globalStats.byDifficulty[q.difficulty].total++;
        if (index < currentQuiz.correctCount + currentQuiz.incorrectCount) {
            const wasCorrect = index < currentQuiz.correctCount;
            if (wasCorrect) {
                globalStats.byDifficulty[q.difficulty].correct++;
            }
        }
    });

    saveStats();

    // Calcular puntuación
    const score = Math.round((currentQuiz.correctCount / currentQuiz.questions.length) * 100);

    // Mostrar resultados
    document.querySelector('.quiz-container').style.display = 'none';
    document.querySelector('.results-container').style.display = 'block';

    document.getElementById('final-score').textContent = score + '%';
    document.getElementById('final-correct').textContent = currentQuiz.correctCount;
    document.getElementById('final-incorrect').textContent = currentQuiz.incorrectCount;

    // Mensaje de rendimiento
    const performanceMessage = document.getElementById('performance-message');
    let message = '';
    let messageClass = '';

    if (score >= 90) {
        message = '¡Excelente trabajo! Dominas muy bien este tema.';
        messageClass = 'excellent';
    } else if (score >= 70) {
        message = '¡Buen trabajo! Tienes un sólido entendimiento del tema.';
        messageClass = 'good';
    } else if (score >= 50) {
        message = 'Vas por buen camino. Sigue practicando para mejorar.';
        messageClass = 'average';
    } else {
        message = 'Necesitas más práctica en este tema. ¡No te rindas!';
        messageClass = 'needs-improvement';
    }

    performanceMessage.textContent = message;
    performanceMessage.className = 'performance-message ' + messageClass;

    updateHomeStats();
}

// Reset práctica
function resetPractice() {
    document.querySelector('.practice-setup').style.display = 'block';
    document.querySelector('.quiz-container').style.display = 'none';
    document.querySelector('.results-container').style.display = 'none';
}

// Actualizar estadísticas en home
function updateHomeStats() {
    document.getElementById('total-answered').textContent = globalStats.totalQuestions;

    const avgScore = globalStats.totalQuestions > 0 ?
        Math.round((globalStats.correctAnswers / globalStats.totalQuestions) * 100) : 0;
    document.getElementById('avg-score').textContent = avgScore + '%';

    document.getElementById('current-streak').textContent = globalStats.currentStreak;
}

// Mostrar estadísticas detalladas
function displayStats() {
    document.getElementById('stat-total-sessions').textContent = globalStats.totalSessions;
    document.getElementById('stat-total-questions').textContent = globalStats.totalQuestions;
    document.getElementById('stat-correct').textContent = globalStats.correctAnswers;

    const successRate = globalStats.totalQuestions > 0 ?
        Math.round((globalStats.correctAnswers / globalStats.totalQuestions) * 100) : 0;
    document.getElementById('stat-success-rate').textContent = successRate + '%';

    document.getElementById('stat-best-streak').textContent = globalStats.bestStreak;

    // Estadísticas por categoría
    const categoryStatsDiv = document.getElementById('category-stats');
    categoryStatsDiv.innerHTML = '';

    Object.keys(globalStats.byCategory).forEach(cat => {
        const stats = globalStats.byCategory[cat];
        const percentage = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;

        const statRow = document.createElement('div');
        statRow.className = 'stat-row';
        statRow.innerHTML = `
            <span>${getCategoryLabel(cat)}:</span>
            <strong>${percentage}% (${stats.correct}/${stats.total})</strong>
        `;
        categoryStatsDiv.appendChild(statRow);
    });

    if (Object.keys(globalStats.byCategory).length === 0) {
        categoryStatsDiv.innerHTML = '<p class="no-data">No hay datos disponibles aún</p>';
    }

    // Estadísticas por dificultad
    const difficultyStatsDiv = document.getElementById('difficulty-stats');
    difficultyStatsDiv.innerHTML = '';

    Object.keys(globalStats.byDifficulty).forEach(diff => {
        const stats = globalStats.byDifficulty[diff];
        const percentage = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;

        const statRow = document.createElement('div');
        statRow.className = 'stat-row';
        statRow.innerHTML = `
            <span>${getDifficultyLabel(diff)}:</span>
            <strong>${percentage}% (${stats.correct}/${stats.total})</strong>
        `;
        difficultyStatsDiv.appendChild(statRow);
    });

    if (Object.keys(globalStats.byDifficulty).length === 0) {
        difficultyStatsDiv.innerHTML = '<p class="no-data">No hay datos disponibles aún</p>';
    }
}

// Exportar estadísticas
function exportStats() {
    const dataStr = JSON.stringify(globalStats, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'interview-coach-stats-' + new Date().toISOString().split('T')[0] + '.json';
    link.click();

    URL.revokeObjectURL(url);
}

// Reiniciar estadísticas
function resetStats() {
    if (confirm('¿Estás seguro de que quieres reiniciar todas tus estadísticas? Esta acción no se puede deshacer.')) {
        globalStats = {
            totalSessions: 0,
            totalQuestions: 0,
            correctAnswers: 0,
            incorrectAnswers: 0,
            bestStreak: 0,
            currentStreak: 0,
            byCategory: {},
            byDifficulty: {}
        };
        saveStats();
        updateHomeStats();
        displayStats();
        alert('Estadísticas reiniciadas correctamente');
    }
}

// Guardar estadísticas en localStorage
function saveStats() {
    try {
        localStorage.setItem('interviewCoachStats', JSON.stringify(globalStats));
    } catch (e) {
        console.error('Error al guardar estadísticas:', e);
    }
}

// Cargar estadísticas desde localStorage
function loadStats() {
    try {
        const saved = localStorage.getItem('interviewCoachStats');
        if (saved) {
            const loaded = JSON.parse(saved);
            globalStats = {
                ...globalStats,
                ...loaded
            };
        }
    } catch (e) {
        console.error('Error al cargar estadísticas:', e);
    }
}

// Utilidades
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function getCategoryLabel(category) {
    const labels = {
        frontend: 'Frontend',
        backend: 'Backend',
        database: 'Bases de Datos',
        devops: 'DevOps',
        cloud: 'Cloud',
        ai: 'IA & ML'
    };
    return labels[category] || category;
}

function getDifficultyLabel(difficulty) {
    const labels = {
        junior: 'Junior',
        mid: 'Mid-Level',
        senior: 'Senior'
    };
    return labels[difficulty] || difficulty;
}

// ===== SECCIÓN DE ESTUDIO =====

// Inicializar sección de estudio
function initializeStudySection() {
    // Renderizar contenido inicial (frontend)
    renderStudyContent('frontend');

    // Event listeners para botones de categoría
    document.querySelectorAll('.study-cat-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.currentTarget.dataset.studyCategory;

            // Actualizar botón activo
            document.querySelectorAll('.study-cat-btn').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');

            // Mostrar contenido de la categoría
            renderStudyContent(category);
        });
    });
}

// Renderizar contenido de estudio para una categoría
function renderStudyContent(category) {
    const content = studyContent[category];
    const container = document.getElementById(`study-${category}`);

    if (!content || !container) return;

    let html = `
        <div class="study-intro">
            <div class="study-icon">${content.icon}</div>
            <h2>${content.title}</h2>
            <p class="study-description">${content.description}</p>
        </div>
    `;

    // Renderizar temas por nivel
    content.topics.forEach(topic => {
        html += `
            <div class="study-level-section">
                <div class="level-header">
                    <h3>${topic.level}</h3>
                    <span class="level-subtitle">${topic.title}</span>
                </div>
        `;

        // Renderizar secciones de cada tema
        topic.sections.forEach(section => {
            html += `
                <div class="study-topic">
                    <h4>${section.heading}</h4>
                    <div class="topic-content">
                        ${section.content}
                    </div>
                </div>
            `;
        });

        html += `</div>`;
    });

    // Recursos adicionales
    if (content.resources && content.resources.length > 0) {
        html += `
            <div class="study-resources">
                <h3>Recursos Adicionales</h3>
                <ul class="resources-list">
        `;

        content.resources.forEach(resource => {
            html += `
                <li>
                    <a href="${resource.url}" target="_blank" rel="noopener noreferrer">
                        ${resource.name} →
                    </a>
                </li>
            `;
        });

        html += `
                </ul>
            </div>
        `;
    }

    container.innerHTML = html;

    // Mostrar el contenido de esta categoría y ocultar los demás
    document.querySelectorAll('.study-content').forEach(content => {
        content.classList.remove('active');
    });
    container.classList.add('active');
}
