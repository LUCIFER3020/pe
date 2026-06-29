const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const result = document.getElementById('result');
const heartsBox = document.getElementById('hearts');

yesBtn.addEventListener('click', () => {
  result.innerHTML = 'Yay! You said YES ❤️🌹<br>Today becomes my favorite memory!';
  yesBtn.style.transform = 'scale(1.15)';
  makeCelebration();
});

noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('click', moveNoButton);

function moveNoButton() {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 30);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 30);
  noBtn.style.position = 'fixed';
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.innerHTML = Math.random() > 0.5 ? '❤️' : '🌹';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = Math.random() * 18 + 16 + 'px';
  heart.style.animationDuration = Math.random() * 3 + 3 + 's';
  heartsBox.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6500);
}

function makeCelebration() {
  for (let i = 0; i < 35; i++) {
    setTimeout(createHeart, i * 80);
  }
}

setInterval(createHeart, 500);
