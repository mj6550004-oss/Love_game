/* ============================================
   SCRATCH.JS — Scratch Card Mini Game
   ============================================ */

const MESSAGES = [
  { emoji: "💖", text: "You are the reason I smile at my phone like an idiot." },
  { emoji: "🥺", text: "I chose you. And I'd choose you again. Every single time." },
  { emoji: "😂", text: "You're my favorite notification and my biggest distraction." },
  { emoji: "✨", text: "Somehow you make every boring day feel like a little adventure." },
  { emoji: "🫶", text: "I like you a lot. Like... embarrassingly a lot. 😳" },
  { emoji: "💫", text: "You're the plot twist I never saw coming but always needed." },
  { emoji: "🌹", text: "Every love song makes sense now. Because of you." },
  { emoji: "😤", text: "You can't leave. I already told people about you." },
];

const canvas      = document.getElementById('scratchCanvas');
const ctx         = canvas.getContext('2d');
const revealEmoji = document.getElementById('revealEmoji');
const revealText  = document.getElementById('revealText');
const scratchFill = document.getElementById('scratchFill');
const pct         = document.getElementById('pct');
const resetBtn    = document.getElementById('resetBtn');
const scratchHint = document.getElementById('scratchHint');

let isDrawing = false;
let revealed  = false;
let currentMsg;

function pickMessage() {
  currentMsg = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
  revealEmoji.textContent = currentMsg.emoji;
  revealText.textContent  = currentMsg.text;
}

function initCanvas() {
  revealed = false;
  pickMessage();

  // Draw silver scratch layer
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Gradient silver cover
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0,   '#7b2d8b');
  grad.addColorStop(0.5, '#4a1255');
  grad.addColorStop(1,   '#c77dff');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Decorative pattern
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  for (let x = 0; x < canvas.width; x += 24) {
    for (let y = 0; y < canvas.height; y += 24) {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Instruction text on card
  ctx.fillStyle = 'rgba(255,214,231,0.7)';
  ctx.font = 'bold 16px Nunito, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('✨ Scratch to reveal ✨', canvas.width / 2, canvas.height / 2);

  scratchFill.style.width = '0%';
  pct.textContent = '0';
  scratchHint.style.opacity = '1';
}

function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width  / rect.width;
  const scaleY = canvas.height / rect.height;
  if (e.touches) {
    return {
      x: (e.touches[0].clientX - rect.left) * scaleX,
      y: (e.touches[0].clientY - rect.top)  * scaleY,
    };
  }
  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top)  * scaleY,
  };
}

function scratch(e) {
  if (!isDrawing || revealed) return;
  e.preventDefault();
  const { x, y } = getPos(e);

  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(x, y, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  scratchHint.style.opacity = '0';
  checkReveal();
}

function checkReveal() {
  const data    = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const total   = data.data.length / 4;
  let cleared   = 0;
  for (let i = 3; i < data.data.length; i += 4) {
    if (data.data[i] < 128) cleared++;
  }
  const percent = Math.round((cleared / total) * 100);
  scratchFill.style.width = `${Math.min(percent, 100)}%`;
  pct.textContent = Math.min(percent, 100);

  if (percent >= 55 && !revealed) {
    revealed = true;
    // Clear entire canvas to fully reveal
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    scratchFill.style.width = '100%';
    pct.textContent = '100';
  }
}

canvas.addEventListener('mousedown',  e => { isDrawing = true; scratch(e); });
canvas.addEventListener('mousemove',  scratch);
canvas.addEventListener('mouseup',    () => { isDrawing = false; });
canvas.addEventListener('mouseleave', () => { isDrawing = false; });

canvas.addEventListener('touchstart', e => { isDrawing = true; scratch(e); }, { passive: false });
canvas.addEventListener('touchmove',  scratch, { passive: false });
canvas.addEventListener('touchend',   () => { isDrawing = false; });

resetBtn.addEventListener('click', initCanvas);

initCanvas();
