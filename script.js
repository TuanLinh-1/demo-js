function goTo(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Xử lý form
document.getElementById("answerForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("answerForm").style.display = "none";
  document.getElementById("success-emoji").style.display = "block";
});

// Trò chơi ghép tranh (demo placeholder)
const tray = document.getElementById("tray");
const board = document.getElementById("board");
const status = document.getElementById("status");

function createPiece(id) {
  const piece = document.createElement("div");
  piece.textContent = "🧩";
  piece.draggable = true;
  piece.id = id;
  piece.addEventListener("dragstart", e => {
    e.dataTransfer.setData("piece", id);
  });
  return piece;
}

for (let i = 1; i <= 4; i++) {
  tray.appendChild(createPiece("p" + i));
}

board.addEventListener("dragover", e => e.preventDefault());
board.addEventListener("drop", e => {
  e.preventDefault();
  const pieceId = e.dataTransfer.getData("piece");
  const piece = document.getElementById(pieceId);
  board.appendChild(piece);
  if (board.children.length === 4) {
    status.textContent = "🎉 Bạn đã hoàn thành bức tranh!";
  }
});

document.getElementById("reset").addEventListener("click", () => {
  tray.innerHTML = "";
  board.innerHTML = "";
  status.textContent = "";
  for (let i = 1; i <= 4; i++) {
    tray.appendChild(createPiece("p" + i));
  }
});
