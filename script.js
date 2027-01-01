// ===== Settings =====
const STORAGE_KEY = "ny2027_fortune_claimed";

// Good, positive fortunes for 2027. Add or edit freely.
const fortunes = [
  "2027 will bring you unexpected joy and a friendship that grows stronger every month.",
  "A golden opportunity is heading your way. Be ready to say yes to it.",
  "Your hard work will be noticed this year, and the rewards will be worth the wait.",
  "Love and laughter will fill your home throughout the year.",
  "You will discover a new passion that brings peace to your heart.",
  "Good health and happy energy will follow you in every season of 2027.",
  "A journey, near or far, will open your eyes to something beautiful.",
  "Your kindness will return to you many times over in 2027.",
  "Success favors your bold ideas. Trust your instincts this year.",
  "Prosperity is blooming for you, like a lotus rising above still water.",
  "Someone special will bring a smile to your face when you least expect it.",
  "Every challenge this year will teach you something that makes you shine.",
  "Your creativity will lead you to wonderful new beginnings.",
  "Abundance flows toward those who share generously, and you are one of them.",
  "Dreams you once whispered will start to come true in 2027.",
  "Mind, body and spirit will move into perfect harmony this year.",
  "A surprise blessing will arrive in the middle of the year.",
  "Your light will guide others, and they will thank you for it.",
  "Peace and clarity will settle over you as the year unfolds.",
  "2027 is your year to begin, to grow and to celebrate who you are."
];

// Short wishes shown with the fortune
const wishes = [
  "Happy New Year 2027! 🎉",
  "May your days be merry and bright. ✨",
  "Wishing you love, luck and laughter. 🪔",
  "Here's to a year full of wonderful surprises! 🎆",
  "Cheers to new beginnings and happy hearts! 🥂"
];

// Playlist: place your Bollywood MP3 files in a "music" folder next to index.html.
// Only use songs you have the rights to play.
const playlist = [
  { title: "Bollywood Track 1", src: "music/track1.mp3" },
  { title: "Bollywood Track 2", src: "music/track2.mp3" },
  { title: "Bollywood Track 3", src: "music/track3.mp3" }
];

// ===== Elements =====
const fortuneBtn = document.getElementById("fortuneBtn");
const resultEl = document.getElementById("result");
const noteEl = document.getElementById("note");
const musicBtn = document.getElementById("musicBtn");
const audio = document.getElementById("audio");
const trackName = document.getElementById("trackName");

// ===== Fortune (one reveal per browser) =====
function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function getSavedFortune() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch (e) {
    return null; // storage blocked, e.g. in some private modes
  }
}

function saveFortune(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    // If storage is unavailable, the fortune still shows this session
  }
}

function showFortune(data) {
  resultEl.innerHTML = "";
  const fortuneText = document.createElement("p");
  fortuneText.textContent = data.fortune;
  const wishText = document.createElement("span");
  wishText.className = "wish";
  wishText.textContent = data.wish;
  resultEl.appendChild(fortuneText);
  resultEl.appendChild(wishText);
}

function lockButton() {
  fortuneBtn.classList.add("hidden");
  noteEl.textContent = "Your 2027 fortune is locked in this browser. Enjoy it!";
}

function revealFortune() {
  const data = {
    fortune: randomItem(fortunes),
    wish: randomItem(wishes)
  };
  saveFortune(data);
  showFortune(data);
  lockButton();
}

fortuneBtn.addEventListener("click", revealFortune);

// On page load, show the saved fortune if this browser already claimed one
const existing = getSavedFortune();
if (existing) {
  showFortune(existing);
  lockButton();
}

// ===== Music player =====
let order = [];
let currentIndex = 0;

function shuffleOrder() {
  order = playlist.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
}

function loadTrack(index) {
  const track = playlist[order[index]];
  audio.src = track.src;
  trackName.textContent = "♪ " + track.title;
}

function playCurrent() {
  loadTrack(currentIndex);
  audio.play().then(() => {
    musicBtn.textContent = "⏸ Pause Music";
  }).catch(() => {
    trackName.textContent = "Add MP3 files to the music folder to hear the playlist.";
  });
}

function nextTrack() {
  currentIndex = (currentIndex + 1) % order.length;
  playCurrent();
}

audio.addEventListener("ended", nextTrack);
audio.addEventListener("error", () => {
  trackName.textContent = "Track not found. Check the music folder.";
});

musicBtn.addEventListener("click", () => {
  if (!audio.src) {
    shuffleOrder();
    currentIndex = 0;
    playCurrent();
  } else if (audio.paused) {
    audio.play();
    musicBtn.textContent = "⏸ Pause Music";
  } else {
    audio.pause();
    musicBtn.textContent = "▶ Play Bollywood Mix";
  }
});

// Browsers block autoplay with sound, so music starts on the first click anywhere
document.addEventListener("click", function startOnce(e) {
  if (e.target === musicBtn) return;
  if (!audio.src) {
    shuffleOrder();
    currentIndex = 0;
    playCurrent();
  }
  document.removeEventListener("click", startOnce);
});
