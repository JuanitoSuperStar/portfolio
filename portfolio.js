const page = document.documentElement;
const language = document.querySelector('#language');
const theme = document.querySelector('#theme');
const motion = document.querySelector('#motion');
const landscape = document.querySelector('.landscape');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const spanish = {
  "about-link": "Sobre mí",
  "contact-link": "Contacto",
  "role": "Desarrollador full stack",
  "bio": "Desarrollo interfaces con React y APIs REST con TypeScript, Node.js y NestJS.",
  "intro-link": "Mi experiencia",
  "about-title": "Sobre mí",
  "about-text": "Me gusta seguir una funcionalidad desde el contrato de la API hasta la última prueba en el navegador. En Jalasoft trabajé en el frontend y el backend de Loyalty Network, una plataforma donde las marcas crean campañas y recompensan a sus clientes.",
  "languages": "Mi lengua materna es el español. También trabajo en inglés.",
  "data-title": "Datos",
  "testing-title": "Pruebas y despliegue",
  "experience-title": "Experiencia",
  "job-title": "Desarrollador full stack",
  "job-feature": "Lideré la eliminación de la opción de obtener recompensas mediante facturas. Coordiné los cambios en el backend, la consola de las marcas y las pruebas automatizadas.",
  "job-api": "Desarrollé servicios con NestJS, definí contratos OpenAPI, preparé migraciones de PostgreSQL e integré Keycloak para la autenticación. También creé pantallas en React adaptadas al español de Bolivia.",
  "job-monitoring": "Configuré la observabilidad con OpenTelemetry y Grafana para consultar métricas, registros y trazas con Prometheus, Loki y Tempo.",
  "projects-title": "Proyectos universitarios",
  "qatu": "Implementé el inicio de sesión, el carrito y el proceso de compra. También configuré contenedores Docker y automaticé el despliegue con GitLab CI/CD.",
  "paper": "El equipo migró la autenticación, el procesamiento de documentos y las notificaciones de un monolito a servicios independientes. Usamos el patrón Strangler Fig para mantener el sistema en funcionamiento durante la transición.",
  "uno": "Diseñé el backend, implementé las reglas por turnos y creé endpoints para jugadores, partidas y jugadas. Validé las reglas con pruebas unitarias y funcionales.",
  "ideas": "Desarrollé dos APIs para gestionar ideas y usuarios y las conecté a un sistema existente en Java. Escribí pruebas de integración para comprobar la consistencia de los datos entre servicios.",
  "education-title": "Formación",
  "degree": "Licenciatura en Ingeniería de Software Comercial",
  "studies": "2022–Actualidad",
  "systems": "Ingeniería de Sistemas",
  "contact-title": "Contacto"
};

const english = Object.fromEntries(
  Object.keys(spanish).map(id => [id, document.getElementById(id).textContent])
);

const englishScene = landscape.getAttribute('aria-label');
let moving = !reducedMotion.matches;

function updateControls() {
  const isSpanish = page.lang === 'es';
  const night = page.classList.contains('night');
  theme.setAttribute('aria-pressed', night);
  theme.textContent = night ? (isSpanish ? 'Día' : 'Day') : (isSpanish ? 'Noche' : 'Night');

  landscape.classList.toggle('paused', !moving);
  landscape.classList.toggle('playing', moving);
  motion.textContent = moving ? (isSpanish ? 'Pausar' : 'Pause') : (isSpanish ? 'Animar' : 'Play');
}

language.addEventListener('click', () => {
  const isSpanish = page.lang === 'en';
  page.lang = isSpanish ? 'es' : 'en';
  language.lang = isSpanish ? 'en' : 'es';
  language.textContent = language.lang.toUpperCase();
  language.setAttribute('aria-label', isSpanish ? 'Switch to English' : 'Cambiar a español');

  const content = isSpanish ? spanish : english;
  for (const [id, text] of Object.entries(content)) {
    document.getElementById(id).textContent = text;
  }
  document.querySelector('meta[name="description"]').content = isSpanish
    ? 'Lucas Merida, desarrollador full stack. Conoce mi trabajo con React, NestJS y APIs REST en Jalasoft y Jala University.'
    : 'Lucas Merida, full-stack developer. Explore my work with React, NestJS and REST APIs at Jalasoft and Jala University.';
  document.title = 'Lucas Merida · ' + content.role;
  document.querySelector('#greeting').firstChild.textContent = isSpanish ? 'Hola, soy Lucas' : 'Hi, I’m Lucas';
  landscape.setAttribute('aria-label', isSpanish
    ? 'Cochabamba al atardecer con el Cristo de la Concordia y el teleférico'
    : englishScene);
  updateControls();
});

theme.addEventListener('click', () => {
  page.classList.toggle('night');
  updateControls();
});

motion.addEventListener('click', () => {
  moving = !moving;
  updateControls();
});

reducedMotion.addEventListener('change', event => {
  moving = !event.matches;
  updateControls();
});

updateControls();
