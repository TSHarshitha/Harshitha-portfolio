const canvas = document.getElementById("gameCanvas")
const ctx = canvas.getContext("2d")

/* =========================
   TIME SWAP (slow motion)
========================= */
let slowActive = false
let slowCooldown = false

document.addEventListener("keydown", e=>{
  if(e.key === "Shift" && !slowCooldown){
    slowActive = true
    slowCooldown = true

    setTimeout(()=> slowActive = false, 2000)   // slow for 2 sec
    setTimeout(()=> slowCooldown = false, 5000) // cooldown
  }
})

function gameSpeed(base){
  return slowActive ? base * 0.4 : base
}

/* =========================
   COMBO SCORING
========================= */
let score = 0
let combo = 0

function addScore(points){
  combo++
  score += points * combo
}

function resetCombo(){
  combo = 0
}

function drawHUD(){
  ctx.fillStyle = "#1f0101"  // match CSS dark colour
  ctx.font = "14px monospace"; // larger font size for readability
  ctx.fillText("Score: " + score, 10, 25)
  ctx.fillText("Combo: " + combo, 10, 50)
  ctx.fillText("Slow Ready: " + (!slowCooldown), 10, 73)
  // draw lives on right side
  const livesText = "Lives: " + lives;
  const textWidth = ctx.measureText(livesText).width;
  ctx.fillText(livesText, canvas.width - textWidth - 10, 25);
}