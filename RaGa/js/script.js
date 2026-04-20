/* ====================================================
   WEDDING WEBSITE — script.js
   Gagan & Rachna | April 29, 2026
   ==================================================== */

// ── Wedding date target ──────────────────────────────
const WEDDING_DATE = new Date('2026-04-29T10:00:00');

// ── DOM refs ─────────────────────────────────────────
const navbar       = document.getElementById('navbar');
const themeToggle  = document.getElementById('themeToggle');
const themeIcon    = document.getElementById('themeIcon');
const musicToggle  = document.getElementById('musicToggle');
const bgMusic      = document.getElementById('bgMusic');
const navHamburger = document.getElementById('navHamburger');
const navMobile    = document.getElementById('navMobile');
const canvas       = document.getElementById('particleCanvas');
const ctx          = canvas.getContext('2d');

// ── Intro refs ───────────────────────────────────────
const introOverlay = document.getElementById('cinematicIntro');
const introLine1   = document.getElementById('introLine1');
const introLine2   = document.getElementById('introLine2');
const enterBtn     = document.getElementById('enterBtn');
const skipIntro    = document.getElementById('skipIntro');
const sparklesCont = document.getElementById('introSparkles');
const mainContent  = document.getElementById('mainContent');

// ── Resize canvas ────────────────────────────────────
function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// =======================================================
//  STICKY NAV + SCROLL INDICATOR
// =======================================================
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  // Update Scroll Progress Bar
  const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollProg = document.getElementById('scrollProgress');
  if (scrollProg) scrollProg.style.width = (winScroll / height) * 100 + '%';
});

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      if (navMobile.classList.contains('open')) toggleMobileMenu();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// =======================================================
//  DARK / LIGHT THEME TOGGLE
// =======================================================
const MOON_SVG = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;
const SUN_SVG  = `<circle cx="12" cy="12" r="5"/>
  <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
  <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>`;

let isDark = false;
themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeIcon.innerHTML = isDark ? SUN_SVG : MOON_SVG;
  themeIcon.setAttribute('stroke-width', isDark ? '2.2' : '2');
  // Glow star burst if switching to dark
  if (isDark) createGlowBurst();
});

function createGlowBurst() {
  for (let i = 0; i < 20; i++) {
    stars.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: (Math.random() - 0.5) * 8,
      vy: (Math.random() - 0.5) * 8,
      size: Math.random() * 3 + 1,
      alpha: 1,
      color: `hsl(${45 + Math.random() * 20}, 80%, 70%)`,
      type: 'star'
    });
  }
}

// =======================================================
//  MOBILE MENU
// =======================================================
function toggleMobileMenu() {
  navMobile.classList.toggle('open');
  navHamburger.classList.toggle('open');
}
navHamburger.addEventListener('click', toggleMobileMenu);

// =======================================================
//  COUNTDOWN TIMER
// =======================================================
const cdDays  = document.getElementById('cdDays');
const cdHours = document.getElementById('cdHours');
const cdMins  = document.getElementById('cdMins');
const cdSecs  = document.getElementById('cdSecs');
const cdMsg   = document.getElementById('countdownMsg');

let confettiFired = false;

function pad2(n) { return String(n).padStart(2, '0'); }

function updateCountdown() {
  const now  = new Date();
  const diff = WEDDING_DATE - now;

  if (diff <= 0) {
    cdDays.textContent  = '00';
    cdHours.textContent = '00';
    cdMins.textContent  = '00';
    cdSecs.textContent  = '00';
    cdMsg.textContent   = '🎊 The celebration has begun! 🎊';
    if (!confettiFired) {
      confettiFired = true;
      fireConfetti();
    }
    return;
  }

  const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins  = Math.floor((diff / (1000 * 60)) % 60);
  const secs  = Math.floor((diff / 1000) % 60);

  cdDays.textContent  = pad2(days);
  cdHours.textContent = pad2(hours);
  cdMins.textContent  = pad2(mins);
  cdSecs.textContent  = pad2(secs);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// =======================================================
//  PARTICLE SYSTEM (Petals + Confetti + Stars)
// =======================================================
const particles = [];
const stars     = [];

// ── Petal click ─────────────────────────────────────
const PETAL_COLORS = ['#E8B4B8','#F5C842','#C9A84C','#D8A0B0','#F0D8C8','#C9E8C8'];

document.addEventListener('click', e => {
  // Don't spawn during button clicks
  if (e.target.closest('button, a, iframe, input')) return;
  for (let i = 0; i < 8; i++) {
    particles.push(createPetal(e.clientX, e.clientY));
  }
});

function createPetal(x, y) {
  const angle = Math.random() * Math.PI * 2;
  const speed = Math.random() * 3 + 1;
  return {
    x, y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - 2,
    size: Math.random() * 12 + 6,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    alpha: 1,
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 6,
    gravity: 0.08,
    type: 'petal'
  };
}

// ── Confetti burst ───────────────────────────────────
const CONFETTI_COLORS = [
  '#C9A84C','#E8B4B8','#7CB87C','#B5A0D8','#FF8C69',
  '#EDD98A','#FFD700','#D4A8C8','#FFFFFF','#F5C842'
];

function fireConfetti() {
  for (let i = 0; i < 180; i++) {
    setTimeout(() => {
      particles.push(createConfetti(Math.random() * window.innerWidth, -10));
    }, Math.random() * 3000);
  }
}

function createConfetti(x, y) {
  return {
    x, y,
    vx: (Math.random() - 0.5) * 5,
    vy: Math.random() * 3 + 1,
    size: Math.random() * 8 + 4,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    alpha: 1,
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 8,
    wobble: Math.random() * 0.1,
    wobbleDir: Math.random() > 0.5 ? 1 : -1,
    gravity: 0.06,
    type: 'confetti'
  };
}

// ── Render loop ──────────────────────────────────────
function drawPetal(p) {
  ctx.save();
  ctx.globalAlpha = p.alpha;
  ctx.translate(p.x, p.y);
  ctx.rotate((p.rotation * Math.PI) / 180);
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.ellipse(0, 0, p.size / 2, p.size, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawConfetti(p) {
  ctx.save();
  ctx.globalAlpha = p.alpha;
  ctx.translate(p.x, p.y);
  ctx.rotate((p.rotation * Math.PI) / 180);
  ctx.fillStyle = p.color;
  ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
  ctx.restore();
}

function drawStar(s) {
  ctx.save();
  ctx.globalAlpha = s.alpha;
  ctx.fillStyle = s.color;
  ctx.beginPath();
  ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Stars
  for (let i = stars.length - 1; i >= 0; i--) {
    const s = stars[i];
    s.x += s.vx; s.y += s.vy;
    s.alpha -= 0.015;
    s.vx *= 0.97; s.vy *= 0.97;
    drawStar(s);
    if (s.alpha <= 0) stars.splice(i, 1);
  }

  // Petals & confetti
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.vy += p.gravity;
    p.x  += p.vx;
    p.y  += p.vy;
    p.rotation += p.rotSpeed;
    if (p.wobble) p.vx += Math.sin(p.y * p.wobble) * p.wobbleDir * 0.05;
    p.alpha -= p.type === 'confetti' ? 0.005 : 0.012;

    if (p.type === 'petal')    drawPetal(p);
    else if (p.type === 'confetti') drawConfetti(p);

    if (p.alpha <= 0 || p.y > canvas.height + 40) particles.splice(i, 1);
  }

  requestAnimationFrame(animateParticles);
}
animateParticles();

// =======================================================
//  TIMELINE (Expand / Collapse)
// =======================================================
document.querySelectorAll('.day-header').forEach(btn => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const events   = btn.nextElementSibling;

    btn.setAttribute('aria-expanded', String(!expanded));
    events.classList.toggle('open', !expanded);
  });
});

// =======================================================
//  GALLERY (dynamic generation + lightbox)
// =======================================================

// Generate gradient placeholder gallery images using canvas data URIs
// (Since we have no real photos, we create beautiful watercolor-style gradient tiles)
const galleryData = [
  { label: 'Couple Portrait', color1: '#F5DDD9', color2: '#E8B4B8', icon: '💕' },
  { label: 'Haldi Ceremony',  color1: '#FDF0C0', color2: '#F5C842', icon: '🌼' },
  { label: 'Mehendi Night',   color1: '#C8E8C0', color2: '#7CB87C', icon: '🌿' },
  { label: 'Reception',       color1: '#E8D8F0', color2: '#B5A0D8', icon: '✨' },
  { label: 'Dandiya',         color1: '#FFD0B8', color2: '#FF8C69', icon: '🪔' },
  { label: 'Muhurtham',       color1: '#FFE8C0', color2: '#FFD700', icon: '💍' },
  { label: 'Family Blessings',color1: '#D8EAF8', color2: '#A8C8E8', icon: '🙏' },
  { label: 'Celebration',     color1: '#F0D8E8', color2: '#D4A8C8', icon: '🎉' },
  { label: 'Colour Water',    color1: '#FFF3B0', color2: '#F5C842', icon: '🌸' },
];

// Alt palette for hover swap
const altPalette = [
  { color1: '#D4A8C8', color2: '#E8B4B8' },
  { color1: '#C8E8C0', color2: '#B5A0D8' },
  { color1: '#FFE8C0', color2: '#FF8C69' },
  { color1: '#A8C8E8', color2: '#7CB87C' },
  { color1: '#FDF0C0', color2: '#D4A574' },
  { color1: '#E8D8F0', color2: '#C9A84C' },
  { color1: '#FFD0B8', color2: '#D4A8C8' },
  { color1: '#F5DDD9', color2: '#A8C8E8' },
  { color1: '#D8EAF8', color2: '#F5C842' },
];

function makeGradientDataURL(c1, c2, icon, size = 300) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const cx = c.getContext('2d');
  const grad = cx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);
  cx.fillStyle = grad;
  cx.fillRect(0, 0, size, size);

  // Subtle texture circles
  for (let i = 0; i < 6; i++) {
    const r = Math.random() * 70 + 20;
    const gx = cx.createRadialGradient(Math.random()*size, Math.random()*size, 0, Math.random()*size, Math.random()*size, r);
    gx.addColorStop(0, 'rgba(255,255,255,0.25)');
    gx.addColorStop(1, 'rgba(255,255,255,0)');
    cx.fillStyle = gx;
    cx.beginPath(); cx.arc(Math.random()*size, Math.random()*size, r, 0, Math.PI*2); cx.fill();
  }

  // Icon in centre
  cx.font = `${size * 0.28}px serif`;
  cx.textAlign = 'center'; cx.textBaseline = 'middle';
  cx.shadowColor = 'rgba(0,0,0,0.15)';
  cx.shadowBlur = 8;
  cx.fillText(icon, size / 2, size / 2);
  return c.toDataURL('image/png');
}

const galleryGrid = document.getElementById('galleryGrid');
const mainImgURLs = [];
const altImgURLs  = [];

galleryData.forEach((item, idx) => {
  const mainURL = makeGradientDataURL(item.color1, item.color2, item.icon);
  const altURL  = makeGradientDataURL(altPalette[idx].color1, altPalette[idx].color2, item.icon);
  mainImgURLs.push(mainURL);
  altImgURLs.push(altURL);

  const div = document.createElement('div');
  div.className = 'gallery-item';
  div.dataset.idx = idx;
  div.innerHTML = `
    <img class="main-img" src="${mainURL}" alt="${item.label}" loading="lazy" />
    <img class="alt-img"  src="${altURL}"  alt="${item.label} alternate" loading="lazy" />
    <div class="gallery-overlay"><span>${item.label}</span></div>
  `;
  div.addEventListener('click', () => openLightbox(idx));
  galleryGrid.appendChild(div);
});

// Lightbox
const lightbox     = document.getElementById('lightbox');
const lbImg        = document.getElementById('lightboxImg');
const lbClose      = document.getElementById('lightboxClose');
const lbPrev       = document.getElementById('lightboxPrev');
const lbNext       = document.getElementById('lightboxNext');
let   currentLBIdx = 0;

function openLightbox(idx) {
  currentLBIdx = idx;
  lbImg.src = mainImgURLs[idx];
  lbImg.alt = galleryData[idx].label;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
function nextLB() {
  currentLBIdx = (currentLBIdx + 1) % mainImgURLs.length;
  lbImg.src = mainImgURLs[currentLBIdx];
  lbImg.alt = galleryData[currentLBIdx].label;
}
function prevLB() {
  currentLBIdx = (currentLBIdx - 1 + mainImgURLs.length) % mainImgURLs.length;
  lbImg.src = mainImgURLs[currentLBIdx];
  lbImg.alt = galleryData[currentLBIdx].label;
}

lbClose.addEventListener('click', closeLightbox);
lbNext.addEventListener('click', nextLB);
lbPrev.addEventListener('click', prevLB);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowRight')  nextLB();
  if (e.key === 'ArrowLeft')   prevLB();
});

// =======================================================
//  SCROLL REVEAL
// =======================================================
const revealEls = document.querySelectorAll(
  '.timeline-day, .venue-card, .info-card, .gallery-item, .count-item, .section-title, .section-label'
);

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Slight stagger for siblings
      const delay = [...entry.target.parentElement.children].indexOf(entry.target) * 80;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach((el, index) => {
  if (el.classList.contains('count-item') || el.classList.contains('gallery-item')) {
    el.classList.add('reveal-zoom');
  } else if (el.classList.contains('venue-card') || el.classList.contains('info-card')) {
    el.classList.add('reveal-slide');
  } else if (el.classList.contains('section-label') || el.classList.contains('section-title')) {
    el.classList.add('reveal-fade');
  } else {
    el.classList.add('reveal');
  }
  io.observe(el);
});

// =======================================================
//  MUSIC TOGGLE
// =======================================================
const TARGET_VOLUME = 0.15;
let musicPlaying = false;
let musicStarted = false;

// SVG icons
const PLAY_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M9 18V5l12-2v13"/>
  <circle cx="6" cy="18" r="3"/>
  <circle cx="18" cy="16" r="3"/>
</svg>`;

const PAUSE_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="6" y="4" width="4" height="16"/>
  <rect x="14" y="4" width="4" height="16"/>
</svg>`;

function setMusicIcon(playing) {
  musicToggle.innerHTML = playing ? PAUSE_ICON : PLAY_ICON;
  musicToggle.setAttribute('title', playing ? 'Pause Music' : 'Play Music');
  musicToggle.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
}

function fadeInAudio(targetVol) {
  bgMusic.volume = 0;
  let vol = 0;
  const step = targetVol / 20;
  const fi = setInterval(() => {
    vol = Math.min(targetVol, vol + step);
    bgMusic.volume = vol;
    if (vol >= targetVol) clearInterval(fi);
  }, 80);
}

function fadeOutAudio() {
  let vol = bgMusic.volume;
  const step = vol / 20;
  const fo = setInterval(() => {
    vol = Math.max(0, vol - step);
    bgMusic.volume = vol;
    if (vol <= 0) {
      clearInterval(fo);
      bgMusic.pause();
    }
  }, 60);
}

musicToggle.addEventListener('click', () => {
  musicToggle.classList.add('music-spin');
  setTimeout(() => musicToggle.classList.remove('music-spin'), 400);

  if (!musicStarted) {
    // First-ever click: start from beginning
    bgMusic.currentTime = 0;
    bgMusic.play().then(() => {
      musicStarted = true;
      musicPlaying = true;
      document.body.classList.add('music-playing');
      musicToggle.classList.add('active');
      setMusicIcon(true);
      fadeInAudio(TARGET_VOLUME);
    }).catch(() => {
      // Autoplay blocked — will retry on next click
    });
  } else if (musicPlaying) {
    fadeOutAudio();
    musicPlaying = false;
    document.body.classList.remove('music-playing');
    musicToggle.classList.remove('active');
    setMusicIcon(false);
  } else {
    bgMusic.play();
    fadeInAudio(TARGET_VOLUME);
    musicPlaying = true;
    document.body.classList.add('music-playing');
    musicToggle.classList.add('active');
    setMusicIcon(true);
  }
});

// Ensure icon starts in "play" (off) state
setMusicIcon(false);

// =======================================================
//  CINEMATIC INTRO SEQUENCE
// =======================================================
function startIntro() {
  // Line 1
  setTimeout(() => {
    introLine1.classList.add('visible');
  }, 1000);

  // Line 2
  setTimeout(() => {
    introLine2.classList.add('visible');
  }, 2800);

  // Enter Button
  setTimeout(() => {
    enterBtn.classList.add('visible');
  }, 4500);

  // Create sparkles
  for (let i = 0; i < 40; i++) {
    createSparkle();
  }
}

function createSparkle() {
  const s = document.createElement('div');
  s.className = 'sparkle';
  const size = Math.random() * 2 + 1;
  s.style.width  = size + 'px';
  s.style.height = size + 'px';
  s.style.left   = Math.random() * 100 + '%';
  s.style.top    = Math.random() * 100 + '%';
  s.style.opacity = Math.random() * 0.5 + 0.2;
  s.style.animationDuration = (Math.random() * 3 + 2) + 's';
  s.style.animationDelay = (Math.random() * 5) + 's';
  sparklesCont.appendChild(s);
}

function exitIntro() {
  introOverlay.classList.add('fade-out');
  mainContent.classList.remove('is-blurred');
  
  // Trigger petal burst after transition
  setTimeout(() => {
    for (let i = 0; i < 20; i++) {
      particles.push(createPetal(window.innerWidth / 2, window.innerHeight * 0.4));
    }
  }, 800);

  // Check if music was chosen in intro (if we ever add that)
  // For now, it stays manual as per original logic
}

enterBtn.addEventListener('click', exitIntro);
skipIntro.addEventListener('click', exitIntro);

// Initialize intro
if (introOverlay) startIntro();

// =======================================================
//  SCROLL-DRIVEN CINEMATIC INVITATION
// =======================================================
(function initCinematicInvite() {
  const track = document.getElementById('invitationTrack');
  if (!track) return;

  const cineBook  = document.getElementById('cineBook');
  const page1     = document.getElementById('cinePage1');
  const page2     = document.getElementById('cinePage2');
  const page3     = document.getElementById('cinePage3');
  const page4     = document.getElementById('cinePage4');
  
  const btnPrev   = document.getElementById('cinePrev');
  const btnNext   = document.getElementById('cineNext');

  window.addEventListener('scroll', () => {
    const trackRect = track.getBoundingClientRect();
    const trackTop = trackRect.top;
    const trackHeight = trackRect.height;
    
    // Starts when track matches viewport, ends when its bottom aligns with viewport bottom
    let rawProgress = -trackTop / ((trackHeight - window.innerHeight) || 1);
    let progress = Math.max(0, Math.min(rawProgress, 1));

    renderCinematicState(progress);
  }, { passive: true });

  function renderCinematicState(p) {
    // Phase 1 (0 to 0.2): Zoom & Flip Cover
    let bookScale = 1;
    let bookRotY = 0;
    let moveX = 0;
    
    if (p < 0.2) {
      let flipProgress = p / 0.2; 
      // Sine wave scale bump during flip
      bookScale = 1 + (0.05 * Math.sin(flipProgress * Math.PI)); 
      bookRotY = flipProgress * -175;
      moveX = flipProgress * 25; // smoothly push right
      
      page1.style.opacity = 0;
      page1.style.transform = `translateX(30px)`;
    } else {
      bookScale = 1;
      bookRotY = -175;
      moveX = 25;
    }

    // Apply the 3D transforms exactly resembling the old effect, but interpolated
    cineBook.style.transform = `translateX(${moveX}%) scale(${bookScale})`;
    // Note: The rotation happens on the cover specifically to match old behavior
    const cover = cineBook.querySelector('.cine-cover');
    if (cover) cover.style.transform = `rotateY(${bookRotY}deg)`;

    // Transitions for successive pages
    // Fade page 1 (0.2 to 0.4)
    updatePageVisibility(page1, p, 0.2, 0.4);
    // Fade page 2 (0.4 to 0.6)
    updatePageVisibility(page2, p, 0.4, 0.6);
    // Fade page 3 (0.6 to 0.8)
    updatePageVisibility(page3, p, 0.6, 0.8);
    // Fade page 4 (0.8 to 1.0)
    updatePageVisibility(page4, p, 0.8, 1.0);
  }

  function updatePageVisibility(page, currentP, startP, endP) {
    if (currentP < startP) {
      page.style.opacity = 0;
      page.style.transform = `translateX(30px) translateY(0) scale(0.95)`;
      page.style.pointerEvents = 'none';
    } else if (currentP > endP) {
      page.style.opacity = 1;
      page.style.transform = `translateX(0px) translateY(0) scale(1)`;
      page.style.pointerEvents = 'all';
    } else {
      let localP = (currentP - startP) / (endP - startP);
      localP = easeInOutQuad(localP);
      page.style.opacity = localP;
      page.style.transform = `translateX(${(1 - localP) * 30}px) translateY(0) scale(${0.95 + 0.05 * localP})`;
      page.style.pointerEvents = 'none'; // Only interactive when fully settled
    }
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }

  // Next/Prev Buttons Step Logic
  const jumpStep = 0.23; // roughly jumps across phases
  const getProgress = () => {
    const trackRect = track.getBoundingClientRect();
    return Math.max(0, -trackRect.top / (trackRect.height - window.innerHeight));
  };

  if(btnPrev) {
    btnPrev.addEventListener('click', () => {
      let p = getProgress();
      // Round to nearest logical step to keep it snapping neatly
      let targetP = Math.max(0, Math.floor((p - 0.05) / 0.2) * 0.2); 
      scrollToPhase(targetP);
    });
  }

  if(btnNext) {
    btnNext.addEventListener('click', () => {
      let p = getProgress();
      let targetP = Math.min(1, Math.ceil((p + 0.05) / 0.2) * 0.2);
      scrollToPhase(targetP);
    });
  }

  function scrollToPhase(targetP) {
    const trackRect = track.getBoundingClientRect();
    const targetTop = window.scrollY + trackRect.top + targetP * (trackRect.height - window.innerHeight);
    window.scrollTo({
      top: targetTop,
      behavior: 'smooth'
    });
  }

  // Pre-trigger layout logic once
  setTimeout(() => renderCinematicState(0), 100);
})();

// =======================================================
//  DAY NAV — show/hide + active-link tracking
// =======================================================
(function initDayNav() {
  const dayNav      = document.getElementById('dayNav');
  const dayLinks    = document.querySelectorAll('.day-nav-link');
  const timelineEl  = document.getElementById('timeline');
  const dayBlocks   = [
    document.getElementById('day-1'),
    document.getElementById('day-2'),
    document.getElementById('day-3'),
    document.getElementById('day-4'),
  ];

  if (!dayNav || !timelineEl) return;

  // ── Show/hide the day-nav when the timeline section is on screen ──
  const navVisObserver = new IntersectionObserver(([entry]) => {
    dayNav.classList.toggle('visible', entry.isIntersecting);
  }, { rootMargin: '-64px 0px -40% 0px', threshold: 0 });
  navVisObserver.observe(timelineEl);

  // ── Highlight the active day link ──
  const activeDayObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const dayNum = entry.target.dataset.day;
        dayLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.day === dayNum);
        });
        dayBlocks.forEach(b => {
          if (b) b.classList.toggle('active-day', b.dataset.day === dayNum);
        });
      }
    });
  }, {
    rootMargin: '-104px 0px -55% 0px', // account for both navbars
    threshold: 0,
  });

  dayBlocks.forEach(b => { if (b) activeDayObserver.observe(b); });

  // ── Smooth scroll with offset when clicking day-nav links ──
  dayLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        const offset = 116; // 64px nav + 40px day-nav + 12px gap
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
})();

// =======================================================
//  LIVE EVENT BANNER
// =======================================================
(function initLiveBanner() {
  const banner     = document.getElementById('liveEventBanner');
  const miniStatus = document.getElementById('navMiniStatus');
  const nowEl      = document.getElementById('liveBannerNow');
  const nextEl     = document.getElementById('liveBannerNext');
  if (!banner || !nowEl || !nextEl) return;

  // Full schedule — [date YYYY-MM-DD, start HH:MM, end HH:MM, name]
  const SCHEDULE = [
    // Day 1 — Apr 23
    { date: '2026-04-23', start: '06:00', end: '09:00', name: 'Colour Water' },
    { date: '2026-04-23', start: '11:00', end: '14:00', name: 'Haldi' },
    { date: '2026-04-23', start: '18:00', end: '21:00', name: 'Deepala Pellikuthuru' },
    // Day 2 — Apr 25
    { date: '2026-04-25', start: '11:00', end: '15:00', name: 'Mehendi' },
    // Day 3 — Apr 28
    { date: '2026-04-28', start: '07:00', end: '09:00', name: 'Welcome' },
    { date: '2026-04-28', start: '10:00', end: '13:00', name: 'Dandiya' },
    { date: '2026-04-28', start: '14:00', end: '17:00', name: 'Vara Pooja' },
    { date: '2026-04-28', start: '18:30', end: '22:00', name: 'Reception' },
    // Day 4 — Apr 29
    { date: '2026-04-29', start: '05:00', end: '07:30', name: 'Naandi' },
    { date: '2026-04-29', start: '10:00', end: '13:30', name: 'Muhurtham' },
    { date: '2026-04-29', start: '18:00', end: '21:00', name: 'Home Welcome' },
  ];

  function toMs(date, time) {
    return new Date(`${date}T${time}:00`).getTime();
  }

  function fmtTimeLeft(ms) {
    const totalMins = Math.round(ms / 60000);
    if (totalMins < 1)  return 'starting now';
    if (totalMins < 60) return `in ${totalMins} min`;
    const h = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    return m > 0 ? `in ${h}h ${m}m` : `in ${h}h`;
  }

  function updateLiveBanner() {
    const now = Date.now();

    // Wedding week: Apr 23 00:00 → Apr 29 end
    const weddingStart = new Date('2026-04-23T00:00:00').getTime();
    const weddingEnd   = new Date('2026-04-30T00:00:00').getTime();
    if (now < weddingStart || now >= weddingEnd) {
      banner.classList.remove('visible');
      if (miniStatus) miniStatus.classList.remove('active');
      return;
    }

    let currentEvent = null;
    let nextEvent    = null;

    for (const ev of SCHEDULE) {
      const s = toMs(ev.date, ev.start);
      const e = toMs(ev.date, ev.end);
      if (now >= s && now < e) { currentEvent = ev; break; }
    }

    for (const ev of SCHEDULE) {
      const s = toMs(ev.date, ev.start);
      if (s > now) { nextEvent = ev; break; }
    }

    if (!currentEvent && !nextEvent) {
      banner.classList.remove('visible');
      if (miniStatus) miniStatus.classList.remove('active');
      return;
    }

    let miniText = '';

    if (currentEvent) {
      nowEl.textContent  = `Now: ${currentEvent.name}`;
      miniText = `Now: ${currentEvent.name}`;
    } else {
      nowEl.textContent = '';
    }

    if (nextEvent) {
      const msLeft = toMs(nextEvent.date, nextEvent.start) - now;
      nextEl.textContent = `Next: ${nextEvent.name} ${fmtTimeLeft(msLeft)}`;
      if (!currentEvent) miniText = `Next: ${nextEvent.name} ${fmtTimeLeft(msLeft)}`;
    } else {
      nextEl.textContent = '';
    }

    // Only show sep when both are present
    const sep = banner.querySelector('.live-sep');
    if (sep) sep.style.display = (currentEvent && nextEvent) ? '' : 'none';

    banner.classList.add('visible');
    
    if (miniStatus && miniText) {
      miniStatus.textContent = miniText;
      miniStatus.classList.add('active');
    }
  }

  updateLiveBanner();
  setInterval(updateLiveBanner, 60000);
})();

// =======================================================
//  GOLDEN MOUSE TRAIL

// =======================================================
(function initMouseTrail() {
  // Disable on touch-primary devices
  if (window.matchMedia('(hover: none)').matches) return;

  const dot = document.createElement('div');
  dot.id = 'mouseDot';
  Object.assign(dot.style, {
    position:        'fixed',
    top:             '0',
    left:            '0',
    width:           '10px',
    height:          '10px',
    borderRadius:    '50%',
    background:      'rgba(212, 175, 55, 0.45)',
    boxShadow:       '0 0 10px 4px rgba(212, 175, 55, 0.25)',
    filter:          'blur(1px)',
    pointerEvents:   'none',
    zIndex:          '99999',
    transform:       'translate(-50%, -50%)',
    willChange:      'transform',
    transition:      'opacity 0.4s ease',
    opacity:         '0',
  });
  document.body.appendChild(dot);

  let mouseX = window.innerWidth  / 2;
  let mouseY = window.innerHeight / 2;
  let dotX   = mouseX;
  let dotY   = mouseY;
  let visible = false;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!visible) {
      dot.style.opacity = '1';
      visible = true;
    }
  });

  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    visible = false;
  });

  const LERP = 0.08; // lower = more lag / softer trail

  function tick() {
    dotX += (mouseX - dotX) * LERP;
    dotY += (mouseY - dotY) * LERP;
    dot.style.left = dotX + 'px';
    dot.style.top  = dotY + 'px';
    requestAnimationFrame(tick);
  }
  tick();
})();

// =======================================================
//  INIT: animate countdown nums on first render
// =======================================================
window.addEventListener('DOMContentLoaded', () => {
  // Quick flash animation on countdown nums
  [cdDays, cdHours, cdMins, cdSecs].forEach((el, i) => {
    setTimeout(() => {
      el.style.transition = 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1), opacity 0.3s';
      el.style.transform = 'scale(1.2)';
      el.style.opacity = '0.7';
      setTimeout(() => {
        el.style.transform = 'scale(1)';
        el.style.opacity = '1';
      }, 300);
    }, 600 + i * 120);
  });
});
