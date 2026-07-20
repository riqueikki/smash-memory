/* ==========================================================
   SMASH MEMORY - Jogo da Memória Super Smash Bros (fan-made)
   Lógica do jogo: embaralhar, virar cartas, checar pares, HUD
   ========================================================== */

// Os "8 personagens principais" (roster original do Smash 64)
// As imagens vêm de images-data.js (base64), sem depender de pasta externa.
const CHARACTERS = [
  { id: "mario",   name: "Mario",   img: CHAR_IMAGES.mario,   className: "mario"   },
  { id: "link",    name: "Link",    img: CHAR_IMAGES.link,    className: "link"    },
  { id: "pikachu", name: "Pikachu", img: CHAR_IMAGES.pikachu, className: "pikachu" },
  { id: "fox",     name: "Fox",     img: CHAR_IMAGES.fox,     className: "fox"     },
  { id: "yoshi",   name: "Yoshi",   img: CHAR_IMAGES.yoshi,   className: "yoshi"   },
  { id: "kirby",   name: "Kirby",   img: CHAR_IMAGES.kirby,   className: "kirby"   },
  { id: "dk",      name: "DK",      img: CHAR_IMAGES.dk,      className: "dk"      },
  { id: "samus",   name: "Samus",   img: CHAR_IMAGES.samus,   className: "samus"   },
];

const boardEl = document.getElementById("game-board");
const timerEl = document.getElementById("timer");
const movesEl = document.getElementById("moves");
const pairsEl = document.getElementById("pairs");
const restartBtn = document.getElementById("restart-btn");
const winModal = document.getElementById("win-modal");
const finalMovesEl = document.getElementById("final-moves");
const finalTimeEl = document.getElementById("final-time");
const playAgainBtn = document.getElementById("play-again-btn");

let flippedCards = [];
let matchedCount = 0;
let moves = 0;
let seconds = 0;
let timerInterval = null;
let boardLocked = false;

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTime(totalSeconds) {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function startTimer() {
  clearInterval(timerInterval);
  seconds = 0;
  timerEl.textContent = formatTime(seconds);
  timerInterval = setInterval(() => {
    seconds++;
    timerEl.textContent = formatTime(seconds);
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

function createCardElement(character, uid) {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.charId = character.id;
  card.dataset.uid = uid;

  card.innerHTML = `
    <div class="card-inner">
      <div class="card-face card-back"></div>
      <div class="card-face card-front ${character.className}">
        <img class="char-img" src="${character.img}" alt="${character.name}" draggable="false" />
        <span class="char-name">${character.name}</span>
      </div>
    </div>
  `;

  card.addEventListener("click", () => onCardClick(card));
  return card;
}

function buildBoard() {
  boardEl.innerHTML = "";
  flippedCards = [];
  matchedCount = 0;
  moves = 0;
  boardLocked = false;

  movesEl.textContent = moves;
  pairsEl.textContent = `0 / ${CHARACTERS.length}`;
  winModal.classList.add("hidden");

  const deck = shuffle([...CHARACTERS, ...CHARACTERS]).map((char, index) => ({
    ...char,
    uid: `${char.id}-${index}`,
  }));

  deck.forEach((char) => {
    const cardEl = createCardElement(char, char.uid);
    boardEl.appendChild(cardEl);
  });

  startTimer();
}

function onCardClick(card) {
  if (boardLocked) return;
  if (card.classList.contains("flipped") || card.classList.contains("matched")) return;
  if (flippedCards.length === 2) return;

  card.classList.add("flipped");
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    moves++;
    movesEl.textContent = moves;
    checkForMatch();
  }
}

function checkForMatch() {
  const [first, second] = flippedCards;
  const isMatch = first.dataset.charId === second.dataset.charId;

  if (isMatch) {
    first.classList.add("matched");
    second.classList.add("matched");
    matchedCount++;
    pairsEl.textContent = `${matchedCount} / ${CHARACTERS.length}`;
    flippedCards = [];

    if (matchedCount === CHARACTERS.length) {
      handleWin();
    }
  } else {
    boardLocked = true;
    setTimeout(() => {
      first.classList.remove("flipped");
      second.classList.remove("flipped");
      flippedCards = [];
      boardLocked = false;
    }, 900);
  }
}

function handleWin() {
  stopTimer();
  finalMovesEl.textContent = moves;
  finalTimeEl.textContent = formatTime(seconds);
  setTimeout(() => {
    winModal.classList.remove("hidden");
  }, 500);
}

restartBtn.addEventListener("click", buildBoard);
playAgainBtn.addEventListener("click", buildBoard);

buildBoard();
