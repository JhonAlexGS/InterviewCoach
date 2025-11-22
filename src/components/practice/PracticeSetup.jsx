import { useState } from 'react';

function PracticeSetup({ onStart }) {
  const [category, setCategory] = useState('frontend');
  const [difficulty, setDifficulty] = useState('junior');
  const [questionsCount, setQuestionsCount] = useState(10);

  const handleStart = () => {
    onStart(category, difficulty, questionsCount);
  };

  return (
    <div className="practice-setup">
      <h2>Configurar Sesión de Práctica</h2>

      <div className="setup-form">
        <div className="form-group">
          <label>Selecciona una Categoría</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="database">Bases de Datos</option>
            <option value="devops">DevOps</option>
            <option value="cloud">Servicios Cloud</option>
            <option value="ai">IA & Machine Learning</option>
            <option value="mixed">Mixto (Todas las áreas)</option>
          </select>
        </div>

        <div className="form-group">
          <label>Nivel de Dificultad</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="junior">Junior (Básico)</option>
            <option value="mid">Mid-Level (Intermedio)</option>
            <option value="senior">Senior (Avanzado)</option>
            <option value="mixed">Mixto (Todos los niveles)</option>
          </select>
        </div>

        <div className="form-group">
          <label>Número de Preguntas</label>
          <select
            value={questionsCount}
            onChange={(e) => setQuestionsCount(Number(e.target.value))}
          >
            <option value="5">5 preguntas</option>
            <option value="10">10 preguntas</option>
            <option value="15">15 preguntas</option>
            <option value="20">20 preguntas</option>
          </select>
        </div>

        <button className="btn-primary" onClick={handleStart}>
          Iniciar Práctica
        </button>
      </div>
    </div>
  );
}

export default PracticeSetup;
