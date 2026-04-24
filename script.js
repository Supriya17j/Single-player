let player = localStorage.getItem("player") || 0;
let ai = localStorage.getItem("ai") || 0;

function updateScore(p, a) {
  player = Number(player) + p;
  ai = Number(ai) + a;

  localStorage.setItem("player", player);
  localStorage.setItem("ai", ai);

  if (player == 5) {
    alert("🎉 You Win!");
    reset();
  } else if (ai == 5) {
    alert("🤖 AI Wins!");
    reset();
  }
}

function reset() {
  localStorage.setItem("player", 0);
  localStorage.setItem("ai", 0);
}