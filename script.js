const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const question = document.getElementById("question");

const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");

const bgm = document.getElementById("bgm");
const stageGif = document.getElementById("stageGif");

const nameInput = document.getElementById("nameInput");
const generateBtn = document.getElementById("generateBtn");
const generatedLink = document.getElementById("generatedLink");
const linkBox = document.getElementById("linkBox");
const copyBtn = document.getElementById("copyBtn");

let started = false;
let introAttempt = 0;
let attempt = 0;
let isFloating = false;

// 💖 Intro Messages (looping)
const introMessages = [
  "It’s just one question… promise 😊",
  "What if this moment matters? 💭",
  "You might regret not knowing… ❤️",
  "Okay fine… but I won’t stop asking 😏"
];

// 💖 Main Questions
const messages = [
  "Do you feel something special between us? ❤️",
  "Do you think about me when I’m not around? 💭",
  "Do I make you smile without trying? 😊",
  "Can you imagine a future with me? ✨",
  "Then can we move to the next stage of our life…? ❤️"
];

// 🔹 URL Personalization
const params = new URLSearchParams(window.location.search);
const nameFromUrl = params.get("name");
const nameBox = document.querySelector(".name-box");

if (nameFromUrl) {
  question.innerText = `Hey ${nameFromUrl}… can I ask you something? ❤️`;
  nameBox.style.display = "none";
  linkBox.style.display = "none";
}

// 🔗 Generate Link
generateBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (!name) return alert("Enter a name 😅");

  const url = `${window.location.origin}${window.location.pathname}?name=${encodeURIComponent(name)}`;
  generatedLink.innerText = url;
  linkBox.classList.remove("hidden");

  question.innerText = `Hey ${name}… can I ask you something? ❤️`;
});

// 📋 Copy
copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(generatedLink.innerText);
  copyBtn.innerText = "Copied ✅";
  setTimeout(() => copyBtn.innerText = "Copy Link 📋", 1500);
});

// SAFE PLAY FUNCTION
function startBGM() {
  if (bgm.paused) {
    bgm.play().then(() => {
      console.log("BGM started");
    }).catch((e) => {
      console.log("Audio blocked:", e);
    });
  }
}

// ⭐ NEW: Smooth GIF changer
function changeGif(src) {
  if (!stageGif) return;

  stageGif.style.opacity = 0;
  setTimeout(() => {
    stageGif.src = src;
    stageGif.style.opacity = 1;
  }, 300);
}

// 💖 YES BUTTON
yesBtn.addEventListener("click", () => {

  const rect = yesBtn.getBoundingClientRect();
  createHeart(rect.left + rect.width / 2, rect.top);

  // 👉 FIRST CLICK (unlock questions)
  if (!started) {
    started = true;

    question.innerText = messages[0];
    attempt = 1;

    yesBtn.innerText = "Yes 💖";
    noBtn.innerText = "No 🙈";

    // ✅ Stage 2 GIF
    changeGif("assets/do_you_feel_something.gif");
    // 🎵 Start background music
    bgm.volume = 0.2;
    startBGM();

    growHearts();
    growYesButton();
    return;
  }

  // 👉 CONTINUE QUESTIONS
  if (attempt < messages.length) {

    question.innerText = messages[attempt];


    attempt++;

    growHearts();
    growYesButton();
    return;
  }

  triggerFinal();
});

// 😈 NO BUTTON (CLICK + HOVER)
noBtn.addEventListener("mouseenter", handleNo);
noBtn.addEventListener("click", handleNo);
noBtn.addEventListener("touchstart", handleNo);

function handleNo() {

  // 👉 BEFORE START
  if (!started) {

    const index = introAttempt % introMessages.length;
    question.innerText = introMessages[index];
    introAttempt++;

    noBtn.style.transform = "scale(0.9)";
    setTimeout(() => noBtn.style.transform = "scale(1)", 150);

    return;
  }

  moveNo();
}

// 🚀 MOVE NO BUTTON
const noTexts = ["No 🙈", "Really? 😅", "Think again 😏", "Come on ❤️"];

function moveNo() {

  const container = noBtn.closest(".card");

  if (!isFloating) {
    const rect = noBtn.getBoundingClientRect();
    const parent = container.getBoundingClientRect();

    noBtn.style.position = "absolute";
    noBtn.style.left = (rect.left - parent.left) + "px";
    noBtn.style.top = (rect.top - parent.top) + "px";
    noBtn.style.transition = "all 0.2s";
    noBtn.innerText = noTexts[attempt % noTexts.length];
    isFloating = true;
  }

  const x = Math.random() * (container.clientWidth - 80);
  const y = 120 + Math.random() * 120;

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";

  noBtn.style.transform = `scale(${Math.max(1 - attempt * 0.1, 0.5)})`;

  growYesButton();
}

// ❤️ HEARTS
function growHearts() {
  for (let i = 0; i < attempt * 4; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = (18 + Math.random() * 25) + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 3000);
  }
}

// 💪 YES GROW
function growYesButton() {
  let scale = Math.min(1 + attempt * 0.2, 2.5);
  yesBtn.style.transform = `scale(${scale})`;
}

// 💥 FINAL
function triggerFinal() {

  // ✅ FINAL GIF
  changeGif("assets/will_you_be_mine.gif");

  const heart = document.createElement("div");
  heart.innerText = "❤️";
  heart.style.position = "fixed";
  heart.style.top = "50%";
  heart.style.left = "50%";
  heart.style.transform = "translate(-50%, -50%) scale(0)";
  heart.style.fontSize = "100px";
  heart.style.transition = "all 0.8s ease";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.style.transform = "translate(-50%, -50%) scale(1.5)";
  }, 50);

  setTimeout(() => {
    heart.remove();

    screen1.classList.add("fade-out");

    setTimeout(() => {
      screen1.classList.add("hidden");
      screen2.classList.remove("hidden");
      screen2.classList.add("fade-in");

      setTimeout(() => {
        setupFinalButtons();
      }, 100);

    }, 400);

  }, 1200);

  confetti({
    particleCount: 200,
    spread: 100
  });

}

// 🎨 Particles
tsParticles.load("particles", {
  particles: {
    number: { value: 40 },
    shape: {
      type: "char",
      options: { char: { value: ["❤", "💖"] } }
    },
    move: { enable: true, speed: 1 }
  }
});

// 💃 FINAL BUTTON SETUP
function setupFinalButtons() {

  const finalYes = document.getElementById("finalYes");
  const finalNo = document.getElementById("finalNo");
  const danceGif = document.getElementById("danceGif");

  let finalFloating = false;

  if (!finalYes || !finalNo) return;

  function moveFinalNo() {
    const container = finalNo.closest(".card");

    if (!finalFloating) {
      const rect = finalNo.getBoundingClientRect();
      const parent = container.getBoundingClientRect();

      finalNo.style.position = "absolute";
      finalNo.style.left = (rect.left - parent.left) + "px";
      finalNo.style.top = (rect.top - parent.top) + "px";

      finalFloating = true;
      return;
    }

    const x = Math.random() * (container.clientWidth - 80);
    const y = 100 + Math.random() * 150;

    finalNo.style.left = x + "px";
    finalNo.style.top = y + "px";
  }

  finalNo.addEventListener("mouseenter", moveFinalNo);
  finalNo.addEventListener("click", moveFinalNo);
  finalNo.addEventListener("touchstart", moveFinalNo);

  finalYes.addEventListener("click", () => {

    finalYes.style.display = "none";
    finalNo.style.display = "none";
    
    document.getElementById("proposalGif").style.display = "none";
    
    danceGif.classList.remove("hidden");
    
    document.querySelector(".final-card h1").innerText = "Yayyyy!!! ❤️🥰";
    document.querySelector(".subtext").innerText = "You just made me the happiest 💃✨";

      // 🔊 BOOST MUSIC
    increaseVolumeSmoothly();

    confetti({
      particleCount: 300,
      spread: 120,
      origin: { y: 0.6 }
    });
    

  });
}

function increaseVolumeSmoothly() {
  let vol = bgm.volume;

  const interval = setInterval(() => {
    if (vol >= 0.9) {
      bgm.volume = 0.9;
      clearInterval(interval);
    } else {
      vol += 0.05;
      bgm.volume = vol;
    }
  }, 100);
}

document.addEventListener("mousemove", (e) => {
  const rect = yesBtn.getBoundingClientRect();

  const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.05;
  const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.05;

  yesBtn.style.transform = `translate(${dx}px, ${dy}px) scale(${1 + attempt * 0.2})`;
});

yesBtn.addEventListener("click", () => {
  for (let i = 0; i < 10; i++) {
    const heart = document.createElement("div");
    heart.innerText = "💖";
    heart.style.position = "fixed";
    heart.style.left = yesBtn.offsetLeft + "px";
    heart.style.top = yesBtn.offsetTop + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 1000);
  }
});

const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function createHeart(x, y) {
  particles = [];

  for (let i = 0; i < 80; i++) {
    const angle = Math.random() * Math.PI * 2;

    const r = 16 * Math.pow(Math.sin(angle), 3);
    const xPos = r;
    const yPos = -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle)
      - 2 * Math.cos(3 * angle) - Math.cos(4 * angle));

    particles.push({
      x: x,
      y: y,
      vx: xPos * 0.5,
      vy: yPos * 0.5,
      life: 100
    });
  }

  animateHeart();
}

function animateHeart() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    p.x += p.vx * 0.1;
    p.y += p.vy * 0.1;
    p.life--;

    ctx.fillStyle = `rgba(255, 77, 109, ${p.life / 100})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();

    if (p.life <= 0) particles.splice(i, 1);
  });

  if (particles.length > 0) {
    requestAnimationFrame(animateHeart);
  }
}