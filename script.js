const screens = document.querySelectorAll(".screen");
const introMusic = document.getElementById("introMusic");
const yesMusic = document.getElementById("yesMusic");
const noMusic = document.getElementById("noMusic");

function show(id) {
  screens.forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

document.getElementById("startBtn").onclick = () => {
  introMusic.play();
  show("question");
};

function yesClick() {
  introMusic.pause();
  noMusic.pause();
  yesMusic.currentTime = 0;
  yesMusic.play();
  show("yesPage");
}

function noClick() {
  introMusic.pause();
  yesMusic.pause();
  noMusic.currentTime = 0;
  noMusic.play();
  show("noPage");
}

function backToQuestion() {
  yesMusic.pause();
  noMusic.pause();
  introMusic.play();
  show("question");
}

function goReasons() {
  show("reasons");
}

function openReason(n) {
  show("reasonPage");

  if (n === 1) {
    reasonTitle.innerText = "Reason 1 💕";
    reasonText.innerText = "You are hot 🔥";
  }

  if (n === 2) {
    reasonTitle.innerText = "Reason 2 💖";
    reasonText.innerText =
      "You are my adorable baby and you are so cute 🥹💗";
  }

  if (n === 3) {
    reasonTitle.innerText = "Reason 3 💘";
    reasonText.innerText =
      "Dumbo how can there be only 3 reasons to love… I love you for countless reasons, your soul is beautiful, you make me the happiest,you are kind,hot,sexy,cute,my gulab jamun,generous,lovely,sweet,cute,rasmalai you are, I’ll never leave you baby 💗";
  }
}

function backToReasons() {
  show("reasons");
}

/* GLITTER */
function sparkle() {
  const s = document.createElement("div");
  s.className = "sparkle";
  s.style.left = Math.random() * window.innerWidth + "px";
  s.style.bottom = "-10px";
  s.style.animationDuration = 2 + Math.random() * 2 + "s";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 4000);
}

setInterval(sparkle, 120);









