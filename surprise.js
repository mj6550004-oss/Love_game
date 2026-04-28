/* ============================================
   SURPRISE.JS — Final Surprise Page Logic
   ============================================ */

function openSurprise() {
  const giftStage   = document.getElementById('giftStage');
  const letterStage = document.getElementById('letterStage');
  const giftBox     = document.getElementById('giftBox');

  // Animate gift box out
  giftBox.style.transition   = 'transform 0.5s, opacity 0.5s';
  giftBox.style.transform    = 'scale(1.3) rotate(10deg)';
  giftBox.style.opacity      = '0';

  setTimeout(() => {
    giftStage.classList.add('hidden');
    letterStage.classList.remove('hidden');
    letterStage.classList.add('fade-in');
    launchConfetti();
  }, 500);
}

function launchConfetti() {
  const area   = document.getElementById('confettiArea');
  const colors = ['#ff8fab', '#e63980', '#c77dff', '#ffd6e7', '#ff4d6d', '#ffb3c1', '#c2f0ff', '#fffb8f'];
  const shapes = ['♥', '★', '✿', '✦', '◆'];

  for (let i = 0; i < 80; i++) {
    const el = document.createElement('div');
    el.className = 'confetto';

    const isEmoji = Math.random() > 0.5;
    if (isEmoji) {
      el.textContent = shapes[Math.floor(Math.random() * shapes.length)];
      el.style.fontSize = (10 + Math.random() * 14) + 'px';
      el.style.color    = colors[Math.floor(Math.random() * colors.length)];
      el.style.background = 'transparent';
      el.style.width  = 'auto';
      el.style.height = 'auto';
    } else {
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      el.style.width  = (6 + Math.random() * 10) + 'px';
      el.style.height = (6 + Math.random() * 10) + 'px';
    }

    el.style.left = (Math.random() * 100) + 'vw';
    el.style.setProperty('--dur',   (1.8 + Math.random() * 2) + 's');
    el.style.setProperty('--delay', (Math.random() * 1.2) + 's');

    area.appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }
}
