/* ============================================
   QUIZ.JS — Love Quiz Logic
   ============================================ */

const QUESTIONS = [
  {
    q: "Who loves you the most? 💕",
    options: ["Me", "Also Me", "Still Me", "Definitely Me"],
    correct: 0,
    emoji: "😍",
    right: "Correct!! Obviously it's me. I mean... who else?? 😤",
    wrong: "Wrong!! The answer was clearly ME. How could you?! 🥺",
  },
  {
    q: "What's the best thing about you?",
    options: ["Everything actually", "My smile", "My laugh", "All of the above"],
    correct: 3,
    emoji: "✨",
    right: "Yes! All of the above is always the answer when it comes to you 🥰",
    wrong: "I mean... you picked something cute, but the real answer is ALL of you 💖",
  },
  {
    q: "If love was a Wi-Fi signal, ours would be...",
    options: ["No signal 😅", "One bar", "Connected, but slow", "Full bars 📶 & unlimited data"],
    correct: 3,
    emoji: "📶",
    right: "Full bars! No buffering, no dropped calls — just pure, uninterrupted love 💻💕",
    wrong: "Babe... our connection is full bars. Don't settle for less! 😤",
  },
  {
    q: "What do I think about every single day?",
    options: ["Food 🍕", "Sleep 😴", "Money 💸", "You 🥺"],
    correct: 3,
    emoji: "🫶",
    right: "Yes, YOU! (Okay and maybe food and sleep too. But mostly you.) 😂💕",
    wrong: "Okay fair guess, but the real answer is YOU. Always you. 🥺",
  },
  {
    q: "If I could hug you right now, I would…",
    options: ["Do a side hug 😅", "Quick hug 🤗", "Never let go 🥺", "Spin you around 💫"],
    correct: 2,
    emoji: "🤗",
    right: "Yes!! I’d never let go. You're stuck with me forever now 😌💕",
    wrong: "Wrong!! I’m holding you forever, no escape 😤🤍",
  },
  {
  q: "What happens when I see your text? 📱",
  options: ["Ignore it 😎", "Reply later 😅", "Smile instantly 😊", "Get butterflies 🦋"],
  correct: 3,
  emoji: "🦋",
  right: "YES 🦋 Instant butterflies every single time 🥺💖",
  wrong: "Wrong!! It’s butterflies. Always butterflies. What did you expect?? 😤💕",
},
{
  q: "How much do I miss you right now?",
  options: ["A little 🙂", "Sometimes 😌", "A lot 🥺", "Too much 😭"],
  correct: 3,
  emoji: "💭",
  right: "Correct 😭 It’s TOO MUCH. Come here right now 😤💕",
  wrong: "Wrong!! It’s TOO MUCH. I’m literally suffering 😭💘",
},
{
  q: "Who overthinks more in this relationship? 🤔",
  options: ["Me 😅", "You 😏", "Both 😭", "No one 😌"],
  correct: 2,
  emoji: "💭",
  right: "Correct 😭 We both need therapy at this point 💕",
  wrong: "Wrong!! It’s BOTH of us and we know it 😤😂",
},
{
  q: "How long am I planning to love you? 💕",
  options: ["For now 😌", "A few years 🙂", "Forever ♾️", "Even after forever 🥺"],
  correct: 3,
  emoji: "♾️",
  right: "Correct 🥺 Even forever isn’t enough 💕",
  wrong: "Wrong!! It’s AFTER forever too 😤💖",
}
];

let current = 0;
let answered = false;

const questionNum  = document.getElementById('questionNum');
const questionText = document.getElementById('questionText');
const optionsGrid  = document.getElementById('optionsGrid');
const quizCard     = document.getElementById('quizCard');
const responseCard = document.getElementById('responseCard');
const responseEmoji = document.getElementById('responseEmoji');
const responseText  = document.getElementById('responseText');
const nextBtn       = document.getElementById('nextBtn');
const finishCard    = document.getElementById('finishCard');
const progressFill  = document.getElementById('progressFill');
const stepLabel     = document.getElementById('stepLabel');

function loadQuestion() {
  const q = QUESTIONS[current];
  answered = false;
  questionNum.textContent  = `Question ${current + 1}`;
  questionText.textContent = q.q;
  stepLabel.textContent    = `${current + 1} / ${QUESTIONS.length}`;
  progressFill.style.width = `${(current / QUESTIONS.length) * 100}%`;

  optionsGrid.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D'];

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="option-label">${labels[i]}</span> ${opt}`;
    btn.addEventListener('click', () => selectAnswer(i, btn));
    optionsGrid.appendChild(btn);
  });

  quizCard.classList.remove('hidden');
  responseCard.classList.add('hidden');
  quizCard.classList.add('fade-in');
}

function selectAnswer(index, clickedBtn) {
  if (answered) return;
  answered = true;

  const q = QUESTIONS[current];
  const allBtns = optionsGrid.querySelectorAll('.option-btn');

  allBtns.forEach((b, i) => {
    b.disabled = true;
    if (i === q.correct) b.classList.add('correct');
  });

  if (index !== q.correct) {
    clickedBtn.classList.add('wrong');
  }

  const isRight = index === q.correct;

  setTimeout(() => {
    quizCard.classList.add('hidden');
    responseEmoji.textContent = q.emoji;
    responseText.textContent  = isRight ? q.right : q.wrong;
    responseCard.classList.remove('hidden');
    responseCard.classList.add('fade-in');
  }, 600);
}

nextBtn.addEventListener('click', () => {
  current++;
  if (current >= QUESTIONS.length) {
    responseCard.classList.add('hidden');
    finishCard.classList.remove('hidden');
    progressFill.style.width = '100%';
    stepLabel.textContent = `${QUESTIONS.length} / ${QUESTIONS.length}`;
  } else {
    responseCard.classList.add('hidden');
    loadQuestion();
  }
});

loadQuestion();
