# 💼 Interview Coach

> Prepárate para el éxito en tus entrevistas técnicas

Interview Coach es una aplicación web interactiva diseñada para ayudarte a prepararte para entrevistas técnicas en desarrollo de software. Ofrece material de estudio completo, práctica con preguntas reales, y un sistema de evaluación que rastrea tu progreso.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Características Principales

### 📚 Material de Estudio Completo

- **6 Áreas Técnicas:** Frontend, Backend, Bases de Datos, DevOps, Cloud, IA & ML
- **3 Niveles de Dificultad:** Junior, Mid-Level, Senior
- **Contenido Detallado:** Explicaciones teóricas, ejemplos de código, mejores prácticas
- **Recursos Externos:** Enlaces a documentación oficial y recursos de aprendizaje

### 🎯 Sistema de Práctica Interactivo

- **90+ Preguntas Reales** de entrevistas técnicas
- **Múltiples Categorías:** Practica por área específica o modo mixto
- **Feedback Inmediato:** Respuestas correctas e incorrectas con explicaciones
- **Personalizable:** Elige categoría, dificultad y número de preguntas

### 📊 Seguimiento de Progreso

- **LocalStorage:** Tus estadísticas se guardan automáticamente
- **Métricas Detalladas:**
  - Total de preguntas respondidas
  - Tasa de aciertos global
  - Rendimiento por categoría
  - Rendimiento por nivel de dificultad
  - Sistema de rachas (streak)
- **Exportación de Datos:** Descarga tus estadísticas en formato JSON

## 🚀 Comenzar

### Requisitos Previos

- Node.js 16.x o superior
- npm o yarn
- Un navegador web moderno (Chrome, Firefox, Safari, Edge)

### Instalación

1. **Clona el repositorio:**
```bash
git clone https://github.com/tuusuario/InterviewCoach.git
cd InterviewCoach
```

2. **Instala las dependencias:**
```bash
npm install
```

3. **Inicia el servidor de desarrollo:**
```bash
npm run dev
```

4. **Accede en tu navegador:**
```
http://localhost:5173
```

### Construcción para Producción

Para crear una versión optimizada para producción:

```bash
npm run build
```

Los archivos se generarán en la carpeta `dist/`. Para previsualizar la versión de producción:

```bash
npm run preview
```

## 📖 Guía de Uso

### 1. Sección de Inicio

Al abrir la aplicación verás:
- Resumen de tus estadísticas actuales
- Vista de todas las áreas de práctica disponibles
- Acceso rápido para comenzar a practicar

### 2. Sección de Estudio

**Cómo usar:**
1. Navega a la pestaña "Estudio"
2. Selecciona una categoría técnica (Frontend, Backend, etc.)
3. Lee el material organizado por niveles:
   - **Junior:** Conceptos fundamentales
   - **Mid-Level:** Temas intermedios
   - **Senior:** Arquitecturas avanzadas
4. Revisa los ejemplos de código
5. Consulta los recursos externos para profundizar

**Áreas Disponibles:**
- 🎨 **Frontend:** HTML, CSS, JavaScript, React, DOM
- ⚙️ **Backend:** APIs REST, Node.js, Autenticación, Patrones
- 💾 **Bases de Datos:** SQL, NoSQL, Normalización, Índices
- 🚀 **DevOps:** Git, Docker, CI/CD, Kubernetes
- ☁️ **Cloud:** AWS, Azure, Serverless, Multi-Region
- 🤖 **IA & ML:** Machine Learning, Redes Neuronales, MLOps

### 3. Sección de Práctica

**Configurar tu sesión:**
1. Selecciona una categoría (o "Mixto" para todas)
2. Elige el nivel de dificultad
3. Define el número de preguntas (5, 10, 15, 20)
4. Haz clic en "Iniciar Práctica"

**Durante la práctica:**
- Lee cada pregunta cuidadosamente
- Selecciona una respuesta
- Haz clic en "Enviar Respuesta"
- Revisa el feedback y la explicación
- Continúa con la siguiente pregunta

**Resultados:**
- Al finalizar verás tu puntuación
- Mensaje de rendimiento personalizado
- Opción de comenzar nueva práctica o ver estadísticas

### 4. Sección de Estadísticas

**Métricas disponibles:**
- **Resumen General:**
  - Total de sesiones de práctica
  - Total de preguntas respondidas
  - Respuestas correctas/incorrectas
  - Tasa de aciertos global
  - Mejor racha de respuestas correctas

- **Por Categoría:**
  - Rendimiento individual en cada área técnica
  - Porcentaje de aciertos por categoría

- **Por Nivel:**
  - Rendimiento en Junior, Mid-Level, Senior
  - Identifica áreas de mejora

**Opciones:**
- **Exportar:** Descarga tus estadísticas en JSON
- **Reiniciar:** Borra todas las estadísticas (requiere confirmación)

## 🛠️ Tecnologías Utilizadas

- **React 18.2:** Biblioteca de UI con componentes funcionales
  - Hooks (useState, useEffect)
  - Props y gestión de estado
  - Arquitectura basada en componentes
- **Vite:** Build tool rápido y moderno
  - Hot Module Replacement (HMR)
  - Optimización de producción
  - Servidor de desarrollo ultrarrápido
- **CSS3:** Diseño responsive con tema oscuro azul
  - Variables CSS personalizadas
  - Flexbox y Grid Layout
  - Animaciones y transiciones
- **JavaScript ES6+:**
  - Arrow functions, destructuring, spread operator
  - LocalStorage API para persistencia
  - Async/await patterns

## 📁 Estructura del Proyecto

```
InterviewCoach/
│
├── public/                 # Archivos estáticos públicos
│
├── src/
│   ├── components/         # Componentes React
│   │   ├── practice/       # Componentes de práctica
│   │   │   ├── PracticeSetup.jsx   # Configuración de sesión
│   │   │   ├── Quiz.jsx            # Interfaz del quiz
│   │   │   └── Results.jsx         # Pantalla de resultados
│   │   ├── Header.jsx      # Encabezado de la app
│   │   ├── Navigation.jsx  # Barra de navegación
│   │   ├── Home.jsx        # Página de inicio
│   │   ├── Study.jsx       # Sección de estudio
│   │   ├── Practice.jsx    # Sección de práctica
│   │   └── Statistics.jsx  # Sección de estadísticas
│   │
│   ├── data/               # Datos de la aplicación
│   │   ├── questions.js    # Base de datos de preguntas
│   │   └── study-content.js # Contenido de estudio
│   │
│   ├── App.jsx             # Componente principal con estado global
│   ├── main.jsx            # Punto de entrada de React
│   └── index.css           # Estilos globales con tema azul oscuro
│
├── index.html              # HTML base para Vite
├── vite.config.js          # Configuración de Vite
├── package.json            # Dependencias y scripts
└── README.md               # Este archivo
```

## 🎨 Personalización

### Cambiar Colores del Tema

Edita las variables CSS en `src/index.css`:

```css
:root {
    --primary-color: #1e3a8a;      /* Azul oscuro principal */
    --primary-light: #3b82f6;       /* Azul claro */
    --accent-color: #60a5fa;        /* Color de acento */
    --bg-color: #0f172a;            /* Fondo principal */
    --card-bg: #1e293b;             /* Fondo de tarjetas */
    --text-primary: #f1f5f9;        /* Texto principal */
    /* ... más variables */
}
```

### Agregar Nuevas Preguntas

Edita `src/data/questions.js` siguiendo la estructura:

```javascript
{
    question: "¿Tu pregunta aquí?",
    options: [
        "Opción 1",
        "Opción 2",
        "Opción 3",
        "Opción 4"
    ],
    correct: 0, // Índice de la respuesta correcta (0-3)
    explanation: "Explicación detallada de la respuesta correcta"
}
```

### Agregar Contenido de Estudio

Edita `src/data/study-content.js` en la sección correspondiente:

```javascript
{
    heading: "Título del tema",
    content: `
        <p>Tu contenido aquí con HTML</p>
        <pre><code>// Código de ejemplo</code></pre>
    `
}
```

### Crear Nuevos Componentes

Para añadir nuevos componentes React:

1. Crea un archivo en `src/components/` (ej: `MiComponente.jsx`)
2. Implementa el componente funcional:

```javascript
function MiComponente({ props }) {
  return (
    <div>
      {/* Tu JSX aquí */}
    </div>
  );
}

export default MiComponente;
```

3. Importa y usa el componente en `App.jsx` o donde lo necesites

## 💾 Almacenamiento de Datos

La aplicación usa **LocalStorage** para guardar:
- Estadísticas de práctica
- Historial de sesiones
- Rachas de aciertos
- Rendimiento por categoría y nivel

**Nota:** Los datos se almacenan localmente en tu navegador. Si borras el caché del navegador, perderás tus estadísticas.

## 🔒 Privacidad

- **100% Local:** Todos los datos se guardan en tu navegador
- **Sin servidores:** No hay comunicación con servidores externos
- **Sin tracking:** No se recopila ninguna información personal
- **Open Source:** Código completamente transparente

## 🤝 Contribuir

Las contribuciones son bienvenidas! Si deseas mejorar Interview Coach:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Ideas para Contribuir

- Agregar más preguntas de práctica
- Expandir contenido de estudio
- Agregar nuevas categorías técnicas
- Mejorar la UI/UX
- Agregar modo de examen cronometrado
- Implementar sistema de logros/badges
- Agregar gráficos de progreso (con Chart.js o Recharts)
- Traducir a otros idiomas
- Implementar React Router para navegación con URLs
- Agregar tests con Jest y React Testing Library
- Mejorar accesibilidad (ARIA labels, navegación por teclado)

## 📝 Roadmap

- [x] Migración a React con Vite
- [x] Arquitectura basada en componentes
- [ ] Implementar React Router para URLs
- [ ] Modo de examen cronometrado
- [ ] Sistema de logros y badges
- [ ] Gráficos visuales de progreso (Recharts/Chart.js)
- [ ] Modo de práctica enfocada (preguntas falladas)
- [ ] Exportar/Importar progreso
- [ ] Temas de color adicionales (modo claro)
- [ ] Modo de estudio con flashcards
- [ ] Integración con APIs de contenido educativo
- [ ] Tests unitarios y de integración
- [ ] Versión PWA (Progressive Web App)
- [ ] Modo offline completo con Service Workers

## 🐛 Reportar Problemas

Si encuentras un bug o tienes una sugerencia:

1. Verifica si ya existe un issue similar
2. Crea un nuevo issue con:
   - Descripción clara del problema
   - Pasos para reproducirlo
   - Comportamiento esperado vs actual
   - Screenshots si es posible
   - Información del navegador

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Tu Nombre**
- GitHub: [@tuusuario](https://github.com/tuusuario)
- LinkedIn: [Tu Perfil](https://linkedin.com/in/tuperfil)

## 🙏 Agradecimientos

- Todas las fuentes de documentación oficial utilizadas
- La comunidad de desarrolladores que comparte conocimiento
- Todos los que contribuyen con feedback y mejoras

## 📞 Contacto

¿Preguntas o sugerencias?
- Abre un issue en GitHub
- Envía un email a: tu@email.com

---

⭐ Si este proyecto te ha sido útil, considera darle una estrella en GitHub!

**¡Buena suerte en tus entrevistas técnicas!** 🚀
