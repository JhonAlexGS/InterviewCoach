import { useState } from 'react';
import { questionsDatabase } from '../data/questions';
import PracticeSetup from './practice/PracticeSetup';
import Quiz from './practice/Quiz';
import Results from './practice/Results';

function Practice({ globalStats, setGlobalStats, navigateTo }) {
  const [quizState, setQuizState] = useState('setup'); // 'setup', 'quiz', 'results'
  const [currentQuiz, setCurrentQuiz] = useState({
    category: '',
    difficulty: '',
    questions: [],
    currentIndex: 0,
    correctCount: 0,
    incorrectCount: 0,
    selectedAnswer: null
  });

  const startPractice = (category, difficulty, count) => {
    const questions = generateQuestions(category, difficulty, count);
    setCurrentQuiz({
      category,
      difficulty,
      questions,
      currentIndex: 0,
      correctCount: 0,
      incorrectCount: 0,
      selectedAnswer: null
    });
    setQuizState('quiz');
  };

  const generateQuestions = (category, difficulty, count) => {
    let questionPool = [];

    if (category === 'mixed') {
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

    // Shuffle y seleccionar
    const shuffled = questionPool.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(count, questionPool.length));
  };

  const submitAnswer = (isCorrect) => {
    setCurrentQuiz(prev => ({
      ...prev,
      correctCount: isCorrect ? prev.correctCount + 1 : prev.correctCount,
      incorrectCount: !isCorrect ? prev.incorrectCount + 1 : prev.incorrectCount
    }));

    if (isCorrect) {
      setGlobalStats(prev => ({
        ...prev,
        currentStreak: prev.currentStreak + 1,
        bestStreak: Math.max(prev.bestStreak, prev.currentStreak + 1)
      }));
    } else {
      setGlobalStats(prev => ({
        ...prev,
        currentStreak: 0
      }));
    }
  };

  const nextQuestion = () => {
    if (currentQuiz.currentIndex < currentQuiz.questions.length - 1) {
      setCurrentQuiz(prev => ({
        ...prev,
        currentIndex: prev.currentIndex + 1,
        selectedAnswer: null
      }));
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    // Actualizar estadísticas globales
    setGlobalStats(prev => {
      const newStats = { ...prev };
      newStats.totalSessions++;
      newStats.totalQuestions += currentQuiz.questions.length;
      newStats.correctAnswers += currentQuiz.correctCount;
      newStats.incorrectAnswers += currentQuiz.incorrectCount;

      // Actualizar por categoría
      currentQuiz.questions.forEach((q, index) => {
        if (!newStats.byCategory[q.category]) {
          newStats.byCategory[q.category] = { total: 0, correct: 0 };
        }
        newStats.byCategory[q.category].total++;
        if (index < currentQuiz.correctCount) {
          newStats.byCategory[q.category].correct++;
        }
      });

      // Actualizar por dificultad
      currentQuiz.questions.forEach((q, index) => {
        if (!newStats.byDifficulty[q.difficulty]) {
          newStats.byDifficulty[q.difficulty] = { total: 0, correct: 0 };
        }
        newStats.byDifficulty[q.difficulty].total++;
        if (index < currentQuiz.correctCount) {
          newStats.byDifficulty[q.difficulty].correct++;
        }
      });

      return newStats;
    });

    setQuizState('results');
  };

  const resetPractice = () => {
    setQuizState('setup');
    setCurrentQuiz({
      category: '',
      difficulty: '',
      questions: [],
      currentIndex: 0,
      correctCount: 0,
      incorrectCount: 0,
      selectedAnswer: null
    });
  };

  return (
    <section id="practice" className="section active">
      {quizState === 'setup' && (
        <PracticeSetup onStart={startPractice} />
      )}

      {quizState === 'quiz' && (
        <Quiz
          currentQuiz={currentQuiz}
          setCurrentQuiz={setCurrentQuiz}
          submitAnswer={submitAnswer}
          nextQuestion={nextQuestion}
        />
      )}

      {quizState === 'results' && (
        <Results
          currentQuiz={currentQuiz}
          resetPractice={resetPractice}
          navigateTo={navigateTo}
        />
      )}
    </section>
  );
}

export default Practice;
