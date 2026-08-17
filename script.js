/**
 * Animated Hindu Wedding Invitation
 * Galam Venkata Naga Raju & Medaboina Vasundhara
 * Completely flat folder structure
 */

(function () {
  'use strict';

  const opening = document.getElementById('opening');
  const bookExperience = document.getElementById('bookExperience');
  const book = document.getElementById('book');
  const pages = Array.from(document.querySelectorAll('.page'));
  const openBtn = document.getElementById('openInvitation');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const currentPageEl = document.getElementById('currentPage');
  const totalPagesEl = document.getElementById('totalPages');
  const musicToggle = document.getElementById('musicToggle');
  const bgMusic = document.getElementById('bgMusic');
  const particlesContainer = document.getElementById('particles');

  const TOTAL_PAGES = pages.length;
  let currentPage = 0;
  let isAnimating = false;
  let musicPlaying = false;
  let touchStartX = 0;
  let touchEndX = 0;

  totalPagesEl.textContent = TOTAL_PAGES;

  // ===== Opening Sequence =====
  const scenes = document.querySelectorAll('.scene');

  function showScene(index) {
    scenes.forEach((s, i) => {
      s.classList.toggle('active', i === index);
    });
  }

  function runOpeningSequence() {
    setTimeout(() => showScene(1), 2800);
    setTimeout(() => showScene(2), 5800);
    setTimeout(() => showScene(3), 8800);
  }

  setTimeout(runOpeningSequence, 400);

  // ===== Open Invitation =====
  openBtn.addEventListener('click', () => {
    opening.classList.add('hidden');
    bookExperience.classList.remove('hidden');
    initBook();
    startParticles();
    tryPlayMusic();
  });

  // ===== Book Logic =====
  function initBook() {
    pages.forEach((page, i) => {
      page.classList.remove('active', 'turned', 'upcoming');
      if (i === 0) page.classList.add('active');
      else page.classList.add('upcoming');
    });
    currentPage = 0;
    updateNav();
  }

  function goToPage(index) {
    if (isAnimating || index < 0 || index >= TOTAL_PAGES || index === currentPage) return;
    isAnimating = true;

    const direction = index > currentPage ? 1 : -1;
    const current = pages[currentPage];
    const next = pages[index];

    if (direction === 1) {
      current.classList.remove('active');
      current.classList.add('turned');
      next.classList.remove('upcoming');
      next.classList.add('active');
    } else {
      current.classList.remove('active');
      current.classList.add('upcoming');
      next.classList.remove('turned');
      next.classList.add('active');
    }

    currentPage = index;
    updateNav();

    if (next.classList.contains('photo-page')) {
      const img = next.querySelector('img');
      if (img) {
        img.style.animation = 'none';
        img.offsetHeight;
        img.style.animation = '';
      }
      const sweep = next.querySelector('.light-sweep');
      if (sweep) {
        sweep.style.animation = 'none';
        sweep.offsetHeight;
        sweep.style.animation = '';
      }
    }

    setTimeout(() => { isAnimating = false; }, 950);
  }

  function updateNav() {
    currentPageEl.textContent = currentPage + 1;
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === TOTAL_PAGES - 1;
  }

  prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
  nextBtn.addEventListener('click', () => goToPage(currentPage + 1));

  document.addEventListener('keydown', (e) => {
    if (bookExperience.classList.contains('hidden')) return;
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      goToPage(currentPage + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPage(currentPage - 1);
    }
  });

  // Touch / Swipe
  book.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  book.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) < 50) return;
    if (diff > 0) goToPage(currentPage + 1);
    else goToPage(currentPage - 1);
  }, { passive: true });

  // Click edges
  book.addEventListener('click', (e) => {
    if (isAnimating) return;
    const rect = book.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x > rect.width * 0.7) goToPage(currentPage + 1);
    else if (x < rect.width * 0.3) goToPage(currentPage - 1);
  });

  // ===== Particles =====
  function createPetal() {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.animationDuration = (8 + Math.random() * 10) + 's';
    petal.style.animationDelay = Math.random() * 2 + 's';
    petal.style.opacity = 0.4 + Math.random() * 0.4;
    petal.style.transform = `scale(${0.6 + Math.random() * 0.6})`;
    particlesContainer.appendChild(petal);
    setTimeout(() => petal.remove(), 18000);
  }

  function createParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (6 + Math.random() * 8) + 's';
    p.style.animationDelay = Math.random() * 3 + 's';
    particlesContainer.appendChild(p);
    setTimeout(() => p.remove(), 15000);
  }

  function startParticles() {
    for (let i = 0; i < 8; i++) {
      setTimeout(() => createPetal(), i * 200);
      setTimeout(() => createParticle(), i * 300);
    }
    setInterval(() => {
      if (Math.random() > 0.4) createPetal();
      if (Math.random() > 0.5) createParticle();
    }, 1200);
  }

  // ===== Music =====
  function tryPlayMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0.35;
    bgMusic.play().then(() => {
      musicPlaying = true;
      musicToggle.classList.add('playing');
    }).catch(() => {});
  }

  musicToggle.addEventListener('click', () => {
    if (!bgMusic) return;
    if (musicPlaying) {
      bgMusic.pause();
      musicPlaying = false;
      musicToggle.classList.remove('playing');
    } else {
      bgMusic.play().then(() => {
        musicPlaying = true;
        musicToggle.classList.add('playing');
      }).catch(() => {
        alert('Optional: place wedding-music.mp3 in the same folder for background music.');
      });
    }
  });

  // Reduced motion: skip long opening
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scenes.forEach((s, i) => s.classList.toggle('active', i === 3));
  }

})();
