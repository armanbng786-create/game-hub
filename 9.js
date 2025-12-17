function play(user) {
  let arr = ["rock", "paper", "scissors"];
  let comp = arr[Math.floor(Math.random() * 3)];

  let result = "Draw";

  if (
    (user === "rock" && comp === "scissors") ||
    (user === "paper" && comp === "rock") ||
    (user === "scissors" && comp === "paper")
  ) {
    result = "You Win!";
  } else if (user !== comp) {
    result = "Computer Wins!";
  }

  document.getElementById("result").innerText =
    `You: ${user} | Computer: ${comp} → ${result}`;
}
