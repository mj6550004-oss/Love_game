/* ============================================
   MUSIC.JS — Background Music Toggle
   ============================================ */

(function () {
  const btn   = document.getElementById('musicToggle');
  const audio = document.getElementById('bgMusic');
  if (!btn || !audio) return;

  let playing = false;

  btn.addEventListener('click', () => {
    if (playing) {
      audio.pause();
      btn.classList.remove('playing');
      btn.textContent = '🎵';
      playing = false;
    } else {
      audio.volume = 0.35;
      audio.play().catch(() => {});
      btn.classList.add('playing');
      btn.textContent = '🎶';
      playing = true;
    }
  });
})();
