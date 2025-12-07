// =======================
// 1. MENSAJE PERSONALIZADO EN ESPAÑOL / INGLÉS
// =======================

const welcomeEl = document.getElementById('welcome-message');
const langBtn   = document.querySelector('.lang-btn');

let currentLang = 'es'; // idioma inicial

function getGreeting(lang) {
  const hour = new Date().getHours();
  let greeting = '';

  if (hour < 12) {
    greeting = (lang === 'es') ? 'Buenos días' : 'Good morning';
  } else if (hour < 18) {
    greeting = (lang === 'es') ? 'Buenas tardes' : 'Good afternoon';
  } else {
    greeting = (lang === 'es') ? 'Buenas noches' : 'Good evening';
  }

  if (lang === 'es') {
    return `${greeting}, bienvenido al Festival Petronio Álvarez.`;
  } else {
    return `${greeting}, welcome to the Petronio Álvarez Festival.`;
  }
}

function updateWelcomeMessage() {
  if (welcomeEl) {
    welcomeEl.textContent = getGreeting(currentLang);
  }
}

// Mensaje inicial
updateWelcomeMessage();

// Botón EN/ES para cambiar idioma
if (langBtn) {
  langBtn.addEventListener('click', () => {
    currentLang = (currentLang === 'es') ? 'en' : 'es';
    updateWelcomeMessage();
  });
}

// =======================
// 2. MENÚ DESPLEGABLE (mouseover / mouseout)
// =======================

const navItem       = document.querySelector('.has-dropdown');
const dropdownMenu  = document.getElementById('menu-programacion');

if (navItem && dropdownMenu) {
  navItem.addEventListener('mouseover', () => {
    dropdownMenu.style.display = 'block';
  });

  navItem.addEventListener('mouseout', () => {
    dropdownMenu.style.display = 'none';
  });
}

// =======================
// 3. SLIDER DE IMÁGENES (setInterval + controles manuales)
// =======================

const slides      = document.querySelectorAll('.slide');
const prevButton  = document.getElementById('prev-slide');
const nextButton  = document.getElementById('next-slide');

let currentIndex = 0;
let sliderInterval = null;

function mostrarSlide(index) {
  if (!slides.length) return;

  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}

function siguienteSlide() {
  if (!slides.length) return;
  currentIndex = (currentIndex + 1) % slides.length;
  mostrarSlide(currentIndex);
}

function anteriorSlide() {
  if (!slides.length) return;
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  mostrarSlide(currentIndex);
}

// Controles manuales
if (nextButton) {
  nextButton.addEventListener('click', () => {
    siguienteSlide();
    reiniciarIntervalo();
  });
}

if (prevButton) {
  prevButton.addEventListener('click', () => {
    anteriorSlide();
    reiniciarIntervalo();
  });
}

// Intervalo automático
function iniciarIntervalo() {
  sliderInterval = setInterval(siguienteSlide, 4000); // cada 4 segundos
}

function reiniciarIntervalo() {
  if (sliderInterval) clearInterval(sliderInterval);
  iniciarIntervalo();
}

// Inicializar slider
if (slides.length) {
  mostrarSlide(currentIndex);
  iniciarIntervalo();
}
