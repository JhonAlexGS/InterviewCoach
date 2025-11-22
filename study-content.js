// Contenido de estudio expandido para cada categoría
const studyContent = {
    frontend: {
        title: "Frontend Development",
        icon: "🎨",
        description: "Domina el desarrollo de interfaces de usuario modernas y reactivas",
        topics: [
            {
                level: "Junior",
                title: "Fundamentos de Frontend",
                sections: [
                    {
                        heading: "HTML - HyperText Markup Language",
                        content: `
                            <p><strong>¿Qué es HTML?</strong></p>
                            <p>HTML es el lenguaje de marcado estándar para crear páginas web. Define la estructura y el contenido de las páginas mediante etiquetas que el navegador interpreta para renderizar el contenido.</p>

                            <p><strong>Estructura Básica de un Documento HTML:</strong></p>
                            <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="es"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
    &lt;title&gt;Título de la Página&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;!-- Contenido aquí --&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

                            <p><strong>Etiquetas Semánticas Modernas (HTML5):</strong></p>
                            <ul>
                                <li><code>&lt;header&gt;</code>: Encabezado de la página o sección</li>
                                <li><code>&lt;nav&gt;</code>: Sección de navegación con enlaces principales</li>
                                <li><code>&lt;main&gt;</code>: Contenido principal del documento (único por página)</li>
                                <li><code>&lt;article&gt;</code>: Contenido independiente y auto-contenido</li>
                                <li><code>&lt;section&gt;</code>: Sección temática del documento</li>
                                <li><code>&lt;aside&gt;</code>: Contenido relacionado pero separado (sidebar)</li>
                                <li><code>&lt;footer&gt;</code>: Pie de página o sección</li>
                                <li><code>&lt;figure&gt;</code> y <code>&lt;figcaption&gt;</code>: Para imágenes con descripción</li>
                            </ul>

                            <p><strong>Formularios y Validación HTML5:</strong></p>
                            <pre><code>&lt;form action="/submit" method="POST"&gt;
  &lt;label for="email"&gt;Email:&lt;/label&gt;
  &lt;input type="email" id="email" name="email" required&gt;

  &lt;label for="age"&gt;Edad:&lt;/label&gt;
  &lt;input type="number" id="age" min="18" max="100"&gt;

  &lt;label for="website"&gt;Sitio Web:&lt;/label&gt;
  &lt;input type="url" id="website" pattern="https://.*"&gt;

  &lt;button type="submit"&gt;Enviar&lt;/button&gt;
&lt;/form&gt;</code></pre>

                            <p><strong>Atributos de Validación:</strong></p>
                            <ul>
                                <li><code>required</code>: Campo obligatorio</li>
                                <li><code>pattern</code>: Expresión regular para validación</li>
                                <li><code>min/max</code>: Valores mínimos y máximos</li>
                                <li><code>minlength/maxlength</code>: Longitud de texto</li>
                                <li><code>type</code>: email, url, number, tel, date, etc.</li>
                            </ul>

                            <p><strong>Accesibilidad (a11y):</strong></p>
                            <ul>
                                <li><strong>Alt text:</strong> Siempre incluir atributo <code>alt</code> en imágenes</li>
                                <li><strong>Labels:</strong> Asociar labels con inputs usando <code>for</code> e <code>id</code></li>
                                <li><strong>ARIA roles:</strong> <code>role="navigation"</code>, <code>role="main"</code>, etc.</li>
                                <li><strong>Headings jerárquicos:</strong> h1 → h2 → h3 (no saltar niveles)</li>
                                <li><strong>Landmark regions:</strong> Usar etiquetas semánticas para navegación por teclado</li>
                            </ul>

                            <p><strong>Meta Tags Importantes para SEO:</strong></p>
                            <pre><code>&lt;meta name="description" content="Descripción de la página"&gt;
&lt;meta name="keywords" content="palabra1, palabra2"&gt;
&lt;meta name="author" content="Tu Nombre"&gt;
&lt;meta property="og:title" content="Título para redes sociales"&gt;
&lt;meta property="og:image" content="url-imagen.jpg"&gt;
&lt;link rel="canonical" href="https://tupagina.com"&gt;</code></pre>
                        `
                    },
                    {
                        heading: "CSS - Cascading Style Sheets",
                        content: `
                            <p><strong>El Box Model en Detalle:</strong></p>
                            <p>El modelo de caja es fundamental en CSS. Cada elemento HTML es una caja rectangular compuesta por:</p>
                            <ul>
                                <li><strong>Content:</strong> El contenido real (texto, imagen, etc.)</li>
                                <li><strong>Padding:</strong> Espacio entre el contenido y el borde</li>
                                <li><strong>Border:</strong> Borde alrededor del padding</li>
                                <li><strong>Margin:</strong> Espacio exterior entre elementos</li>
                            </ul>
                            <pre><code>/* Box sizing moderno */
*, *::before, *::after {
  box-sizing: border-box; /* Padding y border incluidos en width */
}

.box {
  width: 300px;
  padding: 20px;
  border: 5px solid #333;
  margin: 10px;
  /* Ancho total: 300px (no 300 + 40 + 10) */
}</code></pre>

                            <p><strong>Especificidad en CSS (Cálculo de Prioridad):</strong></p>
                            <ul>
                                <li><strong>Inline styles:</strong> 1000 puntos (style="...")</li>
                                <li><strong>IDs:</strong> 100 puntos (#id)</li>
                                <li><strong>Classes, attributes, pseudo-classes:</strong> 10 puntos (.class, [type="text"], :hover)</li>
                                <li><strong>Elements y pseudo-elements:</strong> 1 punto (div, ::before)</li>
                                <li><strong>!important:</strong> Sobrescribe todo (usar solo como último recurso)</li>
                            </ul>
                            <pre><code>/* Especificidad: 0-0-1-1 = 11 */
div.container { }

/* Especificidad: 0-1-0-0 = 100 */
#header { }

/* Especificidad: 0-1-1-1 = 111 */
#header .nav a { }</code></pre>

                            <p><strong>Posicionamiento en CSS:</strong></p>
                            <pre><code>/* Static - Flujo normal del documento */
.static {
  position: static; /* Por defecto */
}

/* Relative - Relativo a su posición original */
.relative {
  position: relative;
  top: 10px; /* Se mueve 10px hacia abajo */
  left: 20px; /* Se mueve 20px a la derecha */
}

/* Absolute - Relativo al ancestro posicionado más cercano */
.absolute {
  position: absolute;
  top: 0;
  right: 0; /* Esquina superior derecha del contenedor */
}

/* Fixed - Relativo al viewport */
.fixed {
  position: fixed;
  bottom: 20px;
  right: 20px; /* Siempre visible en la pantalla */
}

/* Sticky - Híbrido entre relative y fixed */
.sticky {
  position: sticky;
  top: 0; /* Se queda fijo cuando llegas al top al hacer scroll */
}</code></pre>

                            <p><strong>Display y Visibility:</strong></p>
                            <pre><code>/* Display */
display: block;        /* Ocupa todo el ancho disponible */
display: inline;       /* Solo ocupa el espacio necesario */
display: inline-block; /* Combinación de ambos */
display: none;         /* Oculta y elimina del flujo */

/* Visibility */
visibility: hidden;    /* Oculta pero mantiene espacio */
visibility: visible;   /* Visible (por defecto) */</code></pre>

                            <p><strong>Unidades en CSS:</strong></p>
                            <ul>
                                <li><strong>Absolutas:</strong> px (píxeles), pt (puntos), cm, mm</li>
                                <li><strong>Relativas al viewport:</strong> vw (1% del ancho), vh (1% del alto), vmin, vmax</li>
                                <li><strong>Relativas a la fuente:</strong> em (relativo al padre), rem (relativo al root)</li>
                                <li><strong>Porcentajes:</strong> % (relativo al contenedor padre)</li>
                            </ul>
                        `
                    },
                    {
                        heading: "JavaScript Básico",
                        content: `
                            <p><strong>Variables: var, let, const</strong></p>
                            <pre><code>// VAR - Function scope, hoisting
function varExample() {
  console.log(x); // undefined (hoisting)
  var x = 5;
  if (true) {
    var x = 10; // Misma variable
  }
  console.log(x); // 10
}

// LET - Block scope
function letExample() {
  // console.log(y); // Error: cannot access before initialization
  let y = 5;
  if (true) {
    let y = 10; // Variable diferente
    console.log(y); // 10
  }
  console.log(y); // 5
}

// CONST - Block scope, no reasignable
const PI = 3.14159;
// PI = 3.14; // Error: assignment to constant

const obj = { name: "John" };
obj.name = "Jane"; // OK - El objeto es mutable
// obj = {}; // Error: reasignación</code></pre>

                            <p><strong>Tipos de Datos Primitivos:</strong></p>
                            <pre><code>// String
let nombre = "Juan";
let apellido = 'Pérez';
let template = \`Hola \${nombre} \${apellido}\`; // Template literals

// Number
let entero = 42;
let decimal = 3.14;
let notacion = 1e6; // 1000000

// Boolean
let verdadero = true;
let falso = false;

// Null y Undefined
let nulo = null;        // Ausencia intencional de valor
let indefinido;         // undefined por defecto

// Symbol (ES6)
let sym = Symbol('descripcion');

// BigInt (ES2020)
let grande = 9007199254740991n;</code></pre>

                            <p><strong>Operadores de Comparación:</strong></p>
                            <pre><code>// Igualdad débil (==) vs estricta (===)
5 == "5"   // true - convierte tipos
5 === "5"  // false - compara tipo y valor

null == undefined   // true
null === undefined  // false

// Operador de coalescencia nula (??)
let valor = null ?? "por defecto";  // "por defecto"
let valor2 = 0 ?? "por defecto";    // 0 (0 no es null/undefined)

// Optional chaining (?.)
let nombre = usuario?.perfil?.nombre; // No error si usuario es null</code></pre>

                            <p><strong>Métodos de Array Modernos:</strong></p>
                            <pre><code>const numeros = [1, 2, 3, 4, 5];

// MAP - Transforma cada elemento
const dobles = numeros.map(n => n * 2);
// [2, 4, 6, 8, 10]

// FILTER - Filtra elementos que cumplan condición
const pares = numeros.filter(n => n % 2 === 0);
// [2, 4]

// REDUCE - Reduce a un solo valor
const suma = numeros.reduce((acc, n) => acc + n, 0);
// 15

// FIND - Encuentra primer elemento que cumple
const mayor3 = numeros.find(n => n > 3);
// 4

// SOME - Verifica si al menos uno cumple
const hayPares = numeros.some(n => n % 2 === 0);
// true

// EVERY - Verifica si todos cumplen
const todosPares = numeros.every(n => n % 2 === 0);
// false

// FOREACH - Itera sin retornar
numeros.forEach(n => console.log(n));</code></pre>

                            <p><strong>Funciones: Arrow Functions vs Tradicionales:</strong></p>
                            <pre><code>// Función tradicional
function suma(a, b) {
  return a + b;
}

// Arrow function
const suma = (a, b) => a + b;

// Con un solo parámetro, no necesita paréntesis
const doble = n => n * 2;

// Con bloque, necesita return explícito
const sumaCompleja = (a, b) => {
  const resultado = a + b;
  return resultado;
};

// DIFERENCIA CLAVE: 'this' binding
const obj = {
  valor: 42,
  tradicional: function() {
    console.log(this.valor); // 42
  },
  arrow: () => {
    console.log(this.valor); // undefined - this del contexto externo
  }
};</code></pre>

                            <p><strong>Destructuring:</strong></p>
                            <pre><code>// Arrays
const [a, b, ...resto] = [1, 2, 3, 4, 5];
// a = 1, b = 2, resto = [3, 4, 5]

// Objetos
const persona = { nombre: "Ana", edad: 25, ciudad: "Madrid" };
const { nombre, edad } = persona;
// nombre = "Ana", edad = 25

// Renombrar
const { nombre: n, edad: e } = persona;

// Valores por defecto
const { pais = "España" } = persona;</code></pre>
                        `
                    },
                    {
                        heading: "DOM Manipulation",
                        content: `
                            <p><strong>Seleccionar Elementos del DOM:</strong></p>
                            <pre><code>// Métodos modernos (recomendados)
document.querySelector('.clase');      // Primer elemento
document.querySelectorAll('.clase');   // NodeList de todos

// Métodos clásicos
document.getElementById('id');
document.getElementsByClassName('clase');
document.getElementsByTagName('div');

// Diferencias
const nodelist = document.querySelectorAll('p');  // Estático
const htmlcol = document.getElementsByTagName('p'); // Live collection</code></pre>

                            <p><strong>Manipular Contenido y Atributos:</strong></p>
                            <pre><code>const elemento = document.querySelector('#mi-elemento');

// Contenido
elemento.textContent = "Texto simple";
elemento.innerHTML = "&lt;strong&gt;Texto HTML&lt;/strong&gt;";

// Atributos
elemento.setAttribute('data-id', '123');
elemento.getAttribute('data-id');
elemento.removeAttribute('data-id');

// Propiedades directas
elemento.id = 'nuevo-id';
elemento.className = 'clase1 clase2';
elemento.value = 'nuevo valor'; // Para inputs

// Dataset (atributos data-*)
elemento.dataset.userId = '123'; // data-user-id="123"
console.log(elemento.dataset.userId);</code></pre>

                            <p><strong>Modificar Estilos:</strong></p>
                            <pre><code>// Estilos inline
elemento.style.color = 'red';
elemento.style.backgroundColor = 'blue';
elemento.style.fontSize = '20px';

// Múltiples estilos
Object.assign(elemento.style, {
  color: 'red',
  backgroundColor: 'blue',
  fontSize: '20px'
});

// Classes (mejor práctica)
elemento.classList.add('activo');
elemento.classList.remove('inactivo');
elemento.classList.toggle('visible');
elemento.classList.contains('activo'); // true/false</code></pre>

                            <p><strong>Crear y Eliminar Elementos:</strong></p>
                            <pre><code>// Crear elemento
const div = document.createElement('div');
div.textContent = 'Nuevo contenido';
div.classList.add('nuevo');

// Insertar en el DOM
const container = document.querySelector('#container');
container.appendChild(div);           // Al final
container.prepend(div);               // Al inicio
container.insertBefore(div, referencia);

// Métodos modernos
container.append(div1, div2, "texto"); // Múltiples elementos
container.before(div);                 // Antes del container
container.after(div);                  // Después del container

// Eliminar
elemento.remove();                     // Moderno
padre.removeChild(elemento);           // Clásico</code></pre>

                            <p><strong>Event Listeners:</strong></p>
                            <pre><code>// Agregar event listener
const boton = document.querySelector('#boton');

boton.addEventListener('click', function(event) {
  console.log('Clicked!');
  console.log(event.target); // Elemento que disparó el evento
  event.preventDefault();    // Prevenir acción por defecto
  event.stopPropagation();   // Detener propagación
});

// Arrow function
boton.addEventListener('click', (e) => {
  console.log('Clicked!');
});

// Opciones avanzadas
elemento.addEventListener('click', handler, {
  once: true,      // Solo ejecuta una vez
  passive: true,   // No llamará preventDefault
  capture: true    // Fase de captura
});

// Remover listener
function handler() { console.log('click'); }
elemento.addEventListener('click', handler);
elemento.removeEventListener('click', handler);</code></pre>
                        `
                    }
                ]
            },
            {
                level: "Mid-Level",
                title: "Frontend Intermedio",
                sections: [
                    {
                        heading: "React Fundamentals",
                        content: `
                            <p><strong>¿Qué es React?</strong></p>
                            <p>React es una biblioteca de JavaScript para construir interfaces de usuario, desarrollada por Facebook. Se basa en componentes reutilizables y utiliza un Virtual DOM para optimizar el rendimiento.</p>

                            <p><strong>Virtual DOM en Profundidad:</strong></p>
                            <ul>
                                <li><strong>¿Qué es?</strong> Una representación en memoria del DOM real</li>
                                <li><strong>Diffing Algorithm:</strong> React compara el Virtual DOM nuevo con el anterior</li>
                                <li><strong>Reconciliation:</strong> Identifica cambios mínimos necesarios</li>
                                <li><strong>Batch Updates:</strong> Agrupa múltiples cambios en una sola actualización</li>
                                <li><strong>Fiber Architecture:</strong> Sistema de reconciliación incremental (React 16+)</li>
                            </ul>

                            <p><strong>Componentes Funcionales Modernos:</strong></p>
                            <pre><code>// Componente básico
function Saludo({ nombre }) {
  return &lt;h1&gt;Hola, {nombre}&lt;/h1&gt;;
}

// Componente con estado
import { useState } from 'react';

function Contador() {
  const [count, setCount] = useState(0);

  return (
    &lt;div&gt;
      &lt;p&gt;Has clickeado {count} veces&lt;/p&gt;
      &lt;button onClick={() => setCount(count + 1)}&gt;
        Click
      &lt;/button&gt;
    &lt;/div&gt;
  );
}</code></pre>

                            <p><strong>useState Hook en Detalle:</strong></p>
                            <pre><code>// Estado simple
const [nombre, setNombre] = useState('Juan');

// Estado con objeto
const [usuario, setUsuario] = useState({
  nombre: 'Juan',
  edad: 30
});

// Actualizar objeto correctamente (inmutabilidad)
setUsuario(prev => ({
  ...prev,
  edad: prev.edad + 1
}));

// Estado con array
const [items, setItems] = useState([]);

// Agregar item
setItems(prev => [...prev, nuevoItem]);

// Remover item
setItems(prev => prev.filter(item => item.id !== idRemover));

// Lazy initialization (para cálculos costosos)
const [valor, setValor] = useState(() => {
  const inicial = calculoComplejo();
  return inicial;
});</code></pre>

                            <p><strong>useEffect Hook - Side Effects:</strong></p>
                            <pre><code>import { useEffect, useState } from 'react';

function ComponenteConEfectos() {
  const [data, setData] = useState(null);
  const [count, setCount] = useState(0);

  // Ejecuta en cada render
  useEffect(() => {
    console.log('Component rendered');
  });

  // Ejecuta solo al montar (componentDidMount)
  useEffect(() => {
    console.log('Component mounted');
    fetchData();
  }, []); // Array de dependencias vacío

  // Ejecuta cuando count cambia
  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]); // Solo re-ejecuta si count cambia

  // Con cleanup (componentWillUnmount)
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('Tick');
    }, 1000);

    // Cleanup function
    return () => {
      clearInterval(timer);
      console.log('Cleanup');
    };
  }, []);

  // Fetch data con cleanup
  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      const response = await fetch('/api/data');
      const json = await response.json();

      if (!cancelled) {
        setData(json);
      }
    }

    fetchData();

    return () => {
      cancelled = true; // Prevenir setState si desmonta
    };
  }, []);
}</code></pre>

                            <p><strong>useContext - Evitar Prop Drilling:</strong></p>
                            <pre><code>import { createContext, useContext, useState } from 'react';

// Crear contexto
const UserContext = createContext();

// Provider component
function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  return (
    &lt;UserContext.Provider value={{ user, login, logout }}&gt;
      {children}
    &lt;/UserContext.Provider&gt;
  );
}

// Hook personalizado para usar el contexto
function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser debe usarse dentro de UserProvider');
  }
  return context;
}

// Usar en componentes
function Header() {
  const { user, logout } = useUser();

  return (
    &lt;div&gt;
      {user ? (
        &lt;&gt;
          &lt;span&gt;Hola, {user.name}&lt;/span&gt;
          &lt;button onClick={logout}&gt;Logout&lt;/button&gt;
        &lt;/&gt;
      ) : (
        &lt;span&gt;No autenticado&lt;/span&gt;
      )}
    &lt;/div&gt;
  );
}</code></pre>

                            <p><strong>useRef - Referencias y Valores Mutables:</strong></p>
                            <pre><code>import { useRef, useEffect } from 'react';

function ComponenteConRef() {
  // Referencia a elemento DOM
  const inputRef = useRef(null);

  // Valor mutable que persiste entre renders
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current++;
    console.log(\`Renders: \${renderCount.current}\`);
  });

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    &lt;div&gt;
      &lt;input ref={inputRef} type="text" /&gt;
      &lt;button onClick={focusInput}&gt;Focus Input&lt;/button&gt;
    &lt;/div&gt;
  );
}

// useRef vs useState
// - useRef NO causa re-render cuando cambia
// - useState SÍ causa re-render cuando cambia
</code></pre>

                            <p><strong>useMemo y useCallback - Optimización:</strong></p>
                            <pre><code>import { useMemo, useCallback, useState } from 'react';

function ComponenteOptimizado({ items }) {
  const [count, setCount] = useState(0);

  // useMemo - Memoriza VALORES calculados
  const itemsCostosos = useMemo(() => {
    console.log('Calculando items...');
    return items.map(item => ({
      ...item,
      processed: expensiveOperation(item)
    }));
  }, [items]); // Solo recalcula si 'items' cambia

  // useCallback - Memoriza FUNCIONES
  const handleClick = useCallback(() => {
    console.log('Clicked with count:', count);
  }, [count]); // Nueva función solo si 'count' cambia

  // Sin useCallback, esta función se recrea en cada render
  const handleClickSinMemo = () => {
    console.log('Clicked');
  };

  return (
    &lt;div&gt;
      &lt;ExpensiveComponent items={itemsCostosos} onClick={handleClick} /&gt;
    &lt;/div&gt;
  );
}

// Componente hijo optimizado
import { memo } from 'react';

const ExpensiveComponent = memo(({ items, onClick }) => {
  console.log('ExpensiveComponent render');
  return (
    &lt;div&gt;
      {items.map(item => &lt;div key={item.id}&gt;{item.name}&lt;/div&gt;)}
      &lt;button onClick={onClick}&gt;Click&lt;/button&gt;
    &lt;/div&gt;
  );
});</code></pre>
                        `
                    },
                    {
                        heading: "Event Handling Avanzado",
                        content: `
                            <p><strong>Event Bubbling (Burbujeo) y Capturing (Captura):</strong></p>
                            <p>Los eventos en el DOM se propagan en tres fases:</p>
                            <ol>
                                <li><strong>Capturing Phase:</strong> Del window hacia el elemento objetivo</li>
                                <li><strong>Target Phase:</strong> En el elemento objetivo</li>
                                <li><strong>Bubbling Phase:</strong> Del elemento objetivo hacia window</li>
                            </ol>

                            <pre><code>// Bubbling (por defecto)
elemento.addEventListener('click', handler); // Fase de burbujeo

// Capturing
elemento.addEventListener('click', handler, true); // Fase de captura
// o
elemento.addEventListener('click', handler, { capture: true });

// Ejemplo de propagación
&lt;div id="padre"&gt;
  &lt;div id="hijo"&gt;
    &lt;button id="boton"&gt;Click&lt;/button&gt;
  &lt;/div&gt;
&lt;/div&gt;

document.getElementById('padre').addEventListener('click', () => {
  console.log('Padre clicked');
});

document.getElementById('hijo').addEventListener('click', () => {
  console.log('Hijo clicked');
});

document.getElementById('boton').addEventListener('click', (e) => {
  console.log('Botón clicked');
  e.stopPropagation(); // Detiene la propagación
});

// Al hacer click en el botón:
// Sin stopPropagation: "Botón" → "Hijo" → "Padre"
// Con stopPropagation: "Botón"</code></pre>

                            <p><strong>Event Delegation (Delegación de Eventos):</strong></p>
                            <p>Patrón que aprovecha el bubbling para manejar eventos de múltiples elementos con un solo listener:</p>
                            <pre><code>// ❌ Ineficiente - múltiples listeners
document.querySelectorAll('.item').forEach(item => {
  item.addEventListener('click', handleClick);
});

// ✅ Eficiente - un solo listener
document.getElementById('lista').addEventListener('click', (e) => {
  // Verificar si el click fue en un .item
  if (e.target.matches('.item')) {
    handleClick(e);
  }

  // O con closest para elementos anidados
  const item = e.target.closest('.item');
  if (item) {
    console.log('Item clicked:', item.dataset.id);
  }
});

// Ventajas:
// - Mejor rendimiento (menos listeners)
// - Funciona con elementos dinámicos (agregados después)
// - Menos memoria utilizada</code></pre>

                            <p><strong>Eventos Personalizados (Custom Events):</strong></p>
                            <pre><code>// Crear evento personalizado
const miEvento = new CustomEvent('miEvento', {
  detail: {
    mensaje: 'Datos personalizados',
    timestamp: Date.now()
  },
  bubbles: true,
  cancelable: true
});

// Disparar evento
elemento.dispatchEvent(miEvento);

// Escuchar evento
elemento.addEventListener('miEvento', (e) => {
  console.log(e.detail.mensaje);
  console.log(e.detail.timestamp);
});

// Ejemplo práctico: comunicación entre componentes
class EventBus {
  constructor() {
    this.events = {};
  }

  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }

  emit(event, data) {
    if (this.events[event]) {
      this.events[event].forEach(callback => callback(data));
    }
  }

  off(event, callback) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter(cb => cb !== callback);
    }
  }
}

const bus = new EventBus();
bus.on('userLoggedIn', (user) => {
  console.log('Usuario conectado:', user);
});
bus.emit('userLoggedIn', { name: 'Juan' });</code></pre>

                            <p><strong>Debouncing y Throttling:</strong></p>
                            <pre><code>// Debounce - Espera a que dejen de ocurrir eventos
function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

// Uso: búsqueda mientras escribes
const searchInput = document.querySelector('#search');
const search = debounce((query) => {
  console.log('Buscando:', query);
  // fetch(\`/api/search?q=\${query}\`)
}, 300);

searchInput.addEventListener('input', (e) => {
  search(e.target.value);
});

// Throttle - Limita la frecuencia de ejecución
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Uso: scroll events
const handleScroll = throttle(() => {
  console.log('Scroll position:', window.scrollY);
}, 100);

window.addEventListener('scroll', handleScroll);</code></pre>
                        `
                    }
                ]
            }
        ],
        resources: [
            { name: "MDN Web Docs - HTML", url: "https://developer.mozilla.org/es/docs/Web/HTML" },
            { name: "MDN Web Docs - CSS", url: "https://developer.mozilla.org/es/docs/Web/CSS" },
            { name: "MDN Web Docs - JavaScript", url: "https://developer.mozilla.org/es/docs/Web/JavaScript" },
            { name: "React Documentation", url: "https://react.dev" },
            { name: "JavaScript.info", url: "https://javascript.info" },
            { name: "CSS Tricks", url: "https://css-tricks.com" },
            { name: "Frontend Masters", url: "https://frontendmasters.com" }
        ]
    },
    backend: {
        title: "Backend Development",
        icon: "⚙️",
        description: "Construye APIs robustas, escalables y seguras",
        topics: [
            {
                level: "Junior",
                title: "Fundamentos de Backend",
                sections: [
                    {
                        heading: "Arquitectura Cliente-Servidor",
                        content: `
                            <p><strong>¿Qué es la Arquitectura Cliente-Servidor?</strong></p>
                            <p>Es un modelo de diseño de software donde las tareas se reparten entre proveedores de recursos o servicios (servidores) y los solicitantes (clientes).</p>

                            <p><strong>Componentes:</strong></p>
                            <ul>
                                <li><strong>Cliente:</strong> Interfaz de usuario (navegador, app móvil, etc.)</li>
                                <li><strong>Servidor:</strong> Procesa peticiones y envía respuestas</li>
                                <li><strong>Protocolo:</strong> HTTP/HTTPS para comunicación</li>
                                <li><strong>Base de Datos:</strong> Almacenamiento persistente de datos</li>
                            </ul>

                            <p><strong>Flujo de Comunicación:</strong></p>
                            <pre><code>1. Cliente envía HTTP Request
   ↓
2. Servidor recibe y procesa
   ↓
3. Servidor consulta Base de Datos (si necesario)
   ↓
4. Servidor envía HTTP Response
   ↓
5. Cliente recibe y muestra datos</code></pre>

                            <p><strong>Ejemplo de Request/Response:</strong></p>
                            <pre><code>// REQUEST
GET /api/users/123 HTTP/1.1
Host: ejemplo.com
Authorization: Bearer token123
Accept: application/json

// RESPONSE
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": 123,
  "name": "Juan Pérez",
  "email": "juan@ejemplo.com"
}</code></pre>
                        `
                    },
                    {
                        heading: "APIs REST - Principios Fundamentales",
                        content: `
                            <p><strong>¿Qué es REST?</strong></p>
                            <p>REST (Representational State Transfer) es un estilo arquitectónico para diseñar APIs web. Define un conjunto de restricciones y principios para crear servicios web escalables.</p>

                            <p><strong>Principios REST:</strong></p>
                            <ul>
                                <li><strong>Stateless:</strong> Cada petición es independiente, sin estado en servidor</li>
                                <li><strong>Client-Server:</strong> Separación de responsabilidades</li>
                                <li><strong>Cacheable:</strong> Las respuestas deben indicar si son cacheables</li>
                                <li><strong>Uniform Interface:</strong> Interfaz consistente y predecible</li>
                                <li><strong>Layered System:</strong> Arquitectura en capas</li>
                            </ul>

                            <p><strong>Métodos HTTP y sus Usos:</strong></p>
                            <pre><code>GET    - Obtener recursos (lectura)
         Ejemplo: GET /api/users - Lista todos los usuarios
                  GET /api/users/123 - Usuario específico

POST   - Crear nuevos recursos
         Ejemplo: POST /api/users - Crear nuevo usuario
         Body: { "name": "Ana", "email": "ana@test.com" }

PUT    - Actualizar recurso completo (reemplazar)
         Ejemplo: PUT /api/users/123 - Reemplazar usuario
         Body: { "name": "Ana García", "email": "ana@test.com" }

PATCH  - Actualización parcial
         Ejemplo: PATCH /api/users/123 - Actualizar solo email
         Body: { "email": "nuevo@test.com" }

DELETE - Eliminar recursos
         Ejemplo: DELETE /api/users/123 - Eliminar usuario</code></pre>

                            <p><strong>Códigos de Estado HTTP Importantes:</strong></p>
                            <ul>
                                <li><strong>2xx - Éxito:</strong>
                                    <ul>
                                        <li>200 OK - Petición exitosa</li>
                                        <li>201 Created - Recurso creado exitosamente</li>
                                        <li>204 No Content - Éxito sin contenido de respuesta</li>
                                    </ul>
                                </li>
                                <li><strong>4xx - Errores del Cliente:</strong>
                                    <ul>
                                        <li>400 Bad Request - Petición malformada</li>
                                        <li>401 Unauthorized - No autenticado</li>
                                        <li>403 Forbidden - No autorizado (autenticado pero sin permisos)</li>
                                        <li>404 Not Found - Recurso no encontrado</li>
                                        <li>422 Unprocessable Entity - Validación fallida</li>
                                    </ul>
                                </li>
                                <li><strong>5xx - Errores del Servidor:</strong>
                                    <ul>
                                        <li>500 Internal Server Error - Error genérico del servidor</li>
                                        <li>502 Bad Gateway - Error de gateway</li>
                                        <li>503 Service Unavailable - Servicio no disponible</li>
                                    </ul>
                                </li>
                            </ul>

                            <p><strong>Diseño de URLs RESTful:</strong></p>
                            <pre><code>// ✅ Buenas prácticas
GET    /api/users                  // Lista de usuarios
GET    /api/users/123              // Usuario específico
POST   /api/users                  // Crear usuario
PUT    /api/users/123              // Actualizar usuario
DELETE /api/users/123              // Eliminar usuario
GET    /api/users/123/posts        // Posts del usuario
POST   /api/users/123/posts        // Crear post del usuario

// ❌ Malas prácticas
GET    /api/getUsers               // No usar verbos en URLs
POST   /api/user/create            // Redundante
GET    /api/users/deleteUser/123   // Verbo en URL
GET    /api/USERS                  // Usar minúsculas</code></pre>
                        `
                    },
                    {
                        heading: "Node.js y Express Básico",
                        content: `
                            <p><strong>Servidor HTTP Básico con Node.js:</strong></p>
                            <pre><code>// Servidor sin framework
const http = require('http');

const server = http.createServer((req, res) => {
  // Configurar headers
  res.setHeader('Content-Type', 'application/json');

  // Routing básico
  if (req.url === '/api/users' && req.method === 'GET') {
    res.statusCode = 200;
    res.end(JSON.stringify({ users: ['Juan', 'Ana'] }));
  } else if (req.url === '/api/health' && req.method === 'GET') {
    res.statusCode = 200;
    res.end(JSON.stringify({ status: 'OK' }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

server.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});</code></pre>

                            <p><strong>Servidor con Express.js:</strong></p>
                            <pre><code>const express = require('express');
const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Middleware de logging
app.use((req, res, next) => {
  console.log(\`\${req.method} \${req.url}\`);
  next();
});

// Rutas
app.get('/api/users', (req, res) => {
  res.json({
    users: [
      { id: 1, name: 'Juan' },
      { id: 2, name: 'Ana' }
    ]
  });
});

app.get('/api/users/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ id: userId, name: 'Usuario' });
});

app.post('/api/users', (req, res) => {
  const newUser = req.body;
  // Validación básica
  if (!newUser.name || !newUser.email) {
    return res.status(400).json({
      error: 'Name and email are required'
    });
  }
  // Crear usuario (simulado)
  res.status(201).json({
    id: Date.now(),
    ...newUser
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});</code></pre>

                            <p><strong>Middleware en Express:</strong></p>
                            <pre><code>// Middleware de aplicación
app.use((req, res, next) => {
  req.requestTime = Date.now();
  next();
});

// Middleware de ruta específica
app.use('/api/admin', (req, res, next) => {
  if (!req.headers.authorization) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
});

// Middleware de router
const router = express.Router();
router.use((req, res, next) => {
  console.log('Router middleware');
  next();
});

// Middleware de manejo de errores (4 parámetros)
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    error: err.message
  });
});</code></pre>
                        `
                    },
                    {
                        heading: "Manejo de Errores y Validación",
                        content: `
                            <p><strong>Validación de Datos de Entrada:</strong></p>
                            <pre><code>// Validación manual
app.post('/api/users', (req, res) => {
  const { name, email, age } = req.body;

  // Array para errores
  const errors = [];

  // Validar nombre
  if (!name || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters');
  }

  // Validar email
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push('Valid email is required');
  }

  // Validar edad
  if (age && (age < 18 || age > 120)) {
    errors.push('Age must be between 18 and 120');
  }

  // Si hay errores, retornar 400
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  // Crear usuario...
  res.status(201).json({ name, email, age });
});

// Con librería de validación (express-validator)
const { body, validationResult } = require('express-validator');

app.post('/api/users',
  // Validadores
  body('name').trim().isLength({ min: 2 }).withMessage('Name too short'),
  body('email').isEmail().withMessage('Invalid email'),
  body('age').optional().isInt({ min: 18, max: 120 }),

  // Handler
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Crear usuario...
    res.status(201).json(req.body);
  }
);</code></pre>

                            <p><strong>Manejo Centralizado de Errores:</strong></p>
                            <pre><code>// Clase de error personalizada
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

// Middleware async error handler
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// Uso en rutas
app.get('/api/users/:id', asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  res.json(user);
}));

// Error handler global
app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // Desarrollo: mostrar stack trace
  if (process.env.NODE_ENV === 'development') {
    res.status(err.statusCode).json({
      status: err.status,
      error: err,
      message: err.message,
      stack: err.stack
    });
  }
  // Producción: ocultar detalles
  else {
    if (err.isOperational) {
      res.status(err.statusCode).json({
        status: err.status,
        message: err.message
      });
    } else {
      console.error('ERROR 💥', err);
      res.status(500).json({
        status: 'error',
        message: 'Something went wrong'
      });
    }
  }
});</code></pre>
                        `
                    }
                ]
            },
            {
                level: "Mid-Level",
                title: "Backend Intermedio",
                sections: [
                    {
                        heading: "Autenticación y Autorización con JWT",
                        content: `
                            <p><strong>¿Qué es JWT (JSON Web Token)?</strong></p>
                            <p>JWT es un estándar abierto (RFC 7519) que define una forma compacta y auto-contenida de transmitir información de forma segura entre partes como un objeto JSON.</p>

                            <p><strong>Estructura de un JWT:</strong></p>
                            <pre><code>// JWT tiene 3 partes separadas por puntos
Header.Payload.Signature

// Ejemplo real:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJ1c2VySWQiOiIxMjMiLCJuYW1lIjoiSnVhbiJ9.
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c

// HEADER (Base64)
{
  "alg": "HS256",      // Algoritmo de firma
  "typ": "JWT"         // Tipo de token
}

// PAYLOAD (Base64)
{
  "userId": "123",     // Claims personalizados
  "name": "Juan",
  "iat": 1516239022,   // Issued at (timestamp)
  "exp": 1516242622    // Expiration (timestamp)
}

// SIGNATURE
HMACSHA256(
  base64UrlEncode(header) + "." + base64UrlEncode(payload),
  secret
)</code></pre>

                            <p><strong>Implementación de Autenticación con JWT:</strong></p>
                            <pre><code>const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Registro de usuario
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    // Verificar si usuario existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash de contraseña
    const hashedPassword = await bcrypt.hash(password, 12);

    // Crear usuario
    const user = await User.create({
      email,
      password: hashedPassword,
      name
    });

    // Generar JWT
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar usuario
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verificar contraseña
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generar token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});</code></pre>

                            <p><strong>Middleware de Autenticación:</strong></p>
                            <pre><code>// Middleware para verificar token
const authenticate = async (req, res, next) => {
  try {
    // Obtener token del header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];

    // Verificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Buscar usuario
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    // Adjuntar usuario al request
    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token' });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired' });
    }
    res.status(500).json({ error: error.message });
  }
};

// Uso en rutas protegidas
app.get('/api/profile', authenticate, async (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      email: req.user.email,
      name: req.user.name
    }
  });
});

// Middleware de autorización por roles
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthenticated' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Forbidden: Insufficient permissions'
      });
    }

    next();
  };
};

// Uso con roles
app.delete('/api/users/:id',
  authenticate,
  authorize('admin', 'superadmin'),
  async (req, res) => {
    // Solo admin o superadmin pueden eliminar usuarios
    await User.findByIdAndDelete(req.params.id);
    res.status(204).send();
  }
);</code></pre>

                            <p><strong>Refresh Tokens:</strong></p>
                            <pre><code>// Generar access token y refresh token
const generateTokens = (userId) => {
  const accessToken = jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }  // Token corto
  );

  const refreshToken = jwt.sign(
    { userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' }   // Token largo
  );

  return { accessToken, refreshToken };
};

// Login con refresh token
app.post('/api/auth/login', async (req, res) => {
  // ... validar credenciales ...

  const { accessToken, refreshToken } = generateTokens(user._id);

  // Guardar refresh token en DB
  await RefreshToken.create({
    token: refreshToken,
    userId: user._id,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  });

  res.json({ accessToken, refreshToken });
});

// Endpoint para renovar access token
app.post('/api/auth/refresh', async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(400).json({ error: 'Refresh token required' });
  }

  // Verificar que existe en DB
  const storedToken = await RefreshToken.findOne({ token: refreshToken });
  if (!storedToken) {
    return res.status(401).json({ error: 'Invalid refresh token' });
  }

  try {
    // Verificar firma del token
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    // Generar nuevo access token
    const accessToken = jwt.sign(
      { userId: decoded.userId },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );

    res.json({ accessToken });
  } catch (error) {
    res.status(401).json({ error: 'Invalid or expired refresh token' });
  }
});</code></pre>
                        `
                    }
                ]
            }
        ],
        resources: [
            { name: "Node.js Documentation", url: "https://nodejs.org/docs" },
            { name: "Express.js Guide", url: "https://expressjs.com/es/guide/routing.html" },
            { name: "JWT.io", url: "https://jwt.io" },
            { name: "REST API Tutorial", url: "https://restfulapi.net" },
            { name: "MDN HTTP", url: "https://developer.mozilla.org/es/docs/Web/HTTP" }
        ]
    }
};
