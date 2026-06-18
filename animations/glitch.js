function animGlitch() {
  const glitchOL = document.getElementById('glitch-overlay');
  const body = document.body;

  glitchOL.classList.add('active');
  body.classList.add('glitching');

  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;inset:0;z-index:99;pointer-events:none;';
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const c = canvas.getContext('2d');

  let frame;
  function drawBlocks() {
    c.clearRect(0, 0, canvas.width, canvas.height);
    const count = randInt(5, 20);
    for (let i = 0; i < count; i++) {
      c.fillStyle = `rgba(${randInt(0,255)},${randInt(0,255)},${randInt(0,255)},${rand(0.1,0.5)})`;
      c.fillRect(rand(0, canvas.width), rand(0, canvas.height), rand(20, 300), rand(5, 40));
    }
    frame = requestAnimationFrame(drawBlocks);
  }
  frame = requestAnimationFrame(drawBlocks);

  setTimeout(() => {
    cancelAnimationFrame(frame);
    body.classList.remove('glitching');
    glitchOL.classList.remove('active');
    canvas.remove();
  }, 2000);
}
