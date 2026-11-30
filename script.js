const story = [
  "Hey Princess… I know a simple 'sorry' can’t fix everything right away, but I needed to tell you something from my heart.",
  "I was wrong. I overthought things I shouldn’t have and said things I never meant, and it hurt you. Knowing I made you cry kept me up all night.",
  "I know you’re scared of getting hurt and feel like pulling away to protect your heart, even when we mean so much to each other.",
  "When you asked if I was sure I wouldn’t do it again, I meant my promise with everything I have. I will never hurt you like that again.",
  "Please don’t change or drift away from me. No matter what, I choose us and our bond—just like the moment you gave me my nickname back. Please forgive me, Princess 🤍",
];

const floatingEmojis = ["💗", "🍬", "🧸", "💖", "✨"];

let currentSlide = 0;
let noClicks = 0;
let noTimer = null;

const floatingContainer = document.getElementById("floating-elements");
const storyScreen = document.getElementById("story-screen");
const questionScreen = document.getElementById("question-screen");
const finalScreen = document.getElementById("final-screen");
const finalCard = document.getElementById("final-card");

const storyText = document.getElementById("story-text");
const nextBtn = document.getElementById("next-btn");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const noLimitMsg = document.getElementById("no-limit-msg");
const replayBtn = document.getElementById("replay-btn");

function initFloatingElements() {
  for (let i = 0; i < 20; i++) {
    const span = document.createElement("span");
    span.className = "floating-element";
    span.textContent =
      floatingEmojis[Math.floor(Math.random() * floatingEmojis.length)];
    span.style.left = `${Math.random() * 100}%`;
    span.style.animationDelay = `${Math.random() * 10}s`;
    span.style.fontSize = `${Math.random() * 20 + 16}px`;
    span.style.animationDuration = `${Math.random() * 10 + 15}s`;
    floatingContainer.appendChild(span);
  }
}

function renderStory() {
  storyText.textContent = story[currentSlide];
}

function showScreen(screen) {
  storyScreen.classList.add("hidden");
  questionScreen.classList.add("hidden");
  finalScreen.classList.add("hidden");
  screen.classList.remove("hidden");
}

function resetNoButton() {
  if (noTimer) {
    clearTimeout(noTimer);
    noTimer = null;
  }
  noClicks = 0;
  noBtn.classList.remove("hidden", "btn-floating");
  noBtn.style.top = "";
  noBtn.style.left = "";
  noLimitMsg.classList.add("hidden");
}

nextBtn.addEventListener("click", () => {
  if (currentSlide === story.length - 1) {
    resetNoButton();
    showScreen(questionScreen);
  } else {
    currentSlide += 1;
    renderStory();
  }
});

noBtn.addEventListener("click", () => {
  noClicks += 1;

  if (noClicks >= 5) {
    noBtn.classList.add("hidden");
    noLimitMsg.classList.remove("hidden");
    return;
  }

  noBtn.classList.add("hidden");

  noTimer = setTimeout(() => {
    const top = Math.random() * 60 + 20;
    const left = Math.random() * 60 + 20;
    noBtn.classList.add("btn-floating");
    noBtn.style.top = `${top}%`;
    noBtn.style.left = `${left}%`;
    noBtn.classList.remove("hidden");
  }, 300);
});

yesBtn.addEventListener("click", () => {
  finalCard.classList.remove("show");
  showScreen(finalScreen);
  setTimeout(() => {
    finalCard.classList.add("show");
  }, 200);
});

replayBtn.addEventListener("click", () => {
  currentSlide = 0;
  renderStory();
  resetNoButton();
  finalCard.classList.remove("show");
  showScreen(storyScreen);
});

initFloatingElements();
renderStory();
