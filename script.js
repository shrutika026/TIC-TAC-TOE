const boardEl = document.getElementById("gameBoard");
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

let currentPlayer = "X";
let gameActive = true;
let gameState = Array(9).fill("");

const wins = [
  [0,1,2],[3,4,5],[6,7,8], // rows
  [0,3,6],[1,4,7],[2,5,8], // cols
  [0,4,8],[2,4,6]          // diagonals
];

function createBoard() {
  boardEl.innerHTML = "";
  gameState.forEach((_, idx) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.dataset.index = idx;
    cell.addEventListener("click", onCellClick);
    boardEl.appendChild(cell);
  });
  statusEl.textContent = "Player X's turn";
}

function onCellClick(e) {
  const idx = Number(e.currentTarget.dataset.index);
  if (!gameActive || gameState[idx]) return;

  gameState[idx] = currentPlayer;
  e.currentTarget.textContent = currentPlayer;
  e.currentTarget.classList.add("taken");

  const winLine = getWinningLine();
  if (winLine) {
    highlight(winLine);
    statusEl.textContent = `🎉 Player ${currentPlayer} wins!`;
    gameActive = false;
    return;
  }

  if (gameState.every(v => v)) {
    statusEl.textContent = "🤝 It's a draw!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusEl.textContent = `Player ${currentPlayer}'s turn`;
}

function getWinningLine() {
  for (const [a,b,c] of wins) {
    if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
      return [a,b,c];
    }
  }
  return null;
}

function highlight(indices) {
  const cells = [...document.querySelectorAll(".cell")];
  indices.forEach(i => cells[i].classList.add("winner"));
}

resetBtn.addEventListener("click", () => {
  currentPlayer = "X";
  gameActive = true;
  gameState = Array(9).fill("");
  createBoard();
});

createBoard();
