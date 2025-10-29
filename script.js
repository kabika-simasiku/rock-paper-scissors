const displayWinner = document.getElementById("display");
const selectionResult = document.getElementById("results");
const playerButtons = document.querySelectorAll("button");

function play(playerChoice) {
  const choices = ["rock", "paper", "scissors"];
  const emojis = { rock: "✊", paper: "✋", scissors: "✌️" };
  const computerChoice = choices[Math.floor(Math.random() * choices.length)];

  // Display selections with emojis
  selectionResult.textContent = `You: ${emojis[playerChoice]} | Computer: ${emojis[computerChoice]}`;

  // Decide winner
  if (playerChoice === computerChoice) {
    displayWinner.textContent = "It's a tie!";
    displayWinner.className = "tie";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    displayWinner.textContent = "You win! 🎉";
    displayWinner.className = "win";
  } else {
    displayWinner.textContent = "You lose! 💀";
    displayWinner.className = "lose";
  }
}

// Event listeners
playerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    play(button.dataset.choice);
  });
});
