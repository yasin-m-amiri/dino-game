const dino = document.getElementById("dino");
const obstacle = document.getElementById("obstacle");
const scoreText = document.getElementById("score");
const gameOverText = document.getElementById("game-over");
const restartBtn = document.getElementById("restart-btn");

let isJumping = false;
let isGameOver = false;
let score = 0;
let obstacleSpeed = 6;

function jump() {
  if (isJumping || isGameOver) return;

  isJumping = true;
  dino.classList.add("jump");

  setTimeout(() => {
    dino.classList.remove("jump");
    isJumping = false;
  }, 1000); // زمان طولانی‌تر پرش
}

document.addEventListener("keydown", (e) => {
  if ((e.code === "Space" || e.code === "ArrowUp") && !isGameOver) jump();
});

document.addEventListener("click", () => {
  if (!isGameOver) jump();
});

document.addEventListener("touchstart", () => {
  if (!isGameOver) jump();
});

restartBtn.addEventListener("click", () => {
  location.reload();
});

function moveObstacle() {
  let obstacleX = window.innerWidth;
  obstacle.style.right = "-5vw";

  const move = setInterval(() => {
    if (isGameOver) {
      clearInterval(move);
      return;
    }

    obstacleX -= obstacleSpeed;
    obstacle.style.right = window.innerWidth - obstacleX + "px";

    if (obstacleX < -100) {
      obstacleX = window.innerWidth;
      score++;
      scoreText.textContent = "امتیاز: " + score;

      if (score % 5 === 0) {
        obstacleSpeed += 1;
      }
    }

    checkCollision();
  }, 20);
}

function checkCollision() {
  const dinoRect = dino.getBoundingClientRect();
  const obstacleRect = obstacle.getBoundingClientRect();

  const overlap =
    dinoRect.left < obstacleRect.right &&
    dinoRect.right > obstacleRect.left &&
    dinoRect.bottom > obstacleRect.top &&
    dinoRect.top < obstacleRect.bottom;

  if (overlap) {
    endGame();
  }
}

function endGame() {
  isGameOver = true;
  gameOverText.style.display = "block";
  restartBtn.style.display = "block";
}

moveObstacle();