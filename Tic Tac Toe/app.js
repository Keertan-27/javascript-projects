let boxes = document.querySelectorAll('.box');
let reset = document.querySelector('#reset');
let turnX = true; // X starts first
let gameOver = false; // Game is not over initially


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
    });
});


const checkWin = () => {
    for(let pattern of winningCombinations) {
        if(boxes[pattern[0]].innerText && boxes[pattern[0]].innerText === boxes[pattern[1]].innerText && boxes[pattern[0]].innerText === boxes[pattern[2]].innerText) {
            alert(`Player ${boxes[pattern[0]].innerText} wins!`);
            gameOver = true;
            break;
        }
    }
};

