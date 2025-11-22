function Statistics({ globalStats, setGlobalStats }) {
  const successRate = globalStats.totalQuestions > 0
    ? Math.round((globalStats.correctAnswers / globalStats.totalQuestions) * 100)
    : 0;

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

  const exportStats = () => {
    const dataStr = JSON.stringify(globalStats, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `interview-coach-stats-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const resetStats = () => {
    if (confirm('¿Estás seguro de que quieres reiniciar todas tus estadísticas? Esta acción no se puede deshacer.')) {
      setGlobalStats({
        totalSessions: 0,
        totalQuestions: 0,
        correctAnswers: 0,
        incorrectAnswers: 0,
        bestStreak: 0,
        currentStreak: 0,
        byCategory: {},
        byDifficulty: {}
      });
      alert('Estadísticas reiniciadas correctamente');
    }
  };

  return (
    <section id="stats" className="section active">
      <h2>Tus Estadísticas</h2>

      <div className="stats-grid">
        <div className="stat-card-large">
          <h3>Resumen General</h3>
          <div className="stat-row">
            <span>Total de Prácticas:</span>
            <strong>{globalStats.totalSessions}</strong>
          </div>
          <div className="stat-row">
            <span>Total de Preguntas:</span>
            <strong>{globalStats.totalQuestions}</strong>
          </div>
          <div className="stat-row">
            <span>Respuestas Correctas:</span>
            <strong>{globalStats.correctAnswers}</strong>
          </div>
          <div className="stat-row">
            <span>Tasa de Aciertos:</span>
            <strong>{successRate}%</strong>
          </div>
          <div className="stat-row">
            <span>Mejor Racha:</span>
            <strong>{globalStats.bestStreak}</strong>
          </div>
        </div>

        <div className="stat-card-large">
          <h3>Rendimiento por Categoría</h3>
          <div id="category-stats">
            {Object.keys(globalStats.byCategory).length === 0 ? (
              <p className="no-data">No hay datos disponibles aún</p>
            ) : (
              Object.keys(globalStats.byCategory).map(cat => {
                const stats = globalStats.byCategory[cat];
                const percentage = stats.total > 0
                  ? Math.round((stats.correct / stats.total) * 100)
                  : 0;
                return (
                  <div key={cat} className="stat-row">
                    <span>{getCategoryLabel(cat)}:</span>
                    <strong>{percentage}% ({stats.correct}/{stats.total})</strong>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="stat-card-large">
          <h3>Rendimiento por Nivel</h3>
          <div id="difficulty-stats">
            {Object.keys(globalStats.byDifficulty).length === 0 ? (
              <p className="no-data">No hay datos disponibles aún</p>
            ) : (
              Object.keys(globalStats.byDifficulty).map(diff => {
                const stats = globalStats.byDifficulty[diff];
                const percentage = stats.total > 0
                  ? Math.round((stats.correct / stats.total) * 100)
                  : 0;
                return (
                  <div key={diff} className="stat-row">
                    <span>{getDifficultyLabel(diff)}:</span>
                    <strong>{percentage}% ({stats.correct}/{stats.total})</strong>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      <div className="stats-actions">
        <button className="btn-secondary" onClick={exportStats}>
          Exportar Estadísticas
        </button>
        <button className="btn-danger" onClick={resetStats}>
          Reiniciar Estadísticas
        </button>
      </div>
    </section>
  );
}

export default Statistics;
