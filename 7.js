let turn = "X";
let board = document.getElementById("board");

for (let i = 0; i < 9; i++) {
  let cell = document.createElement("div");
  cell.className = "card";
  cell.onclick = () => {
    if (cell.innerText === "") {
      cell.innerText = turn;
      turn = turn === "X" ? "O" : "X";
    }
  };
  board.appendChild(cell);
}
