document.addEventListener('DOMContentLoaded', () => {

  // 1. Configuração do Carrossel
  const track = document.querySelector('.carousel-track');
  const slides = Array.from(track.children);
  const nextBtn = document.querySelector('.carousel-btn.next');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  let currentIndex = 0;

  const updateSlidePosition = () => {
    const slideWidth = slides[0].getBoundingClientRect().width;
    track.style.transform = `translateX(-${slideWidth * currentIndex}px)`;
  };

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlidePosition();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlidePosition();
  });

  // Autoplay Carrossel
  let autoplay = setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlidePosition();
  }, 4000);

  // Pausar autoplay ao interagir
  [nextBtn, prevBtn].forEach(btn => {
    btn.addEventListener('click', () => {
      clearInterval(autoplay);
      autoplay = setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlidePosition();
      }, 4000);
    });
  });

  window.addEventListener('resize', updateSlidePosition);

  // 2. Contador de Tempo (Data de Início)
  // Define uma data inicial fixa ou usa localStorage
  let startDateStr = localStorage.getItem('startDateEternal');
  if (!startDateStr) {
    const now = new Date();
    // Exemplo: 18 dias atrás (ajuste conforme necessário)
    const startDate = new Date(now.getTime() - 18 * 24 * 60 * 60 * 1000);
    localStorage.setItem('startDateEternal', startDate.toISOString());
    startDateStr = startDate.toISOString();
  }

  const startDate = new Date(startDateStr);

  const updateCountdown = () => {
    const now = new Date();
    const diff = now - startDate;

    const seconds = Math.floor(diff / 1000) % 60;
    const minutes = Math.floor(diff / (1000 * 60)) % 60;
    const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24)) % 30;
    const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30.44)); // Cálculo aproximado

    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('months').textContent = months.toString().padStart(2, '0');
  };

  setInterval(updateCountdown, 1000);
  updateCountdown();

  // 3. Animação de Scroll (Intersection Observer)
  const fadeElements = document.querySelectorAll('.fade-in');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Para de observar após aparecer
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => observer.observe(el));

  // 4. Sistema de Partículas Modernas (Corações/Estrelas brilhantes)
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particlesArray = [];

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 1;
      this.speedX = Math.random() * 1 - 0.5;
      this.speedY = Math.random() * -1 - 0.5; // Flutua para cima
      this.opacity = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 ? '#FF416C' : '#FF4B2B';
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Resetar quando sair da tela
      if (this.y < 0) {
        this.y = canvas.height;
        this.x = Math.random() * canvas.width;
      }
      if (this.x < 0 || this.x > canvas.width) {
        this.speedX *= -1;
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.fill();

      // Efeito de brilho
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
    }
  }

  function initParticles() {
    particlesArray = [];
    const numberOfParticles = (canvas.width * canvas.height) / 15000;
    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle());
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }
    requestAnimationFrame(animateParticles);
  }

  initParticles();
  animateParticles();
});