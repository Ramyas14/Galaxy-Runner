const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
canvas.width = 400;
canvas.height = 600;

// Game variables
let spaceship = { x: 180, y: 500, width: 40, height: 40 };
let asteroids = [];
let stars = [];
let score = 0;
let gameOver = false;
let gameStarted = false;

// Start button
const startBtn = document.getElementById("startBtn");
startBtn.addEventListener("click", () => {
    gameStarted = true;              
    startBtn.style.display = "none"; 
    update();                        
});

// Draw functions
function drawSpaceship() {
  ctx.fillStyle = "cyan";
  ctx.fillRect(spaceship.x, spaceship.y, spaceship.width, spaceship.height);
}

function drawAsteroids() {
  ctx.fillStyle = "red";
  asteroids.forEach(a => ctx.fillRect(a.x, a.y, a.size, a.size));
}

function drawStars() {
  ctx.fillStyle = "yellow";
  stars.forEach(s => ctx.fillRect(s.x, s.y, s.size, s.size));
}

// Collision detection
function isCollide(a) {
  return a.x < spaceship.x + spaceship.width &&
         a.x + a.size > spaceship.x &&
         a.y < spaceship.y + spaceship.height &&
         a.y + a.size > spaceship.y;
}

// Update loop
function update() {
  if (!gameStarted) return; // Wait for Start button
  if (gameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawSpaceship();

  asteroids.forEach(a => a.y += 3);
  stars.forEach(s => s.y += 2);

  drawAsteroids();
  drawStars();

  asteroids.forEach(a => {
    if (a.y > canvas.height) a.y = -20;
    if (isCollide(a)) {
      gameOver = true;
      alert("Game Over! Score: " + score);
      document.location.reload();
    }
  });

  stars.forEach((s, i) => {
    if (s.y > canvas.height) s.y = -20;
    if (isCollide(s)) {
      score++;
      stars.splice(i, 1);
    }
  });

  ctx.fillStyle = "white";
  ctx.fillText("Score: " + score, 10, 20);

  requestAnimationFrame(update);
}

// Keyboard controls
document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft" && spaceship.x > 0) spaceship.x -= 20;
  if (e.key === "ArrowRight" && spaceship.x < canvas.width - spaceship.width) spaceship.x += 20;
});

// Spawn objects
setInterval(() => {
  if (gameStarted) asteroids.push({ x: Math.random() * 360, y: -20, size: 30 });
}, 1000);

setInterval(() => {
  if (gameStarted) stars.push({ x: Math.random() * 360, y: -20, size: 20 });
}, 1500);
