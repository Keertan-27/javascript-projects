let userscore = 0;
let computerscore = 0;

const choices = document.querySelectorAll(".choices");
const msg = document.querySelector("#message");

const userScorePara = document.querySelector("#user-score");
const computerScorePara = document.querySelector("#computer-score");

const computerChoice = () => {
  const computerChoices = ["rock", "paper", "scissors"];
  const randomNumber = Math.floor(Math.random() * 3);
  return computerChoices[randomNumber];
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userscore++;
    userScorePara.innerText = userscore;
    msg.innerText = `You wins ${userChoice}, beats ${compChoice}`;
    msg.style.background = "green";
  } else {
    computerscore++;
    computerScorePara.innerText = computerscore;
    msg.innerText = `Computer wins ${compChoice}, beats ${userChoice}`;
    msg.style.background = "red";
  }
};

const drawCondition = () => {
  msg.innerText = "It's a tie! Game Draw";
  msg.style.background = "#081b31";
};

const playGame = (userChoice) => {
  const compChoice = computerChoice();

  if (userChoice === compChoice) {
    drawCondition();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      // paper, scissors
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      // scissors, rock
      userWin = compChoice === "scissors" ? false : true;
    } else {
      // paper, rock
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  console.log(choice);
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
