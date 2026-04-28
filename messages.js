/* ============================================
   MESSAGES.JS — Random Love Messages
   ============================================ */

const LOVE_MESSAGES = [
  { emoji: "💕", text: "You are my favorite person to annoy. And I plan to do it forever." },
  { emoji: "😂", text: "I was doing fine before I met you. Now I'm doing absolutely silly. Thanks for that." },
  { emoji: "🥺", text: "I don't know what I did to deserve you, but I'm not questioning it." },
  { emoji: "✨", text: "You're the reason I believe in good things happening to good people." },
  { emoji: "💌", text: "If you were a song, I'd listen to you on repeat and never skip." },
  { emoji: "😍", text: "You are my favorite notification, my best distraction, and my reason to smile." },
  { emoji: "💕", text: "Some people find a hobby. I found you. Much better." },
  { emoji: "🌙", text: "You make the ordinary feel like a daydream." },
  { emoji: "😤", text: "I told my heart to stop racing every time I see you. It didn't listen. Typical." },
  { emoji: "💖", text: "You are the only WiFi I never want to disconnect from." },
  { emoji: "🌹", text: "You're not perfect. But you're perfect to me. And that's the one that counts." },
  { emoji: "🎯", text: "I had a whole plan for my life. Then you showed up and rearranged everything. Rude. I love it." },
  { emoji: "🥰", text: "Honestly? You're too much. In the best possible, I'm-obsessed-with-you way." },
  { emoji: "😅", text: "I used to be a normal person before you. Now I make love game websites. Look what you did." },
  { emoji: "💫", text: "My love language is: thinking about you while pretending to be productive." },
];

let count = 0;
let lastIndex = -1;

const msgCard  = document.getElementById('messageCard');
const msgEmoji = document.getElementById('msgEmoji');
const msgBody  = document.getElementById('msgBody');
const loveBtn  = document.getElementById('loveBtn');
const counter  = document.getElementById('counter');

function showMessage() {
  let idx;
  do { idx = Math.floor(Math.random() * LOVE_MESSAGES.length); }
  while (idx === lastIndex);
  lastIndex = idx;

  const msg = LOVE_MESSAGES[idx];
  count++;
  counter.textContent = count;

  // Animate card out then in
  msgCard.classList.remove('pop');
  void msgCard.offsetWidth; // force reflow
  msgEmoji.textContent = msg.emoji;
  msgBody.textContent  = msg.text;
  msgCard.classList.add('pop');

  // Burst hearts from button
  burstHearts();
}

function burstHearts() {
  const btn  = loveBtn;
  const rect = btn.getBoundingClientRect();
  const emojis = ['💕', '💖', '✨', '💗', '💓'];

  for (let i = 0; i < 6; i++) {
    const span = document.createElement('span');
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.cssText = `
      position: fixed;
      left: ${rect.left + rect.width / 2}px;
      top:  ${rect.top}px;
      font-size: 1.4rem;
      pointer-events: none;
      z-index: 200;
      animation: burstUp 0.8s ease forwards;
      transform-origin: center;
    `;
    // Random horizontal drift
    const drift = (Math.random() - 0.5) * 120;
    span.style.setProperty('--drift', drift + 'px');
    document.body.appendChild(span);
    setTimeout(() => span.remove(), 900);
  }
}

// Inject burst keyframes once
const style = document.createElement('style');
style.textContent = `
  @keyframes burstUp {
    0%   { transform: translate(0, 0) scale(1); opacity: 1; }
    100% { transform: translate(var(--drift), -90px) scale(0.5); opacity: 0; }
  }
`;
document.head.appendChild(style);

loveBtn.addEventListener('click', showMessage);
