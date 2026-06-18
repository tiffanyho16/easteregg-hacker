function animStars() {
  const canvas = document.getElementById('stars-canvas');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.classList.add('active');
  const ctx = canvas.getContext('2d');

  const stars = Array.from({ length: 18 }, (_, i) => ({
    x: rand(-200, canvas.width * 0.3),
    y: rand(-50, canvas.height * 0.7),
    vx: rand(12, 22),
    vy: rand(4, 10),
    len: rand(80, 200),
    width: rand(1.5, 4),
    delay: i * 120,
    done: false,
  }));

  const startTime = performance.now();

  let frame;
  function draw(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let anyAlive = false;

    for (const s of stars) {
      if (now - startTime < s.delay) { anyAlive = true; continue; }
      s.x += s.vx;
      s.y += s.vy;

      if (s.x > canvas.width + s.len || s.y > canvas.height + s.len) {
        s.done = true;
        continue;
      }
      anyAlive = true;

      const angle = Math.atan2(s.vy, s.vx);
      const tailX = s.x - Math.cos(angle) * s.len;
      const tailY = s.y - Math.sin(angle) * s.len;

      const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(1, 'rgba(255,255,255,1)');

      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineWidth = s.width;
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#adf';
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.width * 1.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowBlur = 16;
      ctx.fill();
      ctx.restore();
    }

    if (anyAlive) {
      frame = requestAnimationFrame(draw);
    } else {
      canvas.classList.remove('active');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  frame = requestAnimationFrame(draw);
}
