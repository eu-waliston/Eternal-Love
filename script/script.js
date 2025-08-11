const heartsContainer = document.querySelector('.hearts-container');

const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
let currentIndex = 0;

function updateSlidePosition() {
  const slideWidth = slides[0].getBoundingClientRect().width;
  track.style.transform = `translateX(-${slideWidth * currentIndex}px)`;
}

// Botão próximo
nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlidePosition();
});

// Botão anterior
prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlidePosition();
});

// Autoplay a cada 3 segundos
setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlidePosition();
}, 3000);

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');

  // Posição horizontal aleatória
  heart.style.left = Math.random() * 100 + 'vw';

  // Duração aleatória entre 4 e 8 segundos
  const duration = 4 + Math.random() * 4;
  heart.style.animationDuration = duration + 's';

  // Começa imediatamente, sem delay
  heart.style.animationDelay = '0s';

  heartsContainer.appendChild(heart);

  // Remove o coração depois que a animação termina
  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

// Cria um coração a cada 400ms
setInterval(createHeart, 400);

// Tenta pegar a data inicial do localStorage
let startDateStr = localStorage.getItem('startDate');
let startDate;

if (startDateStr) {
  // Se já tem data salva, usa ela
  startDate = new Date(startDateStr);
} else {
  // Se não tem, define como agora menos 18 dias e salva
  const now = new Date();
  startDate = new Date(now.getTime() - 18 * 24 * 60 * 60 * 1000);
  localStorage.setItem('startDate', startDate.toISOString());
}

function updateCountdown() {
  const current = new Date();
  let diff = current - startDate;

  const seconds = Math.floor(diff / 1000) % 60;
  const minutes = Math.floor(diff / (1000 * 60)) % 60;
  const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24)) % 30;
  const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30));

  document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
  document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
  document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
  document.getElementById('days').textContent = days.toString().padStart(2, '0');
  document.getElementById('months').textContent = months.toString().padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();


setInterval(updateCountdown, 1000);
updateCountdown();
updateSlidePosition();
