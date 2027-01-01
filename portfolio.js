const page = document.documentElement;
const language = document.querySelector('#language');
const theme = document.querySelector('#theme');
const motion = document.querySelector('#motion');
const landscape = document.querySelector('.landscape');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const spanish = {
  'about-link': 'Sobre mí',
  role: 'Desarrollador full stack',
  bio: 'Desarrollo aplicaciones web, desde la interfaz que usan las personas hasta los servicios y las bases de datos que la sostienen.',
  'intro-link': 'Sobre mí ↓',
  'about-title': 'Sobre mí',
  'about-text': 'Soy desarrollador full stack y busco nuevas oportunidades. Me gusta cuidar los detalles que facilitan el uso de una aplicación, desde un formulario claro hasta el guardado de los datos.'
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
  theme.textContent = night ? (isSpanish ? '☀ Día' : '☀ Day') : (isSpanish ? '☾ Noche' : '☾ Night');

  landscape.classList.toggle('paused', !moving);
  landscape.classList.toggle('playing', moving);
  motion.textContent = moving ? (isSpanish ? 'Ⅱ Pausar' : 'Ⅱ Pause') : (isSpanish ? '▶ Animar' : '▶ Play');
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
  document.title = 'Lucas · ' + content.role;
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
