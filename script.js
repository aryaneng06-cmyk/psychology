// ========== SLIDE ENGINE ==========
let current = 0;
const slides = document.querySelectorAll('.slide');
const total = slides.length;
const progressFill = document.getElementById('progress-fill');
const counter = document.getElementById('slide-counter');

function updateUI() {
  progressFill.style.width = ((current + 1) / total * 100) + '%';
  counter.textContent = `${current + 1} / ${total}`;
  document.getElementById('prev-btn').style.opacity = current === 0 ? '0.25' : '1';
  document.getElementById('next-btn').style.opacity = current === total - 1 ? '0.25' : '1';
}

let isAnimating = false;

function changeSlide(dir) {
  if (isAnimating) return;
  const next = current + dir;
  if (next < 0 || next >= total) return;

  isAnimating = true;
  const currentSlide = slides[current];
  const nextSlide = slides[next];

  // Remove active from current slide with exit direction
  currentSlide.classList.remove('active');
  if (dir > 0) {
    currentSlide.classList.add('exit-up');
  }

  // Show next slide
  nextSlide.classList.add('active');

  // Clean up after transition
  setTimeout(() => {
    currentSlide.classList.remove('exit-up');
    isAnimating = false;
  }, 700);

  current = next;
  updateUI();
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
    e.preventDefault();
    changeSlide(1);
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault();
    changeSlide(-1);
  }
  // Press 'f' for fullscreen
  if (e.key === 'f' || e.key === 'F') {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }
});

// Touch/swipe support
let touchStartX = 0;
let touchStartY = 0;
document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
  touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  const dy = e.changedTouches[0].screenY - touchStartY;
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
    changeSlide(dx < 0 ? 1 : -1);
  }
}, { passive: true });

// Initialize
updateUI();
