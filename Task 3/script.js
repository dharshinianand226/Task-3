let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let vsComputer = false;

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");
const pvpBtn = document.getElementById("pvpBtn");
const pvcBtn = document.getElementById("pvcBtn");

const winningConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

pvpBtn.onclick = () => {
    vsComputer = false;
    resetGame();
    alert("Player vs Player Mode Activated");
};

pvcBtn.onclick = () => {
    vsComputer = true;
    resetGame();
    alert("Player vs Computer (Easy) Mode Activated");
};

cells.forEach(cell => {
    cell.addEventListener("click", () => {
        const index = cell.getAttribute("data-index");
        if (board[index] !== "" || !gameActive) return;

        makeMove(index, currentPlayer);

        if (vsComputer && gameActive) {
            setTimeout(computerMove, 500);
        }
    });
});

function makeMove(index, player) {
    board[index] = player;
    cells[index].textContent = player;

    if (checkWin(player)) {
        statusText.textContent = `${player} Wins!`;
        gameActive = false;
        return;
    }

    if (board.every(cell => cell !== "")) {
        statusText.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = player === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function computerMove() {
    let available = board
        .map((val, i) => val === "" ? i : null)
        .filter(val => val !== null);

    let randomIndex = available[Math.floor(Math.random() * available.length)];
    makeMove(randomIndex, "O");
}

function checkWin(player) {
    return winningConditions.some(condition => 
        condition.every(index => board[index] === player)
    );
}

resetBtn.onclick = resetGame;

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = "Player X's Turn";
    cells.forEach(cell => cell.textContent = "");
}