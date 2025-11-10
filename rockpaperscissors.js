// Building a Rock Paper Scissor game that is played versus a computer.
// - The computer has to randomly choose between "Rock, Paper & Scissors"
// - The player must choose between those three options
// - Display the score
// - Add a timer to let the player choose
// - Reset the game after 10s

let playerScore = 0;
let computerScore = 0;
let timer;
let timeLeft = 10;
let buttonDisabled = false;

const buttons = document.querySelectorAll(".rps-options button");
const playerScoreDisplay = document.getElementById("playerScore");
const computerScoreDisplay = document.getElementById("computerScore");
const resultDisplay = document.getElementById("result");
const timerDisplay = document.getElementById("timer");
const playAgainButton = document.getElementById("playAgain");

buttons.forEach((buttons) => {
  buttons.addEventListener("click", () => {
    if (buttonDisabled) return;

    const playerChoice = buttons.dataset.choice;
    playRound(playerChoice);
  });
});

playAgainButton.addEventListener("click", resetGame);

function resetGame() {
  playerScore = 0;
  computerScore = 0;

  playerScoreDisplay.textContent = playerScore;
  computerScoreDisplay.textContent = computerScore;
  resultDisplay.textContent = "New Game started!";

  playAgainButton.style.display = "none";

  buttonDisabled = false;
  resetTimer();
}
startTimer();

function playRound(playerChoice) {
  const computerChoice = getComputerChoice();
  const result = getResult(playerChoice, computerChoice);

  if (result === "You win!") {
    playerScore++;
  } else if (result === "Computer wins!") {
    computerScore++;
  }

  playerScoreDisplay.textContent = playerScore;
  computerScoreDisplay.textContent = computerScore;
  resultDisplay.textContent = `You chose ${playerChoice}, computer chose ${computerChoice}. ${result}`;

  if (playerScore === 5 || computerScore === 5) {
    clearInterval(timer);
    buttonDisabled = true;

    if (playerScore === 5) {
      resultDisplay.textContent = "🏆 You reached 5 points! You win!";
    } else {
      resultDisplay.textContent = "💻 Computer reached 5 points! You lose!";
    }

    // Show Play Again button
    playAgainButton.style.display = "inline-block";
    return; // stop further rounds
  }

  resetTimer();
}

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomizer = Math.floor(Math.random() * choices.length);
  return choices[randomizer];
}

function getResult(player, computer) {
  if (player === computer) return "It's a tie!";
  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "You win!";
  } else {
    return "Computer wins!";
  }
}

function startTimer() {
  timeLeft = 10;
  timerDisplay.textContent = `⏰ Time left: ${timeLeft}`;
  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `⏱️ Time left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      resultDisplay.textContent = "⏰ Time’s up! Computer wins this round!";
      computerScore++;
      computerScoreDisplay.textContent = computerScore;

      buttonDisabled = true;
      // Start new round after 2 seconds
      setTimeout(resetTimer, 2000);
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
  buttonDisabled = false;
  startTimer();
}
