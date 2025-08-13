let board;
let currentPlayer;
let isGameOver = false;
let mode = 'human';

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');


const WINNING_COMBOS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function setMode(selectedMode) {
    mode = selectedMode;
    startGame();
}

function startGame() {
    board = Array(9).fill('');
    currentPlayer = 'X';
    isGameOver = false;
    statusEl.textContent = "Player X's turn"
    renderBoard();
}

function renderBoard() {
    boardEl.innerHTML = '';
    board.forEach((cell, i) => {
        const cellEl = document.createElement('div');
        cellEl.classList.add('cell');
        cellEl.textContent = cell;
        cellEl.addEventListener('click', () => handleClick(i));
        boardEl.appendChild(cellEl);
    });
}

function handleClick(index) {
    if (board[index] || isGameOver) return;


    board[index] = currentPlayer;
    renderBoard();
    checkWin();
    
    if (!isGameOver) {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        statusEl.textContent = `Player ${currentPlayer}'s turn`;
        
        if(mode === 'computer' && currentPlayer === 'O'){
            setTimeout(computerMove, 500);
        }
    }
}

/*function computerMove() {
    const emptyIndices = board
       .map((cell, i) => (cell === '' ? i : null))
       .filter(i => i !== null);
    if(emptyIndices.length === 0) return;
    const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)]
    handleClick(randomIndex);
}*/

function computerMove() {
    const emptyIndices = board
       .map((cell, i) => (cell === '' ? i : null))
       .filter(i => i !== null);

    if (emptyIndices.length === 0) return;

    // 1. Try to win
    for (let i of emptyIndices) {
        board[i] = 'O';
        if (isWinningMove('O')) {
            board[i]='';
            handleClick(i);
            return;
        }
        board[i] = '';
    }

    // 2. Block opponent
    for (let i of emptyIndices) {
        board[i] = 'X';
        if (isWinningMove('X')) {
            board[i] = ''; 
            handleClick(i);
            return;
        }
        board[i] = '';
    }

    // 3. Take center
    if (emptyIndices.includes(4)) {
        handleClick(4);
        return;
    }

    // 4. Take a corner
    const corners = [0, 2, 6, 8].filter(i => emptyIndices.includes(i));
    if (corners.length > 0) {
        handleClick(corners[Math.floor(Math.random() * corners.length)]);
        return;
    }

    // 5. Take a side
    handleClick(emptyIndices[Math.floor(Math.random() * emptyIndices.length)]);
}


function isWinningMove(player) {
    return WINNING_COMBOS.some(([a, b, c]) => 
        board[a] === player && board[b] === player && board[c] === player
    );
}

function checkWin() {
    for (const combo of WINNING_COMBOS) {
        const [a, b, c] = combo;
        if(board[a] && board[a] === board[b] && board[a] === board[c]) {
            isGameOver = true;
            statusEl.textContent = `Player ${board[a]} wins!`;


            highlightWinningCells(combo);

            setTimeout(clearBoardDisplay, 1000);

            return;
        }
    }
    
    if (!board.includes('')) {
        isGameOver = true;
        statusEl.textContent = "It's a drawl!";
    }
}

function clearBoardDisplay() {
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => {
        cell.textContent = '';
    });
}


function highlightWinningCells(combo) {
    const cells = document.querySelectorAll('.cell');
    combo.forEach(i => {
        cells[i].classList.add('winner');
    });
}

startGame();



