let boxes = document.querySelectorAll('.box');
let reset = document.querySelector('#reset');
let turnX = true; // X starts first
let gameOver = false; // Game is not over initially

let scoreX = 0;
let scoreO = 0;
let scoreDraw = 0;
let scoreXSpan = document.getElementById('score-x');
let scoreOSpan = document.getElementById('score-o');
let scoreDrawSpan = document.getElementById('score-draw');

function updateScoreboard() {
    scoreXSpan.textContent = `X Wins: ${scoreX}`;
    scoreOSpan.textContent = `O Wins: ${scoreO}`;
    scoreDrawSpan.textContent = `Draws: ${scoreDraw}`;
}


let winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];


boxes.forEach((box) => {
    box.addEventListener('click', () => {
        if (gameOver || box.innerText) return;
        if(turnX) {
            box.innerText = 'X';
            turnX = false; // Switch turn to O
        }
        else {
            box.innerText = 'O';
            turnX = true; // Switch turn to X
        }
        box.disabled = true // Disable the box after click   
        checkWin();
        checkDraw();
    });
});



const checkWin = () => {
    for(let pattern of winningCombinations) {
        if(boxes[pattern[0]].innerText && boxes[pattern[0]].innerText === boxes[pattern[1]].innerText && boxes[pattern[0]].innerText === boxes[pattern[2]].innerText) {
            let winner = boxes[pattern[0]].innerText;
            alert(`Player ${winner} wins!`);
            gameOver = true;
            if (winner === 'X') scoreX++;
            else if (winner === 'O') scoreO++;
            updateScoreboard();
            return;
        }
    }
};

const checkDraw = () => {
    if (!gameOver && Array.from(boxes).every(box => box.innerText)) {
        alert('Draw!');
        scoreDraw++;
        updateScoreboard();
        gameOver = true;
    }
};

reset.addEventListener('click', () => {
    boxes.forEach(box => {
        box.innerText = '';
        box.disabled = false;
    });
    turnX = true;
    gameOver = false;
});

