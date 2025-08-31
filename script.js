const container = document.getElementById('puzzle-container');
const shuffleBtn = document.getElementById('shuffle-btn');
const message = document.getElementById('message');
const moveCountEl = document.getElementById('move-count');

let tiles = [];
let emptyIndex = 8; // last tile is empty
let moveCount = 0;

// Initialize puzzle
function init() {
  tiles = [];
  container.innerHTML = '';
  moveCount = 0;
  moveCountEl.textContent = moveCount;
  message.textContent = '';

  for (let i = 1; i <= 8; i++) tiles.push(i);
  tiles.push(null); // empty space

  render();
}

// Render puzzle
function render() {
  container.innerHTML = '';
  tiles.forEach((value, index) => {
    const tile = document.createElement('div');
    tile.className = 'tile';
    if (value === null) {
      tile.classList.add('empty');
    } else {
      tile.textContent = value;
      tile.addEventListener('click', () => moveTile(index));
    }
    container.appendChild(tile);
  });
}

// Move tile if adjacent to empty
function moveTile(index) {
  const row = Math.floor(index / 3);
  const col = index % 3;
  const emptyRow = Math.floor(emptyIndex / 3);
  const emptyCol = emptyIndex % 3;

  if ((Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
      (Math.abs(col - emptyCol) === 1 && row === emptyRow)) {
    tiles[emptyIndex] = tiles[index];
    tiles[index] = null;
    emptyIndex = index;
    moveCount++;
    moveCountEl.textContent = moveCount;
    render();
    checkWin();
  }
}

// Shuffle tiles
function shuffle() {
  for (let i = 0; i < 200; i++) {
    const moves = getMovableTiles();
    const move = moves[Math.floor(Math.random() * moves.length)];
    moveTile(move);
  }
  moveCount = 0;
  moveCountEl.textContent = moveCount;
  message.textContent = '';
}

// Get movable tiles
function getMovableTiles() {
  const moves = [];
  const row = Math.floor(emptyIndex / 3);
  const col = emptyIndex % 3;
  if (row > 0) moves.push(emptyIndex - 3);
  if (row < 2) moves.push(emptyIndex + 3);
  if (col > 0) moves.push(emptyIndex - 1);
  if (col < 2) moves.push(emptyIndex + 1);
  return moves;
}

// Check if player won
function checkWin() {
  for (let i = 0; i < 8; i++) {
    if (tiles[i] !== i + 1) return;
  }
  message.textContent = '🎉 You solved the puzzle!';
  animateWin();
}

// Winning animation
function animateWin() {
  const tileElements = document.querySelectorAll('.tile');
  tileElements.forEach(tile => {
    if (!tile.classList.contains('empty')) {
      tile.style.transition = 'transform 0.5s, background-color 0.5s';
      tile.style.transform = 'scale(1.2)';
      setTimeout(() => tile.style.transform = 'scale(1)', 500);
    }
  });
}

shuffleBtn.addEventListener('click', shuffle);

init();