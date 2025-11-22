import { useState, useEffect } from 'react';
import { studyContent } from '../data/study-content';

function Study({ navigateTo }) {
  const [activeCategory, setActiveCategory] = useState('frontend');

  useEffect(() => {
    renderStudyContent(activeCategory);
  }, [activeCategory]);

  const renderStudyContent = (category) => {
    const content = studyContent[category];
    if (!content) return;

    const container = document.getElementById(`study-${category}`);
    if (!container) return;

    let html = `
      <div class="study-intro">
        <div class="study-icon">${content.icon}</div>
        <h2>${content.title}</h2>
        <p class="study-description">${content.description}</p>
      </div>
    `;

    content.topics.forEach(topic => {
      html += `
        <div class="study-level-section">
          <div class="level-header">
            <h3>${topic.level}</h3>
            <span class="level-subtitle">${topic.title}</span>
          </div>
      `;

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
  };

  const categories = [
    { id: 'frontend', icon: '🎨', label: 'Frontend' },
    { id: 'backend', icon: '⚙️', label: 'Backend' },
    { id: 'database', icon: '💾', label: 'Bases de Datos' },
    { id: 'devops', icon: '🚀', label: 'DevOps' },
    { id: 'cloud', icon: '☁️', label: 'Cloud' },
    { id: 'ai', icon: '🤖', label: 'IA & ML' }
  ];

  return (
    <section id="study" className="section active">
      <div className="study-header">
        <h2>Material de Estudio</h2>
        <p>Prepárate con guías completas de cada área técnica antes de realizar las prácticas</p>
      </div>

      <div className="study-categories">
        <div className="study-category-selector">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`study-cat-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span className="icon">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        <div className="study-content-container">
          {categories.map(cat => (
            <div
              key={cat.id}
              id={`study-${cat.id}`}
              className={`study-content ${activeCategory === cat.id ? 'active' : ''}`}
            />
          ))}
        </div>

        <div className="study-actions">
          <button className="btn-primary" onClick={() => navigateTo('practice')}>
            Ir a Práctica
          </button>
        </div>
      </div>
    </section>
  );
}

export default Study;
