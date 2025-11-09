const card = document.querySelector('.card');

document.addEventListener('mousemove', (e) => {
  const x = e.clientX / window.innerWidth - 0.5;
  const y = e.clientY / window.innerHeight - 0.5;
  const rotateX = y * 20;
  const rotateY = x * 20;
  
  card.style.transform = `rotateY(${rotateY}deg) rotateX(${-rotateX}deg) scale(1.05)`;
  card.style.setProperty('--x', `${e.clientX}px`);
  card.style.setProperty('--y', `${e.clientY}px`);
});

document.addEventListener('mouseleave', () => {
  card.style.transform = `rotateY(0deg) rotateX(0deg) scale(1)`;
});
