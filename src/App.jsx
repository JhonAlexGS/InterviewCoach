import { useState, useEffect } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Study from './components/Study';
import Practice from './components/Practice';
import Statistics from './components/Statistics';
import Footer from './components/Footer';

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [globalStats, setGlobalStats] = useState({
    totalSessions: 0,
    totalQuestions: 0,
    correctAnswers: 0,
    incorrectAnswers: 0,
    bestStreak: 0,
    currentStreak: 0,
    byCategory: {},
    byDifficulty: {}
  });

  // Cargar estadísticas desde localStorage al montar
  useEffect(() => {
    const loadStats = () => {
      try {
        const saved = localStorage.getItem('interviewCoachStats');
        if (saved) {
          const loaded = JSON.parse(saved);
          setGlobalStats(prev => ({ ...prev, ...loaded }));
        }
      } catch (e) {
        console.error('Error al cargar estadísticas:', e);
      }
    };
    loadStats();
  }, []);

  // Guardar estadísticas en localStorage cuando cambien
  useEffect(() => {
    try {
      localStorage.setItem('interviewCoachStats', JSON.stringify(globalStats));
    } catch (e) {
      console.error('Error al guardar estadísticas:', e);
    }
  }, [globalStats]);

  const navigateTo = (section) => {
    setCurrentSection(section);
  };

  return (
    <div className="app">
      <Header />
      <Navigation currentSection={currentSection} navigateTo={navigateTo} />

      <main className="container">
        {currentSection === 'home' && (
          <Home globalStats={globalStats} navigateTo={navigateTo} />
        )}

        {currentSection === 'study' && (
          <Study navigateTo={navigateTo} />
        )}

        {currentSection === 'practice' && (
          <Practice
            globalStats={globalStats}
            setGlobalStats={setGlobalStats}
            navigateTo={navigateTo}
          />
        )}

        {currentSection === 'stats' && (
          <Statistics
            globalStats={globalStats}
            setGlobalStats={setGlobalStats}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
