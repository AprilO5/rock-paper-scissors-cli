const choices = ["rock", "paper", "scissors"];

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

export function playRound(playerChoice) {
  const computerChoice = getComputerChoice();

  if (playerChoice === computerChoice) {
    return {
      winner: "tie",
      playerChoice,
      computerChoice,
      message: "It's a tie!"
    };
  }

  if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    return {
      winner: "player",
      playerChoice,
      computerChoice,
      message: "You win!"
    };
  }

  return {
    winner: "computer",
    playerChoice,
    computerChoice,
    message: "Computer wins!"
  };
}