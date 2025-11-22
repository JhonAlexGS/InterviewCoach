function Results({ currentQuiz, resetPractice, navigateTo }) {
  const score = Math.round((currentQuiz.correctCount / currentQuiz.questions.length) * 100);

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

  return (
    <div className="results-container">
      <h2>Resultados de la Práctica</h2>

      <div className="results-summary">
        <div className="result-card">
          <h3>{score}%</h3>
          <p>Puntuación Final</p>
        </div>
        <div className="result-card">
          <h3>{currentQuiz.correctCount}</h3>
          <p>Respuestas Correctas</p>
        </div>
        <div className="result-card">
          <h3>{currentQuiz.incorrectCount}</h3>
          <p>Respuestas Incorrectas</p>
        </div>
      </div>

      <div className={`performance-message ${messageClass}`}>
        {message}
      </div>

      <div className="results-actions">
        <button className="btn-primary" onClick={resetPractice}>
          Nueva Práctica
        </button>
        <button className="btn-secondary" onClick={() => navigateTo('stats')}>
          Ver Estadísticas
        </button>
      </div>
    </div>
  );
}

export default Results;
