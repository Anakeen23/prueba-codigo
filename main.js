// ============================
//  VÓRTEX — main.js
// ============================

/* ---------- NAVBAR HAMBURGER ---------- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ---------- NAVBAR SCROLL ---------- */
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  navbar.style.boxShadow = window.scrollY > 50
    ? '0 4px 30px rgba(0,0,0,0.5)'
    : 'none';
});

/* ---------- MINI PLAYER ---------- */
const albums = {
  'Eclipse Total': ['Fuego Interior', 'Sin Retorno', 'Tormenta', 'La Caída'],
  'Oscuridad':     ['Noche Eterna', 'Vacío', 'Sombra', 'Abismo'],
  'Primer Golpe':  ['Despertar', 'Raíces', 'Horizonte', 'Comienzo'],
};

let currentAlbum  = null;
let currentIndex  = 0;
let isPlaying     = false;
let progressTimer = null;
let progressVal   = 0;

function reproducir(album) {
  currentAlbum = album;
  currentIndex = 0;
  isPlaying = true;
  actualizarPlayer();
  iniciarProgreso();
}

function actualizarPlayer() {
  const trackEl  = document.getElementById('playerTrack');
  const albumEl  = document.getElementById('playerAlbum');
  const disc     = document.getElementById('playerDisc');
  const playBtn  = document.getElementById('playBtn');

  albumEl.textContent = currentAlbum || '—';
  trackEl.textContent = currentAlbum
    ? albums[currentAlbum][currentIndex]
    : 'Selecciona un álbum';

  disc.classList.toggle('spinning', isPlaying);
  playBtn.textContent = isPlaying ? '⏸' : '▶';
}

function togglePlay() {
  if (!currentAlbum) return;
  isPlaying = !isPlaying;
  if (isPlaying) {
    iniciarProgreso();
  } else {
    clearInterval(progressTimer);
  }
  actualizarPlayer();
}

function nextTrack() {
  if (!currentAlbum) return;
  currentIndex = (currentIndex + 1) % albums[currentAlbum].length;
  reiniciarProgreso();
  actualizarPlayer();
}

function prevTrack() {
  if (!currentAlbum) return;
  currentIndex = (currentIndex - 1 + albums[currentAlbum].length) % albums[currentAlbum].length;
  reiniciarProgreso();
  actualizarPlayer();
}

function iniciarProgreso() {
  clearInterval(progressTimer);
  progressVal = 0;
  const bar = document.getElementById('progress');
  bar.style.width = '0%';

  // Simula 20 segundos por canción
  progressTimer = setInterval(() => {
    progressVal += 0.5; // 0.5% cada 100ms → 100% en 20s
    bar.style.width = progressVal + '%';
    if (progressVal >= 100) {
      nextTrack();
    }
  }, 100);
}

function reiniciarProgreso() {
  if (isPlaying) iniciarProgreso();
  else {
    progressVal = 0;
    document.getElementById('progress').style.width = '0%';
  }
}

/* ---------- FORMULARIO CONTACTO ---------- */
function enviarForm(e) {
  e.preventDefault();
  const msg = document.getElementById('formMsg');
  msg.textContent = '✅ Mensaje enviado. ¡Gracias por escribirnos!';
  e.target.reset();
  setTimeout(() => msg.textContent = '', 4000);
}

/* ---------- ANIMACIÓN DE ENTRADA ---------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity    = '1';
      entry.target.style.transform  = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.album-card, .show-item, .miembro-card').forEach(el => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
