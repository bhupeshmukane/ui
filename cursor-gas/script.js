const cursor = document.querySelector('.cursor');
let mouseX = 0, mouseY = 0;
let posX = 0, posY = 0;
let lastX = 0, lastY = 0, speed = 0;

// Track mouse
document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  const dx = mouseX - lastX;
  const dy = mouseY - lastY;
  speed = Math.sqrt(dx * dx + dy * dy);
  lastX = mouseX;
  lastY = mouseY;
  createParticle(mouseX, mouseY, speed);
});

// Cursor movement smoothing
function animate() {
  posX += (mouseX - posX) * 0.1;
  posY += (mouseY - posY) * 0.1;
  cursor.style.left = posX + 'px';
  cursor.style.top = posY + 'px';
  requestAnimationFrame(animate);
}
animate();

// Air particle trail
function createParticle(x, y, speed) {
  const particle = document.createElement('div');
  particle.classList.add('particle');
  document.body.appendChild(particle);

  const size = Math.random() * 10 + 8;
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.left = `${x}px`;
  particle.style.top = `${y}px`;

  const hue = 180 + Math.random() * 60;
  particle.style.background = `radial-gradient(circle, hsla(${hue}, 100%, 70%, 0.9), transparent 70%)`;

  const moveX = (Math.random() - 0.5) * 40;
  const moveY = (Math.random() - 0.5) * 40 - 20;

  particle.animate(
    [
      { transform: `translate(0,0) scale(1)`, opacity: 1 },
      { transform: `translate(${moveX}px, ${moveY}px) scale(0.6)`, opacity: 0 }
    ],
    { duration: 1200 + speed * 3, easing: 'ease-out', fill: 'forwards' }
  );

  setTimeout(() => particle.remove(), 1500);
}

// Burst on click
document.addEventListener('click', e => {
  const burst = document.createElement('div');
  burst.classList.add('click-burst');
  burst.style.left = `${e.clientX}px`;
  burst.style.top = `${e.clientY}px`;
  document.body.appendChild(burst);
  setTimeout(() => burst.remove(), 800);
});
