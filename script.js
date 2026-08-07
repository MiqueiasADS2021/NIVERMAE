const surprise = document.getElementById('surprise');
const openButton = document.getElementById('open-surprise');
const closeButton = document.getElementById('close-surprise');
const confetti = document.getElementById('confetti');
const colors = ['#b76e79', '#d8a25e', '#f4d9d3', '#7c8f72'];
const slides = [...document.querySelectorAll('.slide')];
const previousButton = document.querySelector('.slide-control.previous');
const nextButton = document.querySelector('.slide-control.next');
const progressBar = document.querySelector('.slide-progress span');
const welcome = document.getElementById('welcome');
const openExperienceButton = document.getElementById('open-experience');
const musicPlayer = document.getElementById('music-player');
const musicToggle = document.getElementById('music-toggle');
const musicLabel = document.getElementById('music-label');
let currentSlide = 0;
let slideTimer;
let musicPlaying = false;

function restartProgress() {
  progressBar.style.animation = 'none';
  requestAnimationFrame(() => {
    progressBar.style.animation = '';
  });
}

function showSlide(index) {
  slides[currentSlide].classList.remove('active');
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  restartProgress();
}

function startSlideshow() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => showSlide(currentSlide + 1), 5000);
}

previousButton.addEventListener('click', () => {
  showSlide(currentSlide - 1);
  startSlideshow();
});
nextButton.addEventListener('click', () => {
  showSlide(currentSlide + 1);
  startSlideshow();
});
function sendPlayerCommand(command) {
  const frame = musicPlayer.querySelector('iframe');
  if (!frame || !frame.contentWindow) return;
  frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: command, args: [] }), '*');
}

function startMusic() {
  if (!musicPlayer.querySelector('iframe')) {
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/42fpzhf-Gi8?autoplay=1&loop=1&playlist=42fpzhf-Gi8&controls=0&enablejsapi=1&playsinline=1&rel=0';
    frame.title = 'Além do que sonhei, de Luana Rodrigues';
    frame.allow = 'autoplay; encrypted-media';
    frame.tabIndex = -1;
    musicPlayer.appendChild(frame);
  } else {
    sendPlayerCommand('playVideo');
  }
  musicPlaying = true;
  musicToggle.hidden = false;
  musicToggle.classList.remove('paused');
  musicToggle.setAttribute('aria-label', 'Pausar música');
  musicLabel.textContent = 'Música tocando';
}

function openExperience() {
  startMusic();
  startSlideshow();
  welcome.classList.add('leaving');
  document.body.classList.add('experience-open');
  window.setTimeout(() => {
    welcome.hidden = true;
    document.querySelector('.hero').focus?.();
  }, 650);
}

openExperienceButton.addEventListener('click', openExperience);

musicToggle.addEventListener('click', () => {
  if (musicPlaying) {
    sendPlayerCommand('pauseVideo');
    musicPlaying = false;
    musicToggle.classList.add('paused');
    musicToggle.setAttribute('aria-label', 'Retomar música');
    musicLabel.textContent = 'Música pausada';
  } else {
    sendPlayerCommand('playVideo');
    musicPlaying = true;
    musicToggle.classList.remove('paused');
    musicToggle.setAttribute('aria-label', 'Pausar música');
    musicLabel.textContent = 'Música tocando';
  }
});

function createConfetti() {
  confetti.innerHTML = '';
  for (let index = 0; index < 34; index += 1) {
    const piece = document.createElement('i');
    piece.style.left = `${(index * 37) % 100}%`;
    piece.style.animationDelay = `${(index % 8) * 0.14}s`;
    piece.style.animationDuration = `${2.4 + (index % 5) * 0.35}s`;
    piece.style.background = colors[index % colors.length];
    confetti.appendChild(piece);
  }
}

function openSurprise() {
  createConfetti();
  surprise.hidden = false;
  document.body.style.overflow = 'hidden';
  closeButton.focus();
}

function closeSurprise() {
  surprise.hidden = true;
  document.body.style.overflow = '';
  openButton.focus();
}

openButton.addEventListener('click', openSurprise);
closeButton.addEventListener('click', closeSurprise);
surprise.addEventListener('click', (event) => {
  if (event.target === surprise) closeSurprise();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !surprise.hidden) closeSurprise();
});
