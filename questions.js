// Base de datos de preguntas para entrevistas técnicas
const questionsDatabase = {
    frontend: {
        junior: [
            {
                question: "¿Qué significa HTML y cuál es su propósito principal?",
                options: [
                    "HyperText Markup Language - Lenguaje de marcado para crear páginas web",
                    "High Tech Modern Language - Lenguaje de programación moderno",
                    "Hyperlink and Text Manipulation Language - Para manipular enlaces",
                    "Home Tool Markup Language - Herramienta para páginas de inicio"
                ],
                correct: 0,
                explanation: "HTML significa HyperText Markup Language y es el lenguaje estándar para crear y estructurar contenido en páginas web."
            },
            {
                question: "¿Cuál es la diferencia entre let, const y var en JavaScript?",
                options: [
                    "No hay diferencia, son sinónimos",
                    "let y const tienen scope de bloque, var tiene scope de función; const no puede reasignarse",
                    "var es para variables globales, let para locales",
                    "const es solo para números constantes"
                ],
                correct: 1,
                explanation: "let y const tienen ámbito de bloque (block scope), mientras que var tiene ámbito de función. const no permite reasignación, pero let sí."
            },
            {
                question: "¿Qué es el CSS Box Model?",
                options: [
                    "Un modelo para crear cajas de texto",
                    "El modelo que describe cómo se calculan las dimensiones: content, padding, border, margin",
                    "Una función para crear contenedores flexibles",
                    "Un framework de diseño"
                ],
                correct: 1,
                explanation: "El Box Model es el modelo fundamental de CSS que define cómo se calculan las dimensiones de los elementos: contenido, padding, borde y margen."
            },
            {
                question: "¿Qué selector CSS tiene mayor especificidad?",
                options: [
                    "Selector de clase (.clase)",
                    "Selector de ID (#id)",
                    "Selector de elemento (div)",
                    "Selector universal (*)"
                ],
                correct: 1,
                explanation: "El selector de ID tiene la mayor especificidad entre los selectores básicos, seguido por clases, atributos y pseudo-clases, y finalmente elementos."
            },
            {
                question: "¿Qué método se usa para añadir un elemento al final de un array en JavaScript?",
                options: [
                    "array.add()",
                    "array.append()",
                    "array.push()",
                    "array.insert()"
                ],
                correct: 2,
                explanation: "El método push() añade uno o más elementos al final de un array y devuelve la nueva longitud del array."
            }
        ],
        mid: [
            {
                question: "¿Qué es el Virtual DOM en React y cuál es su ventaja?",
                options: [
                    "Una copia del DOM real que permite actualizaciones más eficientes mediante reconciliación",
                    "Una base de datos virtual para componentes",
                    "Un servidor virtual para desarrollo",
                    "Una herramienta de debugging"
                ],
                correct: 0,
                explanation: "El Virtual DOM es una representación en memoria del DOM real. React lo usa para calcular cambios eficientemente antes de actualizar el DOM real, mejorando el rendimiento."
            },
            {
                question: "¿Qué es el Event Bubbling en JavaScript?",
                options: [
                    "Un error que causa que los eventos se ejecuten múltiples veces",
                    "El proceso por el cual los eventos se propagan desde el elemento hijo hacia sus ancestros",
                    "Una técnica para cancelar eventos",
                    "Un método para crear animaciones"
                ],
                correct: 1,
                explanation: "Event Bubbling es el mecanismo por el cual los eventos se propagan desde el elemento objetivo hacia arriba en el árbol DOM, a través de sus ancestros."
            },
            {
                question: "¿Qué es un closure en JavaScript?",
                options: [
                    "Una función que tiene acceso a variables de su scope externo, incluso después de que la función externa haya terminado",
                    "Una función que cierra la aplicación",
                    "Un tipo de loop infinito",
                    "Una forma de cerrar conexiones HTTP"
                ],
                correct: 0,
                explanation: "Un closure es una función que mantiene acceso a las variables de su scope léxico externo, incluso después de que la función externa haya retornado."
            },
            {
                question: "¿Qué es CSS Flexbox y cuándo lo usarías?",
                options: [
                    "Un framework CSS",
                    "Un modelo de layout unidimensional para distribuir espacio y alinear elementos",
                    "Una librería de animaciones",
                    "Un preprocesador CSS"
                ],
                correct: 1,
                explanation: "Flexbox es un modelo de layout CSS diseñado para distribuir espacio y alinear elementos en una dimensión (fila o columna) de manera eficiente."
            },
            {
                question: "¿Qué hace el método 'map()' en JavaScript?",
                options: [
                    "Crea un nuevo array con los resultados de aplicar una función a cada elemento",
                    "Crea un objeto Map",
                    "Mapea rutas en una aplicación",
                    "Filtra elementos de un array"
                ],
                correct: 0,
                explanation: "map() crea un nuevo array con los resultados de aplicar una función callback a cada elemento del array original, sin modificar el array original."
            }
        ],
        senior: [
            {
                question: "Explica el patrón de optimización 'Code Splitting' y cuándo implementarlo",
                options: [
                    "Dividir código en múltiples bundles que se cargan bajo demanda para mejorar el tiempo de carga inicial",
                    "Separar CSS del JavaScript",
                    "Dividir equipos de desarrollo",
                    "Crear múltiples versiones del mismo código"
                ],
                correct: 0,
                explanation: "Code Splitting divide el bundle de la aplicación en chunks más pequeños que se cargan bajo demanda, reduciendo el tiempo de carga inicial y mejorando el rendimiento."
            },
            {
                question: "¿Qué es la estrategia de 'Hydration' en aplicaciones SSR (Server-Side Rendering)?",
                options: [
                    "El proceso de añadir interactividad JavaScript al HTML renderizado en servidor",
                    "Una técnica de optimización de imágenes",
                    "Un patrón de gestión de estado",
                    "Un método de caching"
                ],
                correct: 0,
                explanation: "Hydration es el proceso donde el código JavaScript del cliente se adjunta al HTML estático renderizado en servidor, añadiendo event listeners y estado para hacerlo interactivo."
            },
            {
                question: "¿Qué son los Web Workers y cuándo deberías usarlos?",
                options: [
                    "Scripts que corren en background threads para operaciones CPU-intensivas sin bloquear el UI thread",
                    "Trabajadores que desarrollan sitios web",
                    "Plugins de navegador",
                    "Servidores web especializados"
                ],
                correct: 0,
                explanation: "Web Workers permiten ejecutar scripts en hilos de fondo separados del hilo principal, ideal para tareas computacionalmente intensivas sin bloquear la interfaz de usuario."
            },
            {
                question: "Explica el patrón 'Compound Components' en React",
                options: [
                    "Un patrón donde múltiples componentes trabajan juntos compartiendo estado implícito",
                    "Componentes que combinan HTML y CSS",
                    "Componentes que usan múltiples hooks",
                    "Una forma de crear componentes compuestos químicamente"
                ],
                correct: 0,
                explanation: "Compound Components es un patrón donde componentes relacionados trabajan juntos compartiendo estado implícito, ofreciendo una API flexible y expresiva (ej: <Select><Option /></Select>)."
            },
            {
                question: "¿Qué es el Critical Rendering Path y cómo optimizarlo?",
                options: [
                    "La secuencia de pasos que el navegador sigue para renderizar la página inicial; se optimiza minimizando recursos críticos, diferiendo JS no crítico, e inline CSS crítico",
                    "Una ruta crítica en el servidor",
                    "El path principal de navegación",
                    "Una técnica de routing"
                ],
                correct: 0,
                explanation: "El Critical Rendering Path es la secuencia de pasos del navegador para convertir HTML/CSS/JS en píxeles. Se optimiza reduciendo recursos bloqueantes, priorizando contenido above-the-fold y diferiendo recursos no críticos."
            }
        ]
    },
    backend: {
        junior: [
            {
                question: "¿Qué es una API REST?",
                options: [
                    "Un tipo de base de datos",
                    "Una interfaz de programación que usa HTTP y sigue principios RESTful",
                    "Un lenguaje de programación",
                    "Un framework de frontend"
                ],
                correct: 1,
                explanation: "REST (Representational State Transfer) es un estilo arquitectónico para APIs que usa HTTP y métodos estándar (GET, POST, PUT, DELETE) para operaciones CRUD."
            },
            {
                question: "¿Cuál es la diferencia entre GET y POST en HTTP?",
                options: [
                    "No hay diferencia",
                    "GET recupera datos (idempotente), POST envía datos para crear recursos",
                    "GET es más rápido que POST",
                    "POST es solo para formularios"
                ],
                correct: 1,
                explanation: "GET se usa para recuperar datos y es idempotente (múltiples llamadas idénticas tienen el mismo efecto). POST envía datos para crear nuevos recursos y no es idempotente."
            },
            {
                question: "¿Qué es un middleware en el contexto de aplicaciones web?",
                options: [
                    "Software que actúa como intermediario, procesando requests/responses",
                    "Una base de datos intermedia",
                    "Un servidor de pruebas",
                    "Un tipo de framework"
                ],
                correct: 0,
                explanation: "Un middleware es software que se ejecuta entre la recepción de una petición y el envío de la respuesta, permitiendo operaciones como autenticación, logging, o modificación de datos."
            },
            {
                question: "¿Qué código de estado HTTP indica éxito en la creación de un recurso?",
                options: [
                    "200 OK",
                    "201 Created",
                    "204 No Content",
                    "301 Moved Permanently"
                ],
                correct: 1,
                explanation: "El código 201 Created indica que la petición fue exitosa y resultó en la creación de un nuevo recurso. 200 OK indica éxito general."
            },
            {
                question: "¿Qué es JSON?",
                options: [
                    "Un lenguaje de programación",
                    "JavaScript Object Notation - formato ligero de intercambio de datos",
                    "Una base de datos",
                    "Un servidor web"
                ],
                correct: 1,
                explanation: "JSON (JavaScript Object Notation) es un formato de texto ligero para intercambio de datos, fácil de leer para humanos y de parsear para máquinas."
            }
        ],
        mid: [
            {
                question: "¿Qué es la autenticación basada en JWT?",
                options: [
                    "Un sistema de base de datos",
                    "Tokens firmados digitalmente que contienen claims del usuario para autenticación stateless",
                    "Un protocolo de encriptación",
                    "Una librería de JavaScript"
                ],
                correct: 1,
                explanation: "JWT (JSON Web Token) es un estándar para crear tokens de acceso que permiten autenticación stateless. El token contiene información cifrada sobre el usuario y puede verificarse sin consultar la base de datos."
            },
            {
                question: "¿Qué es el patrón MVC en desarrollo backend?",
                options: [
                    "Model-View-Controller: separación de datos, lógica de presentación y control de flujo",
                    "Multiple Version Control",
                    "Modern Virtual Container",
                    "Master View Component"
                ],
                correct: 0,
                explanation: "MVC separa la aplicación en tres componentes: Model (datos), View (presentación) y Controller (lógica de negocio), facilitando mantenimiento y testing."
            },
            {
                question: "¿Qué es CORS y por qué es importante?",
                options: [
                    "Cross-Origin Resource Sharing: mecanismo de seguridad que controla peticiones entre diferentes dominios",
                    "Un tipo de base de datos",
                    "Un framework de backend",
                    "Un protocolo de red"
                ],
                correct: 0,
                explanation: "CORS es un mecanismo de seguridad del navegador que restringe peticiones HTTP entre diferentes orígenes. Los servidores deben configurarlo explícitamente para permitir acceso cross-origin."
            },
            {
                question: "¿Qué es el patrón Repository en arquitectura de software?",
                options: [
                    "Un repositorio de código como GitHub",
                    "Una capa de abstracción entre la lógica de negocio y el acceso a datos",
                    "Un tipo de base de datos",
                    "Un patrón de diseño de frontend"
                ],
                correct: 1,
                explanation: "El patrón Repository abstrae el acceso a datos, proporcionando una interfaz similar a una colección que encapsula la lógica de persistencia, facilitando testing y cambios de DB."
            },
            {
                question: "¿Qué diferencia hay entre autenticación y autorización?",
                options: [
                    "Son lo mismo",
                    "Autenticación verifica identidad, autorización determina permisos de acceso",
                    "Autenticación es para frontend, autorización para backend",
                    "Autorización es más segura que autenticación"
                ],
                correct: 1,
                explanation: "Autenticación verifica quién eres (login), mientras que autorización determina qué puedes hacer (permisos). Son conceptos complementarios pero diferentes en seguridad."
            }
        ],
        senior: [
            {
                question: "Explica el patrón CQRS y cuándo aplicarlo",
                options: [
                    "Command Query Responsibility Segregation: separa operaciones de lectura y escritura en modelos diferentes",
                    "Un framework de base de datos",
                    "Un protocolo de comunicación",
                    "Una arquitectura de microservicios"
                ],
                correct: 0,
                explanation: "CQRS separa las operaciones de lectura (queries) y escritura (commands) en modelos distintos, útil en sistemas complejos donde los requisitos de lectura/escritura difieren significativamente."
            },
            {
                question: "¿Qué es Event Sourcing y qué beneficios ofrece?",
                options: [
                    "Almacenar todos los cambios de estado como secuencia de eventos, permitiendo auditoría completa y reconstrucción de estado",
                    "Una técnica de logging",
                    "Un patrón de manejo de eventos frontend",
                    "Una forma de cachear eventos"
                ],
                correct: 0,
                explanation: "Event Sourcing almacena el historial completo de cambios como eventos inmutables. Permite auditoría total, debugging temporal, proyecciones múltiples y deshacer operaciones."
            },
            {
                question: "¿Qué es el patrón Circuit Breaker en microservicios?",
                options: [
                    "Un patrón que previene llamadas a servicios fallidos, permitiendo recuperación graceful",
                    "Un sistema de seguridad eléctrica",
                    "Un método de encriptación",
                    "Una técnica de balanceo de carga"
                ],
                correct: 0,
                explanation: "Circuit Breaker monitorea fallos en llamadas a servicios externos. Si excede un umbral, 'abre el circuito' rechazando peticiones temporalmente, previniendo cascadas de fallos."
            },
            {
                question: "Explica el teorema CAP en sistemas distribuidos",
                options: [
                    "En sistemas distribuidos solo puedes garantizar 2 de 3: Consistency, Availability, Partition tolerance",
                    "Un protocolo de seguridad",
                    "Una metodología de desarrollo",
                    "Un framework de testing"
                ],
                correct: 0,
                explanation: "El teorema CAP establece que en presencia de particiones de red (P), debes elegir entre Consistencia (C) o Disponibilidad (A). Es fundamental para diseñar sistemas distribuidos."
            },
            {
                question: "¿Qué es el patrón Saga para transacciones distribuidas?",
                options: [
                    "Una secuencia de transacciones locales con compensaciones para mantener consistencia eventual en microservicios",
                    "Un tipo de base de datos",
                    "Un framework de testing",
                    "Una librería de comunicación"
                ],
                correct: 0,
                explanation: "El patrón Saga maneja transacciones distribuidas como secuencia de transacciones locales. Si una falla, ejecuta transacciones compensatorias para deshacer cambios previos, logrando consistencia eventual."
            }
        ]
    },
    database: {
        junior: [
            {
                question: "¿Qué significa SQL?",
                options: [
                    "Structured Query Language - lenguaje para gestionar bases de datos relacionales",
                    "Simple Question Language",
                    "Server Quick Language",
                    "System Query Link"
                ],
                correct: 0,
                explanation: "SQL (Structured Query Language) es el lenguaje estándar para gestionar y manipular bases de datos relacionales."
            },
            {
                question: "¿Qué es una Primary Key (clave primaria)?",
                options: [
                    "Una contraseña de base de datos",
                    "Un campo único que identifica cada registro en una tabla",
                    "La primera columna de una tabla",
                    "Una clave de encriptación"
                ],
                correct: 1,
                explanation: "Una Primary Key es un campo (o combinación de campos) que identifica únicamente cada registro en una tabla. No puede contener valores nulos ni duplicados."
            },
            {
                question: "¿Cuál es la diferencia entre SQL y NoSQL?",
                options: [
                    "No hay diferencia",
                    "SQL usa tablas relacionales y esquemas fijos; NoSQL usa documentos, key-value, etc. con esquemas flexibles",
                    "NoSQL es más rápido siempre",
                    "SQL es solo para pequeñas aplicaciones"
                ],
                correct: 1,
                explanation: "SQL usa bases de datos relacionales con esquemas fijos y ACID. NoSQL incluye varios tipos (documento, clave-valor, grafo) con esquemas flexibles, optimizados para escala horizontal."
            },
            {
                question: "¿Qué hace el comando SELECT en SQL?",
                options: [
                    "Elimina datos",
                    "Recupera datos de una o más tablas",
                    "Actualiza datos",
                    "Crea tablas"
                ],
                correct: 1,
                explanation: "SELECT es el comando fundamental de SQL para consultar y recuperar datos de una o más tablas de la base de datos."
            },
            {
                question: "¿Qué es un Foreign Key?",
                options: [
                    "Una llave extranjera para la base de datos",
                    "Un campo que establece relación entre dos tablas referenciando la primary key de otra tabla",
                    "Una clave de seguridad",
                    "Un índice especial"
                ],
                correct: 1,
                explanation: "Una Foreign Key es un campo que crea una relación entre tablas al referenciar la Primary Key de otra tabla, manteniendo integridad referencial."
            }
        ],
        mid: [
            {
                question: "¿Qué es la normalización de bases de datos?",
                options: [
                    "Proceso de organizar datos para reducir redundancia y dependencias",
                    "Hacer que todos los datos sean iguales",
                    "Convertir datos a formato normal",
                    "Limpiar datos incorrectos"
                ],
                correct: 0,
                explanation: "La normalización es el proceso de organizar datos en tablas para minimizar redundancia y dependencias, típicamente siguiendo formas normales (1NF, 2NF, 3NF, etc.)."
            },
            {
                question: "¿Qué es un índice en bases de datos y cuándo usarlo?",
                options: [
                    "Una estructura de datos que mejora la velocidad de búsqueda, útil para columnas frecuentemente consultadas",
                    "Un número de referencia",
                    "Una lista de contenidos",
                    "Una forma de ordenar datos"
                ],
                correct: 0,
                explanation: "Un índice es una estructura de datos que mejora la velocidad de recuperación. Se usa en columnas de búsqueda frecuente, pero tiene costo en escrituras y espacio."
            },
            {
                question: "¿Qué es una transacción en bases de datos?",
                options: [
                    "Una compra en línea",
                    "Un conjunto de operaciones que se ejecutan como una unidad atómica (todo o nada)",
                    "Una transferencia de datos",
                    "Un tipo de consulta"
                ],
                correct: 1,
                explanation: "Una transacción es un conjunto de operaciones que se ejecutan como una unidad indivisible, siguiendo propiedades ACID (Atomicity, Consistency, Isolation, Durability)."
            },
            {
                question: "¿Qué es un JOIN en SQL y cuáles son sus tipos principales?",
                options: [
                    "Un comando para unir servidores",
                    "Combina filas de dos o más tablas; tipos: INNER, LEFT, RIGHT, FULL",
                    "Una función de concatenación",
                    "Un método de ordenamiento"
                ],
                correct: 1,
                explanation: "JOIN combina filas de múltiples tablas basándose en una condición. INNER (coincidencias), LEFT (todos de izquierda), RIGHT (todos de derecha), FULL (todos)."
            },
            {
                question: "¿Qué es el patrón de diseño de base de datos 'denormalización' y cuándo usarlo?",
                options: [
                    "El proceso inverso a normalización, añadiendo redundancia para mejorar rendimiento de lectura",
                    "Corromper datos intencionalmente",
                    "Eliminar todas las relaciones",
                    "Un error de diseño"
                ],
                correct: 0,
                explanation: "La denormalización añade redundancia controlada para optimizar lecturas, útil cuando las consultas son mucho más frecuentes que las escrituras (ej: data warehouses)."
            }
        ],
        senior: [
            {
                question: "Explica el concepto de 'Sharding' en bases de datos distribuidas",
                options: [
                    "Particionamiento horizontal de datos entre múltiples servidores para escalar horizontalmente",
                    "Una técnica de backup",
                    "Un método de encriptación",
                    "Una forma de comprimir datos"
                ],
                correct: 0,
                explanation: "Sharding divide datos horizontalmente entre múltiples bases de datos (shards) usando una clave de partición, permitiendo escalar más allá de las limitaciones de un servidor único."
            },
            {
                question: "¿Qué son los niveles de aislamiento en transacciones y cuáles existen?",
                options: [
                    "Niveles que controlan visibilidad de cambios concurrentes: Read Uncommitted, Read Committed, Repeatable Read, Serializable",
                    "Niveles de seguridad de base de datos",
                    "Tipos de índices",
                    "Formas de normalización"
                ],
                correct: 0,
                explanation: "Los niveles de aislamiento definen cómo las transacciones concurrentes interactúan, balanceando consistencia vs rendimiento. Desde menos aislamiento (Read Uncommitted) hasta más (Serializable)."
            },
            {
                question: "¿Qué es el patrón CQRS aplicado a bases de datos?",
                options: [
                    "Usar modelos de datos separados optimizados para lecturas (queries) y escrituras (commands)",
                    "Un tipo de base de datos NoSQL",
                    "Un framework de ORM",
                    "Una técnica de indexación"
                ],
                correct: 0,
                explanation: "CQRS en bases de datos significa mantener almacenes separados optimizados para lecturas (denormalizados, vistas materializadas) y escrituras (normalizados), sincronizados vía eventos."
            },
            {
                question: "Explica el problema de las 'N+1 queries' y cómo resolverlo",
                options: [
                    "Cargar relaciones en bucle causando múltiples queries; resolver con eager loading o joins",
                    "Un error de sintaxis SQL",
                    "Una limitación de conexiones",
                    "Un problema de índices"
                ],
                correct: 0,
                explanation: "N+1 ocurre cuando se hace 1 query inicial y luego N queries adicionales en bucle para relaciones. Se resuelve con eager loading, joins, o data loaders que batchean queries."
            },
            {
                question: "¿Qué es un 'Materialized View' y cuándo implementarlo?",
                options: [
                    "Una vista que almacena físicamente resultados de query complejos, útil para agregaciones costosas frecuentes",
                    "Una vista normal de SQL",
                    "Un tipo de tabla temporal",
                    "Una caché de aplicación"
                ],
                correct: 0,
                explanation: "Una Materialized View almacena físicamente el resultado de una query compleja, se refresca periódicamente. Ideal para reportes/agregaciones costosas donde la frescura absoluta no es crítica."
            }
        ]
    },
    devops: {
        junior: [
            {
                question: "¿Qué es Git?",
                options: [
                    "Un editor de código",
                    "Sistema de control de versiones distribuido para rastrear cambios en código",
                    "Un lenguaje de programación",
                    "Una base de datos"
                ],
                correct: 1,
                explanation: "Git es un sistema de control de versiones distribuido que permite rastrear cambios en código, colaborar con otros desarrolladores y mantener historial completo del proyecto."
            },
            {
                question: "¿Qué hace el comando 'git commit'?",
                options: [
                    "Sube cambios al servidor",
                    "Guarda cambios staged en el historial local con un mensaje descriptivo",
                    "Elimina archivos",
                    "Crea una rama nueva"
                ],
                correct: 1,
                explanation: "git commit guarda los cambios que están en el staging area en el historial local del repositorio con un mensaje que describe los cambios realizados."
            },
            {
                question: "¿Qué es Docker?",
                options: [
                    "Un lenguaje de programación",
                    "Plataforma para crear, distribuir y ejecutar aplicaciones en contenedores",
                    "Una base de datos",
                    "Un editor de texto"
                ],
                correct: 1,
                explanation: "Docker es una plataforma que permite empaquetar aplicaciones y sus dependencias en contenedores ligeros y portables que pueden ejecutarse consistentemente en cualquier entorno."
            },
            {
                question: "¿Qué es CI/CD?",
                options: [
                    "Un tipo de base de datos",
                    "Continuous Integration/Continuous Deployment - automatización de testing y despliegue",
                    "Un framework de desarrollo",
                    "Un protocolo de seguridad"
                ],
                correct: 1,
                explanation: "CI/CD es una práctica que automatiza la integración de código (CI) con tests automáticos y el despliegue continuo (CD) a producción, mejorando velocidad y calidad."
            },
            {
                question: "¿Qué diferencia hay entre git pull y git fetch?",
                options: [
                    "Son idénticos",
                    "fetch descarga cambios sin fusionar, pull descarga y fusiona automáticamente",
                    "pull es más rápido",
                    "fetch solo funciona con ramas locales"
                ],
                correct: 1,
                explanation: "git fetch descarga cambios del remoto pero no los fusiona. git pull hace fetch y luego merge automáticamente, actualizando tu rama de trabajo."
            }
        ],
        mid: [
            {
                question: "¿Qué es una pipeline de CI/CD?",
                options: [
                    "Un tipo de servidor",
                    "Serie automatizada de pasos (build, test, deploy) que ejecuta cambios de código",
                    "Una herramienta de debugging",
                    "Un framework de testing"
                ],
                correct: 1,
                explanation: "Una pipeline CI/CD es un flujo automatizado que ejecuta pasos secuenciales (compilación, testing, análisis, despliegue) cada vez que se hace un cambio en el código."
            },
            {
                question: "¿Qué es Infrastructure as Code (IaC)?",
                options: [
                    "Gestionar y provisionar infraestructura mediante código declarativo (ej: Terraform)",
                    "Escribir código en servidores",
                    "Una técnica de programación",
                    "Un tipo de documentación"
                ],
                correct: 0,
                explanation: "IaC es gestionar infraestructura usando archivos de configuración versionables en lugar de procesos manuales, permitiendo reproducibilidad y control de versiones (Terraform, CloudFormation)."
            },
            {
                question: "¿Qué es un Container Registry?",
                options: [
                    "Un repositorio para almacenar y distribuir imágenes de contenedores",
                    "Una base de datos de contenedores",
                    "Un tipo de servidor",
                    "Una herramienta de monitoring"
                ],
                correct: 0,
                explanation: "Un Container Registry es un repositorio para almacenar, gestionar y distribuir imágenes de contenedores Docker (ej: Docker Hub, ECR, GCR, ACR)."
            },
            {
                question: "¿Qué es una estrategia de despliegue 'Blue-Green'?",
                options: [
                    "Usar colores en el código",
                    "Mantener dos entornos idénticos (blue/green), cambiando tráfico entre ellos para deployments sin downtime",
                    "Una técnica de testing",
                    "Un tipo de base de datos"
                ],
                correct: 1,
                explanation: "Blue-Green deployment mantiene dos entornos de producción idénticos. Se despliega en uno (green) mientras el otro (blue) sirve tráfico, luego se cambia, permitiendo rollback rápido."
            },
            {
                question: "¿Qué son los Git Hooks?",
                options: [
                    "Scripts que se ejecutan automáticamente en eventos de Git (pre-commit, post-merge, etc.)",
                    "Una forma de conectar repositorios",
                    "Comandos especiales de Git",
                    "Una extensión de GitHub"
                ],
                correct: 0,
                explanation: "Git Hooks son scripts que se ejecutan automáticamente en eventos específicos del flujo Git (pre-commit, pre-push, etc.), útiles para validaciones, linting o tests."
            }
        ],
        senior: [
            {
                question: "Explica el patrón de orquestación vs coreografía en microservicios",
                options: [
                    "Orquestación usa un coordinador central; coreografía usa eventos descentralizados",
                    "Son lo mismo",
                    "Orquestación es para frontend",
                    "Coreografía solo funciona con Kubernetes"
                ],
                correct: 0,
                explanation: "Orquestación tiene un servicio central que coordina flujos. Coreografía usa eventos donde servicios reaccionan independientemente. Orquestación = control central, Coreografía = descentralizado."
            },
            {
                question: "¿Qué es GitOps y cómo difiere de DevOps tradicional?",
                options: [
                    "Usar Git como única fuente de verdad para infraestructura y aplicaciones, con reconciliación automática",
                    "Una extensión de GitHub",
                    "Un reemplazo de Git",
                    "Una metodología de programación"
                ],
                correct: 0,
                explanation: "GitOps usa Git como fuente única de verdad para todo (código, config, infra). Los cambios se hacen via PRs y operadores sincronizan automáticamente el estado deseado (declarativo)."
            },
            {
                question: "Explica el concepto de 'Observability' vs 'Monitoring'",
                options: [
                    "Observability permite entender estados internos via outputs (metrics, logs, traces); monitoring solo alerta en problemas conocidos",
                    "Son sinónimos",
                    "Observability es más simple",
                    "Monitoring es más moderno"
                ],
                correct: 0,
                explanation: "Monitoring detecta problemas conocidos via métricas. Observability permite explorar y entender estados desconocidos usando logs, métricas y traces distribuidos (three pillars)."
            },
            {
                question: "¿Qué es Service Mesh y qué problemas resuelve?",
                options: [
                    "Capa de infraestructura dedicada para gestionar comunicación service-to-service (routing, security, observability)",
                    "Una red de servidores",
                    "Un tipo de base de datos distribuida",
                    "Un protocolo de comunicación"
                ],
                correct: 0,
                explanation: "Service Mesh (Istio, Linkerd) es una capa de infraestructura que maneja comunicación entre servicios, ofreciendo routing, load balancing, encriptación, retries y observabilidad sin cambiar código."
            },
            {
                question: "Explica la estrategia de despliegue 'Canary' y cuándo usarla",
                options: [
                    "Desplegar nueva versión gradualmente a subconjunto de usuarios, monitoreando antes de rollout completo",
                    "Desplegar solo de noche",
                    "Usar servidores amarillos",
                    "Una forma de testing manual"
                ],
                correct: 0,
                explanation: "Canary deployment libera nueva versión gradualmente a porcentaje pequeño de tráfico, monitoreando métricas clave. Si es exitoso, incrementa gradualmente hasta 100%. Minimiza impacto de bugs."
            }
        ]
    },
    cloud: {
        junior: [
            {
                question: "¿Qué es Cloud Computing?",
                options: [
                    "Computación que usa internet",
                    "Entrega de servicios de computación (servidores, storage, bases de datos) via internet",
                    "Almacenamiento en la nube personal",
                    "Una red social"
                ],
                correct: 1,
                explanation: "Cloud Computing es la entrega bajo demanda de recursos de TI (computación, almacenamiento, bases de datos) a través de internet con pago por uso."
            },
            {
                question: "¿Cuáles son los tres principales modelos de servicio cloud?",
                options: [
                    "Pequeño, Mediano, Grande",
                    "IaaS, PaaS, SaaS (Infrastructure, Platform, Software as a Service)",
                    "AWS, Azure, GCP",
                    "Público, Privado, Híbrido"
                ],
                correct: 1,
                explanation: "Los tres modelos de servicio son: IaaS (Infraestructura), PaaS (Plataforma), y SaaS (Software) como servicio, cada uno con diferentes niveles de gestión."
            },
            {
                question: "¿Qué es AWS S3?",
                options: [
                    "Un servidor web",
                    "Servicio de almacenamiento de objetos escalable",
                    "Una base de datos",
                    "Un servicio de email"
                ],
                correct: 1,
                explanation: "Amazon S3 (Simple Storage Service) es un servicio de almacenamiento de objetos que ofrece escalabilidad, disponibilidad, seguridad y rendimiento."
            },
            {
                question: "¿Qué es una instancia EC2 en AWS?",
                options: [
                    "Una base de datos",
                    "Un servidor virtual en la nube",
                    "Un servicio de almacenamiento",
                    "Una red privada"
                ],
                correct: 1,
                explanation: "EC2 (Elastic Compute Cloud) proporciona capacidad de computación redimensionable en forma de servidores virtuales en la nube."
            },
            {
                question: "¿Qué ventaja principal ofrece el cloud computing?",
                options: [
                    "Es gratis",
                    "Escalabilidad, pago por uso y reducción de costos de infraestructura",
                    "Es más seguro siempre",
                    "No requiere internet"
                ],
                correct: 1,
                explanation: "El cloud ofrece escalabilidad elástica, modelo de pago por uso, reducción de costos de capital, y permite enfocarse en el negocio en lugar de gestionar infraestructura."
            }
        ],
        mid: [
            {
                question: "¿Qué es 'Serverless' computing?",
                options: [
                    "Computación sin servidores físicos",
                    "Modelo donde el proveedor gestiona servidores y tú solo despliegas código (ej: AWS Lambda)",
                    "Una base de datos sin servidor",
                    "Computación offline"
                ],
                correct: 1,
                explanation: "Serverless permite ejecutar código sin gestionar servidores. El proveedor escala automáticamente y solo pagas por tiempo de ejecución (AWS Lambda, Azure Functions, Google Cloud Functions)."
            },
            {
                question: "¿Qué es un Load Balancer en cloud?",
                options: [
                    "Una herramienta de testing",
                    "Servicio que distribuye tráfico entrante entre múltiples destinos para alta disponibilidad",
                    "Un tipo de base de datos",
                    "Una red privada"
                ],
                correct: 1,
                explanation: "Un Load Balancer distribuye tráfico automáticamente entre múltiples destinos (instancias, contenedores), mejorando disponibilidad, escalabilidad y tolerancia a fallos."
            },
            {
                question: "¿Qué es una VPC (Virtual Private Cloud)?",
                options: [
                    "Una computadora virtual privada",
                    "Red virtual aislada lógicamente donde puedes lanzar recursos cloud",
                    "Un servicio de VPN",
                    "Un tipo de servidor"
                ],
                correct: 1,
                explanation: "Una VPC es una red virtual aislada donde defines tu espacio de direcciones IP, subnets, tablas de ruteo y gateways, proporcionando control completo sobre el entorno de red."
            },
            {
                question: "¿Qué es Auto Scaling en cloud?",
                options: [
                    "Escalado manual de recursos",
                    "Ajuste automático de recursos de computación basado en demanda",
                    "Una herramienta de monitoreo",
                    "Un tipo de base de datos"
                ],
                correct: 1,
                explanation: "Auto Scaling ajusta automáticamente la cantidad de recursos de computación según la demanda, manteniendo rendimiento y optimizando costos."
            },
            {
                question: "¿Qué es CDN (Content Delivery Network)?",
                options: [
                    "Una base de datos distribuida",
                    "Red de servidores distribuidos geográficamente que entregan contenido con baja latencia",
                    "Un tipo de servidor web",
                    "Una red privada virtual"
                ],
                correct: 1,
                explanation: "Un CDN es una red de servidores distribuidos globalmente que cachea y entrega contenido desde ubicaciones cercanas al usuario, reduciendo latencia y mejorando rendimiento."
            }
        ],
        senior: [
            {
                question: "Explica la arquitectura Multi-Region y cuándo implementarla",
                options: [
                    "Desplegar aplicación en múltiples regiones geográficas para alta disponibilidad y disaster recovery",
                    "Usar múltiples servidores en una región",
                    "Una técnica de backup",
                    "Un tipo de base de datos"
                ],
                correct: 0,
                explanation: "Multi-Region despliega en múltiples ubicaciones geográficas para disaster recovery, cumplimiento normativo, y baja latencia global. Requiere sincronización de datos y gestión de failover."
            },
            {
                question: "¿Qué es el patrón 'Strangler Fig' para migración cloud?",
                options: [
                    "Migrar gradualmente funcionalidades de sistema legacy a cloud, reemplazando incrementalmente",
                    "Una técnica de respaldo",
                    "Un método de testing",
                    "Una estrategia de pricing"
                ],
                correct: 0,
                explanation: "Strangler Fig migra sistemas legacy gradualmente, redirigiendo funcionalidades incrementalmente a la nueva arquitectura cloud sin reescritura completa, reduciendo riesgo."
            },
            {
                question: "Explica el concepto de 'Cloud Native' architecture",
                options: [
                    "Aplicaciones diseñadas específicamente para aprovechar características cloud: microservicios, contenedores, serverless, escalado dinámico",
                    "Cualquier aplicación en la nube",
                    "Solo aplicaciones serverless",
                    "Aplicaciones móviles"
                ],
                correct: 0,
                explanation: "Cloud Native aprovecha completamente beneficios cloud: microservicios, contenedores, orquestación, serverless, APIs, y prácticas DevOps para escalabilidad y resiliencia."
            },
            {
                question: "¿Qué es FinOps y por qué es importante en cloud?",
                options: [
                    "Práctica de gestión financiera cloud que optimiza costos mientras maximiza valor del negocio",
                    "Finanzas de operaciones tradicionales",
                    "Un servicio cloud específico",
                    "Una herramienta de contabilidad"
                ],
                correct: 0,
                explanation: "FinOps es una práctica cultural que une finanzas, tecnología y negocio para optimizar costos cloud mediante visibilidad, accountability y decisiones informadas sobre trade-offs."
            },
            {
                question: "Explica el patrón 'Circuit Breaker' en arquitecturas cloud",
                options: [
                    "Previene cascadas de fallos deteniendo llamadas a servicios fallidos, permitiendo degradación graceful",
                    "Un sistema de seguridad eléctrica",
                    "Una técnica de encriptación",
                    "Un método de balanceo de carga"
                ],
                correct: 0,
                explanation: "Circuit Breaker detecta fallos y previene llamadas repetidas a servicios problemáticos, permitiendo recuperación del sistema y evitando agotamiento de recursos en cascada."
            }
        ]
    },
    ai: {
        junior: [
            {
                question: "¿Qué es Machine Learning?",
                options: [
                    "Programar computadoras manualmente",
                    "Algoritmos que permiten a las computadoras aprender de datos sin ser explícitamente programadas",
                    "Una base de datos inteligente",
                    "Un lenguaje de programación"
                ],
                correct: 1,
                explanation: "Machine Learning es una rama de IA donde los algoritmos aprenden patrones de datos y mejoran su rendimiento con experiencia, sin programación explícita de reglas."
            },
            {
                question: "¿Cuál es la diferencia entre supervised y unsupervised learning?",
                options: [
                    "No hay diferencia",
                    "Supervised usa datos etiquetados, unsupervised encuentra patrones en datos sin etiquetar",
                    "Supervised es más fácil siempre",
                    "Unsupervised requiere más datos"
                ],
                correct: 1,
                explanation: "Supervised learning entrena con datos etiquetados (input-output conocidos). Unsupervised encuentra estructura en datos sin etiquetas (clustering, reducción dimensional)."
            },
            {
                question: "¿Qué es un dataset de entrenamiento?",
                options: [
                    "Datos para configurar servidores",
                    "Conjunto de datos usado para entrenar un modelo de machine learning",
                    "Una base de datos especial",
                    "Datos de prueba de usuario"
                ],
                correct: 1,
                explanation: "Un dataset de entrenamiento es el conjunto de datos usado para enseñar a un modelo ML, permitiéndole aprender patrones que luego aplicará a datos nuevos."
            },
            {
                question: "¿Qué es overfitting en machine learning?",
                options: [
                    "Cuando el modelo tiene demasiados datos",
                    "Cuando el modelo aprende demasiado específicamente los datos de entrenamiento y no generaliza bien",
                    "Cuando el entrenamiento es muy rápido",
                    "Un tipo de algoritmo"
                ],
                correct: 1,
                explanation: "Overfitting ocurre cuando el modelo memoriza los datos de entrenamiento incluyendo ruido, resultando en excelente rendimiento en entrenamiento pero pobre en datos nuevos."
            },
            {
                question: "¿Qué es un modelo de clasificación?",
                options: [
                    "Un modelo que organiza archivos",
                    "Un modelo que predice categorías o clases discretas",
                    "Una base de datos clasificada",
                    "Un tipo de red neuronal"
                ],
                correct: 1,
                explanation: "Un modelo de clasificación predice categorías discretas (ej: spam/no spam, gato/perro/pájaro). Es uno de los tipos fundamentales de problemas en supervised learning."
            }
        ],
        mid: [
            {
                question: "¿Qué es una red neuronal artificial?",
                options: [
                    "Una red de computadoras",
                    "Modelo computacional inspirado en neuronas biológicas, con capas de nodos interconectados",
                    "Un tipo de internet",
                    "Una base de datos neural"
                ],
                correct: 1,
                explanation: "Una red neuronal es un modelo inspirado en el cerebro, compuesto por capas de nodos (neuronas) interconectados que procesan información mediante pesos ajustables."
            },
            {
                question: "¿Qué es feature engineering?",
                options: [
                    "Diseñar características de producto",
                    "Proceso de crear, transformar o seleccionar features relevantes de datos raw para mejorar modelos",
                    "Programar nuevas funcionalidades",
                    "Una técnica de base de datos"
                ],
                correct: 1,
                explanation: "Feature engineering es el proceso de usar conocimiento del dominio para crear o transformar variables (features) que mejoren el rendimiento del modelo ML."
            },
            {
                question: "¿Qué es el concepto de 'bias-variance tradeoff'?",
                options: [
                    "Un tipo de discriminación",
                    "Balance entre error por supuestos del modelo (bias) y sensibilidad a datos de entrenamiento (variance)",
                    "Una técnica de optimización",
                    "Un método de validación"
                ],
                correct: 1,
                explanation: "Bias-variance tradeoff es el balance entre underfitting (alto bias) y overfitting (alta variance). Modelos simples tienen alto bias, complejos alta variance."
            },
            {
                question: "¿Qué es cross-validation?",
                options: [
                    "Validar datos dos veces",
                    "Técnica que divide datos en múltiples folds para entrenar/validar, obteniendo estimación robusta del rendimiento",
                    "Una forma de testing manual",
                    "Un tipo de base de datos"
                ],
                correct: 1,
                explanation: "Cross-validation divide datos en k folds, entrenando k veces usando diferentes combinaciones para train/validation, obteniendo estimación más robusta del rendimiento real."
            },
            {
                question: "¿Qué es transfer learning?",
                options: [
                    "Transferir datos entre servidores",
                    "Reutilizar modelo pre-entrenado en un task similar, adaptándolo para nueva tarea",
                    "Una técnica de migración",
                    "Un protocolo de comunicación"
                ],
                correct: 1,
                explanation: "Transfer learning aprovecha conocimiento de un modelo pre-entrenado (ej: ImageNet) adaptándolo a una nueva tarea relacionada, reduciendo datos y tiempo de entrenamiento necesarios."
            }
        ],
        senior: [
            {
                question: "Explica la arquitectura Transformer y su impacto en NLP",
                options: [
                    "Arquitectura basada en mecanismos de atención sin recurrencia, revolucionó NLP (BERT, GPT)",
                    "Un tipo de robot",
                    "Una técnica de transformación de datos",
                    "Un framework de deep learning"
                ],
                correct: 0,
                explanation: "Transformers usan self-attention para procesar secuencias en paralelo sin recurrencia. Revolucionaron NLP (BERT, GPT, T5) y ahora dominan también visión (ViT) y multimodal."
            },
            {
                question: "¿Qué es Reinforcement Learning y en qué se diferencia de supervised learning?",
                options: [
                    "Aprendizaje mediante recompensas por acciones en un entorno, sin etiquetas explícitas",
                    "Una forma de validación",
                    "Aprendizaje con supervisión estricta",
                    "Una técnica de deep learning"
                ],
                correct: 0,
                explanation: "Reinforcement Learning entrena agentes mediante recompensas/penalizaciones por acciones en un entorno. A diferencia de supervised, no tiene etiquetas correctas explícitas, aprende por exploración."
            },
            {
                question: "Explica el concepto de 'embedding' en deep learning",
                options: [
                    "Representaciones vectoriales densas de baja dimensión que capturan semántica de datos de alta dimensión",
                    "Insertar código en aplicaciones",
                    "Una técnica de compresión",
                    "Un tipo de base de datos"
                ],
                correct: 0,
                explanation: "Embeddings son representaciones vectoriales densas aprendidas que mapean entidades de alta dimensión (palabras, imágenes) a espacios continuos de baja dimensión preservando relaciones semánticas."
            },
            {
                question: "¿Qué es el problema de 'vanishing gradients' y cómo se mitiga?",
                options: [
                    "Gradientes que se vuelven muy pequeños en redes profundas, dificultando entrenamiento; mitigado con LSTM, ResNet, batch normalization",
                    "Pérdida de datos durante entrenamiento",
                    "Un error de programación",
                    "Un problema de hardware"
                ],
                correct: 0,
                explanation: "Vanishing gradients ocurre cuando gradientes se vuelven extremadamente pequeños en backpropagation de redes profundas. Se mitiga con arquitecturas (LSTM, ResNet), normalizaciones y activaciones apropiadas."
            },
            {
                question: "Explica MLOps y su importancia en sistemas ML de producción",
                options: [
                    "Prácticas DevOps aplicadas a ML: versionado de datos/modelos, CI/CD para ML, monitoreo de drift",
                    "Operaciones manuales de ML",
                    "Una herramienta específica",
                    "Un framework de entrenamiento"
                ],
                correct: 0,
                explanation: "MLOps aplica principios DevOps a ML: automatización de pipelines, versionado de datos/modelos, monitoreo de performance/drift, reentrenamiento automático, asegurando reproducibilidad y confiabilidad en producción."
            }
        ]
    }
};
