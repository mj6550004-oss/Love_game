/* ============================================
   HEARTS.JS — Floating Hearts Canvas Animation
   ============================================ */

(function () {
  const canvas = document.getElementById('heartCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, hearts = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['#ff8fab', '#e63980', '#c77dff', '#ffd6e7', '#ff4d6d', '#ffb3c1'];

  function randomHeart() {
    return {
      x: Math.random() * W,
      y: H + 30,
      size: 8 + Math.random() * 16,
      speed: 0.4 + Math.random() * 0.9,
      drift: (Math.random() - 0.5) * 0.6,
      opacity: 0.3 + Math.random() * 0.5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      angle: (Math.random() - 0.5) * 0.4,
      rotSpeed: (Math.random() - 0.5) * 0.02,
    };
  }

  // Seed initial hearts scattered across the screen
  for (let i = 0; i < 22; i++) {
    const h = randomHeart();
    h.y = Math.random() * H;
    hearts.push(h);
  }

  function drawHeart(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    const s = size;
    ctx.moveTo(x, y + s * 0.3);
    ctx.bezierCurveTo(x, y, x - s, y, x - s, y + s * 0.4);
    ctx.bezierCurveTo(x - s, y + s * 0.8, x, y + s * 1.1, x, y + s * 1.3);
    ctx.bezierCurveTo(x, y + s * 1.1, x + s, y + s * 0.8, x + s, y + s * 0.4);
    ctx.bezierCurveTo(x + s, y, x, y, x, y + s * 0.3);
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);

    // Spawn new hearts occasionally
    if (Math.random() < 0.025) hearts.push(randomHeart());

    hearts = hearts.filter(h => h.y > -60);

    for (const h of hearts) {
      h.y     -= h.speed;
      h.x     += h.drift;
      h.angle += h.rotSpeed;

      ctx.save();
      ctx.translate(h.x, h.y);
      ctx.rotate(h.angle);
      drawHeart(ctx, 0, 0, h.size, h.color, h.opacity);
      ctx.restore();
    }

    requestAnimationFrame(tick);
  }

  tick();
})();
