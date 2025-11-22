function Navigation({ currentSection, navigateTo }) {
  return (
    <nav className="main-nav">
      <div className="container">
        <button
          className={`nav-btn ${currentSection === 'home' ? 'active' : ''}`}
          onClick={() => navigateTo('home')}
        >
          Inicio
        </button>
        <button
          className={`nav-btn ${currentSection === 'study' ? 'active' : ''}`}
          onClick={() => navigateTo('study')}
        >
          Estudio
        </button>
        <button
          className={`nav-btn ${currentSection === 'practice' ? 'active' : ''}`}
          onClick={() => navigateTo('practice')}
        >
          Práctica
        </button>
        <button
          className={`nav-btn ${currentSection === 'stats' ? 'active' : ''}`}
          onClick={() => navigateTo('stats')}
        >
          Estadísticas
        </button>
      </div>
    </nav>
  );
}

export default Navigation;
