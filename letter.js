const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');
const letterOverlay = document.getElementById('letterOverlay');
const flap = document.getElementById('flap');
const floatingHearts = document.getElementById('floatingHearts');

const heartSymbols = ['♡', '♥', '❤', '💕', '✿'];

function spawnHearts() {
  floatingHearts.innerHTML = '';
  const count = 14;
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement('span');
      el.classList.add('heart-particle');
      el.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
      el.style.left = Math.random() * 90 + '%';
      el.style.fontSize = (12 + Math.random() * 14) + 'px';
      el.style.color = `hsl(${340 + Math.random() * 30}, 80%, ${55 + Math.random() * 20}%)`;
      el.style.animationDuration = (2.2 + Math.random() * 1.8) + 's';
      el.style.animationDelay = '0s';
      floatingHearts.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }, i * 120);
  }
}

function openLetter() {
  flap.classList.add('open');
  setTimeout(() => {
    letterOverlay.classList.add('visible');
    spawnHearts();
  }, 450);
}

function closeLetter() {
  letterOverlay.classList.remove('visible');
  setTimeout(() => {
    flap.classList.remove('open');
  }, 300);
}

openBtn.addEventListener('click', openLetter);
closeBtn.addEventListener('click', closeLetter);

letterOverlay.addEventListener('click', (e) => {
  if (e.target === letterOverlay) closeLetter();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLetter();
});