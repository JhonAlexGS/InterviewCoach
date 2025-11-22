import { useState } from 'react';

function Quiz({ currentQuiz, setCurrentQuiz, submitAnswer, nextQuestion }) {
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const question = currentQuiz.questions[currentQuiz.currentIndex];
  const progress = ((currentQuiz.currentIndex) / currentQuiz.questions.length) * 100;

  const getCategoryLabel = (cat) => {
    const labels = {
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Bases de Datos',
      devops: 'DevOps',
      cloud: 'Cloud',
      ai: 'IA & ML'
    };
    return labels[cat] || cat;
  };

  const getDifficultyLabel = (diff) => {
    const labels = {
      junior: 'Junior',
      mid: 'Mid-Level',
      senior: 'Senior'
    };
    return labels[diff] || diff;
  };

  const selectOption = (index) => {
    if (!showFeedback) {
      setCurrentQuiz(prev => ({ ...prev, selectedAnswer: index }));
    }
  };

  const handleSubmit = () => {
    if (currentQuiz.selectedAnswer === null) {
      alert('Por favor selecciona una respuesta');
      return;
    }

    const correct = currentQuiz.selectedAnswer === question.correct;
    setIsCorrect(correct);
    submitAnswer(correct);
    setShowFeedback(true);
  };

  const handleNext = () => {
    setShowFeedback(false);
    setIsCorrect(false);
    nextQuestion();
  };

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="quiz-info">
          <span className="question-counter">
            Pregunta {currentQuiz.currentIndex + 1} de {currentQuiz.questions.length}
          </span>
          <span className="category-badge">{getCategoryLabel(question.category)}</span>
          <span className="difficulty-badge">{getDifficultyLabel(question.difficulty)}</span>
        </div>
        <div className="quiz-score">
          Correctas: {currentQuiz.correctCount} | Incorrectas: {currentQuiz.incorrectCount}
        </div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="question-card">
        <h3>{question.question}</h3>

        <div className="options-container">
          {question.options.map((option, index) => (
            <div
              key={index}
              className={`option ${
                currentQuiz.selectedAnswer === index ? 'selected' : ''
              } ${
                showFeedback && index === question.correct ? 'correct' : ''
              } ${
                showFeedback && currentQuiz.selectedAnswer === index && !isCorrect ? 'incorrect' : ''
              }`}
              onClick={() => selectOption(index)}
              style={{ pointerEvents: showFeedback ? 'none' : 'auto' }}
            >
              {option}
            </div>
          ))}
        </div>

        {showFeedback && (
          <div className="feedback">
            <p className={isCorrect ? 'correct-feedback' : 'incorrect-feedback'}>
              {isCorrect
                ? '¡Correcto! Excelente respuesta.'
                : `Incorrecto. La respuesta correcta es: ${question.options[question.correct]}`
              }
            </p>
            <p className="explanation">{question.explanation}</p>
          </div>
        )}

        <div className="quiz-actions">
          {!showFeedback ? (
            <button className="btn-secondary" onClick={handleSubmit}>
              Enviar Respuesta
            </button>
          ) : (
            <button className="btn-primary" onClick={handleNext}>
              Siguiente Pregunta
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Quiz;
