function Home({ globalStats, navigateTo }) {
  const avgScore = globalStats.totalQuestions > 0
    ? Math.round((globalStats.correctAnswers / globalStats.totalQuestions) * 100)
    : 0;

  const categories = [
    {
      id: 'frontend',
      icon: '🎨',
      title: 'Frontend',
      description: 'HTML, CSS, JavaScript, React, Vue'
    },
    {
      id: 'backend',
      icon: '⚙️',
      title: 'Backend',
      description: 'Node.js, Python, Java, APIs REST'
    },
    {
      id: 'database',
      icon: '💾',
      title: 'Bases de Datos',
      description: 'SQL, NoSQL, MongoDB, PostgreSQL'
    },
    {
      id: 'devops',
      icon: '🚀',
      title: 'DevOps',
      description: 'Docker, CI/CD, Kubernetes, Git'
    },
    {
      id: 'cloud',
      icon: '☁️',
      title: 'Cloud',
      description: 'AWS, Azure, GCP, Serverless'
    },
    {
      id: 'ai',
      icon: '🤖',
      title: 'IA & ML',
      description: 'Machine Learning, Deep Learning'
    }
  ];

  return (
    <section id="home" className="section active">
      <div className="welcome-card">
        <h2>Bienvenido a Interview Coach</h2>
        <p>Mejora tus habilidades técnicas practicando preguntas de entrevista en diferentes áreas y niveles de dificultad.</p>

        <div className="stats-overview">
          <div className="stat-card">
            <h3>{globalStats.totalQuestions}</h3>
            <p>Preguntas Respondidas</p>
          </div>
          <div className="stat-card">
            <h3>{avgScore}%</h3>
            <p>Promedio de Aciertos</p>
          </div>
          <div className="stat-card">
            <h3>{globalStats.currentStreak}</h3>
            <p>Racha Actual</p>
          </div>
        </div>

        <div className="cta-section">
          <h3>Áreas de Práctica Disponibles</h3>
          <div className="categories-grid">
            {categories.map(category => (
              <div
                key={category.id}
                className="category-card"
                onClick={() => navigateTo('practice')}
              >
                <span className="icon">{category.icon}</span>
                <h4>{category.title}</h4>
                <p>{category.description}</p>
              </div>
            ))}
          </div>
          <button className="btn-primary" onClick={() => navigateTo('practice')}>
            Comenzar Práctica
          </button>
        </div>
      </div>
    </section>
  );
}

export default Home;
