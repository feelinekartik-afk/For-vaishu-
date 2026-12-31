import { CONFIG } from "./config.js";

const $ = (id) => document.getElementById(id);
const music = $("bgMusic");
const dock = $("musicDock");
let musicWanted = localStorage.getItem("littleWorldMusic") !== "off";
let muted = localStorage.getItem("littleWorldMuted") === "yes";
let letterOpen = false;
let noteIndex = 0;
let extraIndex = 0;

$("openingTitle").innerHTML = `${CONFIG.openingTitle.replace("❤️", "<span>♥</span>")}`;
$("openingSubtitle").textContent = CONFIG.openingSubtitle;
$("letterText").textContent = CONFIG.letter;
$("newYearText").textContent = CONFIG.newYearMessage;
$("finalText").textContent = CONFIG.finalGreeting;

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function startMusic() {
  music.muted = muted;
  music.volume = 0.42;
  if (musicWanted) {
    music.play().then(() => {
      dock.classList.remove("hidden");
      dock.classList.add("playing");
      $("musicToggle").textContent = "Ⅱ";
    }).catch(() => {
      dock.classList.remove("hidden");
      dock.classList.remove("playing");
      $("musicToggle").textContent = "▶";
      showToast("Tap play to start the soundtrack ♡");
    });
  } else {
    dock.classList.remove("hidden");
    dock.classList.remove("playing");
    $("musicToggle").textContent = "▶";
  }
}
$("musicToggle").addEventListener("click", () => {
  if (music.paused) {
    music.play().then(() => {
      musicWanted = true; localStorage.setItem("littleWorldMusic", "on");
      dock.classList.add("playing"); $("musicToggle").textContent = "Ⅱ";
    }).catch(() => showToast("The audio file couldn't be played. Check the music path."));
  } else {
    music.pause(); musicWanted = false; localStorage.setItem("littleWorldMusic", "off");
    dock.classList.remove("playing"); $("musicToggle").textContent = "▶";
  }
});
$("muteToggle").addEventListener("click", () => {
  muted = !muted; music.muted = muted;
  localStorage.setItem("littleWorldMuted", muted ? "yes" : "no");
  $("muteToggle").textContent = muted ? "♪̸" : "♪";
});

function enterStory() {
  $("openSurprise").classList.add("open");
  $("openButton").disabled = true;
  $("openButton").textContent = "A little world is opening… ♡";
  startMusic();
  setTimeout(() => {
    $("opening").classList.add("hidden");
    $("story").classList.remove("hidden");
    window.scrollTo(0, 0);
  }, 850);
}
$("openSurprise").addEventListener("click", enterStory);
$("openButton").addEventListener("click", enterStory);

const grid = $("photoGrid");
CONFIG.photos.forEach((photo, index) => {
  const card = document.createElement("button");
  card.className = "photo-card";
  card.style.setProperty("--tilt", `${[-2, 2, -1, 1.7, -2.2][index % 5]}deg`);
  card.setAttribute("aria-label", `Open photo ${index + 1}: ${photo.caption}`);
  const img = document.createElement("img");
  img.src = photo.src; img.alt = photo.alt; img.loading = "lazy";
  img.onerror = () => { img.alt = "Photo file missing. Replace it in public/photos and update src/config.js."; img.style.objectFit = "contain"; img.style.padding = "30px"; img.src = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="100%" height="100%" fill="#ead9df"/><text x="50%" y="48%" text-anchor="middle" fill="#805c70" font-size="18">Add your photo</text><text x="50%" y="55%" text-anchor="middle" fill="#805c70" font-size="13">in public/photos</text></svg>'); };
  const caption = document.createElement("p"); caption.textContent = photo.caption;
  card.append(img, caption);
  card.addEventListener("click", () => {
    $("lightboxImage").src = photo.src; $("lightboxImage").alt = photo.alt;
    $("lightboxCaption").textContent = photo.caption;
    $("lightbox").classList.remove("hidden");
  });
  grid.append(card);
});

function closeLightbox() { $("lightbox").classList.add("hidden"); }
$("lightboxClose").addEventListener("click", closeLightbox);
$("lightbox").addEventListener("click", e => { if (e.target === $("lightbox")) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

CONFIG.littleThings.forEach((item, index) => {
  const card = document.createElement("button");
  card.className = "note-card";
  card.innerHTML = `<span class="note-number">NOTE 0${index + 1} · TAP TO REVEAL</span><h3>${item.title}</h3><p class="note-message">A tiny thought, folded just for you.</p><span class="tap-hint">open this little note ↗</span>`;
  card.addEventListener("click", () => {
    const p = card.querySelector(".note-message");
    const opened = card.classList.toggle("revealed");
    p.textContent = opened ? item.message : "A tiny thought, folded just for you.";
    card.querySelector(".tap-hint").textContent = opened ? "fold it back ↗" : "open this little note ↗";
  });
  $("noteGrid").append(card);
});

function heartShower(count = 26) {
  const symbols = ["♡", "♥", "✧", "✦"];
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.bottom = `${-10 - Math.random() * 20}px`;
    heart.style.fontSize = `${14 + Math.random() * 22}px`;
    heart.style.setProperty("--dx", `${(Math.random() - .5) * 180}px`);
    heart.style.animationDelay = `${Math.random() * .7}s`;
    document.body.append(heart);
    setTimeout(() => heart.remove(), 3300);
  }
}
$("heartShower").addEventListener("click", () => {
  heartShower();
  $("heartFeedback").textContent = "A whole little sky full of hearts. Just for you. ♡";
});

$("letterOpen").addEventListener("click", () => {
  letterOpen = !letterOpen;
  $("letterPaper").classList.toggle("hidden", !letterOpen);
  $("letterOpen").setAttribute("aria-expanded", String(letterOpen));
  $("letterOpen").querySelector(".letter-hint").textContent = letterOpen ? "your letter is open ♡" : "tap to unfold";
  if (letterOpen) $("letterPaper").scrollIntoView({ behavior: "smooth", block: "start" });
});
$("letterClose").addEventListener("click", () => {
  letterOpen = false; $("letterPaper").classList.add("hidden");
  $("letterOpen").setAttribute("aria-expanded", "false");
  $("letterOpen").scrollIntoView({ behavior: "smooth", block: "center" });
});

const stars = [
  "If I could bottle one thing, it would be the way your smile makes a moment feel lighter.",
  "A reminder from this tiny corner: you are allowed to take up space, rest, and choose happiness.",
  "Somewhere in Rishikesh, a certain RCB fan is quietly cheering for you. Always. ❤️"
];
$("starReveal").addEventListener("click", () => {
  $("starMessage").textContent = stars[Math.floor(Math.random() * stars.length)];
});
const jarNotes = [
  "Aaj paani peena aur apna khayal rakhna. This is a very serious instruction. ♡",
  "You deserve a day that feels as lovely as your favourite song.",
  "Your laugh deserves a permanent place in every year.",
  "One bad day does not get to define your whole story."
];
$("jarReveal").addEventListener("click", () => {
  $("jarMessage").textContent = jarNotes[noteIndex++ % jarNotes.length];
});
const scratchNotes = [
  "Secret: you are someone's favourite notification. 🤍",
  "A little wish: may your next chapter be softer and brighter.",
  "Plot twist: the world is lucky to have your smile in it."
];
$("scratchReveal").addEventListener("click", () => {
  $("scratchMessage").textContent = scratchNotes[Math.floor(Math.random() * scratchNotes.length)];
});
const extraNotes = [
  "A tiny reminder: you don't have to be okay every single day. I'm rooting for you.",
  "If today feels heavy, take it one little step at a time. You matter.",
  "May your 2027 be full of peaceful mornings, silly laughter, and dreams coming true.",
  "And yes, please smile. It suits you. 😌"
];
$("oneMore").addEventListener("click", () => {
  $("oneMoreMessage").textContent = extraNotes[extraIndex++ % extraNotes.length];
  heartShower(10);
});

const target = new Date("2027-01-01T00:00:00+05:30").getTime();
let celebrated = false;
function updateCountdown() {
  const diff = target - Date.now();
  if (diff <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => $(id).textContent = "00");
    $("countdownCaption").textContent = "A brand-new chapter starts now. ♡";
    $("celebration").classList.remove("hidden");
    if (!celebrated) { celebrated = true; heartShower(70); }
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff % 86400000 / 3600000);
  const m = Math.floor(diff % 3600000 / 60000);
  const s = Math.floor(diff % 60000 / 1000);
  $("days").textContent = String(d).padStart(2, "0");
  $("hours").textContent = String(h).padStart(2, "0");
  $("minutes").textContent = String(m).padStart(2, "0");
  $("seconds").textContent = String(s).padStart(2, "0");
}
updateCountdown(); setInterval(updateCountdown, 1000);

$("replay").addEventListener("click", () => {
  $("story").classList.add("hidden");
  $("opening").classList.remove("hidden");
  $("openSurprise").classList.remove("open");
  $("openButton").disabled = false;
  $("openButton").innerHTML = 'Open Your Little Surprise <span>💌</span>';
  window.scrollTo({ top: 0, behavior: "smooth" });
});
