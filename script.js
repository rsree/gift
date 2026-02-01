function goToPage(pageId){
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
}

/* Buttons */
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const sureYesBtn = document.getElementById("sureYesBtn");
const sureNoBtn = document.getElementById("sureNoBtn");

const openGiftBtn = document.getElementById("openGiftBtn");

const giftBox = document.getElementById("giftBox");
const quizBox = document.getElementById("quizBox");
const photoBox = document.getElementById("photoBox");
const msgBox = document.getElementById("msgBox");

const backToLoveBtn = document.getElementById("backToLoveBtn");

/* Page 1 logic */
yesBtn.addEventListener("click", () => {
  goToPage("page3");
});

function moveNoButton(btn){
  const card = btn.closest(".card");
  const cardRect = card.getBoundingClientRect();

  const maxX = cardRect.width - btn.offsetWidth - 20;
  const maxY = cardRect.height - btn.offsetHeight - 20;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  btn.style.position = "absolute";
  btn.style.left = randomX + "px";
  btn.style.top = randomY + "px";
}

noBtn.addEventListener("mouseenter", () => moveNoButton(noBtn));
noBtn.addEventListener("click", () => {
  goToPage("page2");
});

/* Page 2 logic */
sureYesBtn.addEventListener("click", () => {
  goToPage("page3");
});

sureNoBtn.addEventListener("mouseenter", () => moveNoButton(sureNoBtn));
sureNoBtn.addEventListener("click", () => {
  goToPage("page3");
});

/* Page 3 logic */
openGiftBtn.addEventListener("click", () => {
  goToPage("page4");
});

/* Menu page */
giftBox.addEventListener("click", () => goToPage("page5"));
quizBox.addEventListener("click", () => goToPage("page6"));
photoBox.addEventListener("click", () => goToPage("page7"));
msgBox.addEventListener("click", () => goToPage("page8"));

backToLoveBtn.addEventListener("click", () => goToPage("page3"));

/* Quiz */
const submitQuiz = document.getElementById("submitQuiz");
const quizResult = document.getElementById("quizResult");

submitQuiz.addEventListener("click", () => {
  const q1 = document.getElementById("q1").value;
  const q2 = document.getElementById("q2").value;

  if(q1 === "" || q2 === ""){
    quizResult.innerText = "Please answer both questions 😭💗";
    return;
  }

  quizResult.innerText = "Perfect answers 😍💞 I love youuu!";
});

/* =========================
   INSTAGRAM STORY STYLE VIEWER
   Tap Left/Right + Swipe + Auto Next + Progress
   (NO MUSIC)
   ========================= */

const viewer = document.getElementById("viewer");
const viewerImg = document.getElementById("viewerImg");
const viewerCaption = document.getElementById("viewerCaption");

const closeViewer = document.getElementById("closeViewer");
const progressBar = document.getElementById("progressBar");

const leftTap = document.getElementById("leftTap");
const rightTap = document.getElementById("rightTap");

const photoCards = document.querySelectorAll(".photoCard");

let currentIndex = 0;

// Story timing
const STORY_TIME = 2500; // change if you want
const PROGRESS_STEP = 50;

let timer = null;
let progressTimer = null;

// Open story viewer
function openViewer(index){
  currentIndex = index;

  const img = photoCards[currentIndex].querySelector(".photoImg");
  const cap = photoCards[currentIndex].querySelector(".caption");

  viewerImg.src = img.src;
  viewerCaption.innerText = cap ? cap.innerText : "";

  viewer.style.display = "flex";

  startStory();
}

// Close story viewer
function closeStory(){
  viewer.style.display = "none";
  stopStory();
}

// Next story
function nextStory(){
  currentIndex = (currentIndex + 1) % photoCards.length;
  openViewer(currentIndex);
}

// Previous story
function prevStory(){
  currentIndex = (currentIndex - 1 + photoCards.length) % photoCards.length;
  openViewer(currentIndex);
}

// Start auto progress + auto next
function startStory(){
  stopStory();

  progressBar.style.width = "0%";
  let elapsed = 0;

  progressTimer = setInterval(() => {
    elapsed += PROGRESS_STEP;
    const percent = Math.min((elapsed / STORY_TIME) * 100, 100);
    progressBar.style.width = percent + "%";
  }, PROGRESS_STEP);

  timer = setTimeout(() => {
    nextStory();
  }, STORY_TIME);
}

// Stop timers
function stopStory(){
  clearTimeout(timer);
  clearInterval(progressTimer);
  timer = null;
  progressTimer = null;
  progressBar.style.width = "0%";
}

// Click any image to open story
photoCards.forEach((card, index) => {
  const img = card.querySelector(".photoImg");
  img.addEventListener("click", () => openViewer(index));
});

// Tap zones like Instagram
rightTap.addEventListener("click", () => nextStory());
leftTap.addEventListener("click", () => prevStory());

// Close button
closeViewer.addEventListener("click", closeStory);

// Click outside storyBox closes
viewer.addEventListener("click", (e) => {
  if(e.target === viewer){
    closeStory();
  }
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  if(viewer.style.display !== "flex") return;

  if(e.key === "ArrowRight") nextStory();
  if(e.key === "ArrowLeft") prevStory();
  if(e.key === "Escape") closeStory();
});

// Swipe support (Mobile)
let startX = 0;

viewerImg.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

viewerImg.addEventListener("touchend", (e) => {
  const endX = e.changedTouches[0].clientX;
  const diff = startX - endX;

  if(Math.abs(diff) > 50){
    if(diff > 0){
      nextStory();
    }else{
      prevStory();
    }
  }
});
