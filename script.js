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

// ========== CONFORMITY TRAP (Slide 12 Embedded) ==========
(function () {
  const trapCard = document.getElementById('trapCard');
  const trapBtnLogic = document.getElementById('trapBtnLogic');
  const trapBtnBuy = document.getElementById('trapBtnBuy');
  const trapBtnRow = document.getElementById('trapBtnRow');
  const trapSwarm = document.getElementById('trapSwarm');
  const trapQuoteOverlay = document.getElementById('trapQuoteOverlay');
  const trapViewerBar = document.getElementById('trapViewerBar');
  const trapViewerCount = document.getElementById('trapViewerCount');
  const trapTicker = document.getElementById('trapTicker');
  const trapPurchaseCounter = document.getElementById('trapPurchaseCounter');
  const trapPurchaseCity = document.getElementById('trapPurchaseCity');
  const trapUrgencyFill = document.getElementById('trapUrgencyFill');
  const trapUrgencyLabel = document.getElementById('trapUrgencyLabel');

  if (!trapCard) return; // guard

  let swarmInterval = null, viewerInterval = null, purchaseInterval = null, urgencyInterval = null;
  let isTrapped = false, notifCount = 0;
  const MAX = 14;

  const msgs = [
    "🛒 Someone just bought Labubu!",
    "🔥 10K viewing this!",
    "💜 Lisa carries this!",
    "⚡ 3 sold in 2 min!",
    "📦 Only 2 left!",
    "🏆 #1 Trending",
    "💫 Your friend bought one!",
    "🚨 Price up in 4 min!",
    "✨ 98% recommend!",
    "🔔 15 added to cart!",
    "🎉 Selling out AGAIN!",
    "⏰ Won't be restocked!",
    "🛍 Almost gone!",
    "💕 50K+ happy owners!"
  ];

  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Pune', 'Hyderabad', 'Kolkata', 'Jaipur', 'Ahmedabad', 'Lucknow'];

  function spawnNotif() {
    if (notifCount >= MAX) return;
    notifCount++;
    const n = document.createElement('div');
    n.className = 'trap-notif';
    n.textContent = msgs[Math.floor(Math.random() * msgs.length)];
    n.style.left = (Math.random() * 60 + 10) + '%';
    n.style.top = (Math.random() * 60 + 10) + '%';
    n.style.animationDelay = (Math.random() * .3) + 's';
    trapSwarm.appendChild(n);
    setTimeout(() => n.remove(), 3500);
  }

  function startSwarm() {
    if (swarmInterval) return;
    for (let i = 0; i < 3; i++) setTimeout(() => spawnNotif(), i * 120);
    swarmInterval = setInterval(spawnNotif, 500);
  }

  function stopSwarm() { clearInterval(swarmInterval); swarmInterval = null; notifCount = 0; }

  function startViewer() {
    trapViewerBar.classList.add('show');
    let c = 4821;
    viewerInterval = setInterval(() => { c += Math.floor(Math.random() * 25) + 5; trapViewerCount.textContent = c.toLocaleString(); }, 700);
  }
  function stopViewer() { trapViewerBar.classList.remove('show'); clearInterval(viewerInterval); viewerInterval = null; trapViewerCount.textContent = '4,821'; }

  function startPurchaseCounter() {
    trapPurchaseCounter.classList.add('show');
    purchaseInterval = setInterval(() => {
      trapPurchaseCity.textContent = cities[Math.floor(Math.random() * cities.length)];
      // Flash effect
      trapPurchaseCounter.style.opacity = '0';
      setTimeout(() => { trapPurchaseCounter.style.opacity = '1'; }, 150);
    }, 2500);
  }

  function stopPurchaseCounter() {
    trapPurchaseCounter.classList.remove('show');
    clearInterval(purchaseInterval);
    purchaseInterval = null;
    trapPurchaseCity.textContent = 'Mumbai';
  }

  function startUrgency() {
    let pct = 92;
    urgencyInterval = setInterval(() => {
      pct = Math.min(pct + Math.random() * 1.5, 99);
      trapUrgencyFill.style.width = pct + '%';
      trapUrgencyLabel.textContent = '🔥 ' + Math.round(pct) + '% claimed';
    }, 1200);
  }

  function stopUrgency() {
    clearInterval(urgencyInterval);
    urgencyInterval = null;
    trapUrgencyFill.style.width = '92%';
    trapUrgencyLabel.textContent = '🔥 92% claimed';
  }

  function activate() {
    if (isTrapped) return;
    isTrapped = true;
    trapCard.classList.add('trap-active');
    trapBtnRow.classList.add('trap-active');
    startSwarm(); startViewer(); startPurchaseCounter(); startUrgency();
    trapTicker.classList.add('show');
    setTimeout(() => { if (isTrapped) trapQuoteOverlay.classList.add('show'); }, 1200);
  }

  function deactivate() {
    isTrapped = false;
    trapCard.classList.remove('trap-active');
    trapBtnRow.classList.remove('trap-active');
    stopSwarm(); stopViewer(); stopPurchaseCounter(); stopUrgency();
    trapQuoteOverlay.classList.remove('show');
    trapTicker.classList.remove('show');
  }

  trapBtnLogic.addEventListener('mouseenter', activate);
  trapCard.addEventListener('mouseleave', () => { setTimeout(() => { if (!trapCard.matches(':hover')) deactivate(); }, 300); });

  trapBtnBuy.addEventListener('click', () => {
    trapBtnBuy.textContent = '🧠 Social proof works.';
    trapBtnBuy.style.fontSize = '.6rem';
    setTimeout(() => { trapBtnBuy.innerHTML = '🛒 BUY NOW<br><span style="font-size:.48rem;font-weight:400;opacity:.8;">Selling Out!</span>'; trapBtnBuy.style.fontSize = ''; }, 2000);
  });

  // Touch support
  trapBtnLogic.addEventListener('touchstart', (e) => { e.preventDefault(); isTrapped ? deactivate() : activate(); }, { passive: false });
})();
