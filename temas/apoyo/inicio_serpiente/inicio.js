const btnJugar = document.getElementById('btn-jugar');
const pantallaInicial = document.getElementById('pantalla-inicial');
const pantallaJuego = document.getElementById('pantalla-juego');

btnJugar.addEventListener('click', () => {
  pantallaInicial.style.display = 'none';
  pantallaJuego.style.display = 'block';
  iniciarJuego();
});

function iniciarJuego() {
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");

  const box = 20;
  let score = 0;
  let snake = [{ x: 9 * box, y: 10 * box }];
  let food = {
    x: Math.floor(Math.random() * 19 + 1) * box,
    y: Math.floor(Math.random() * 19 + 1) * box
  };
  let d;
  let game;

  document.addEventListener("keydown", direction);

  function direction(event) {
    if (event.key === "ArrowLeft" && d !== "RIGHT") d = "LEFT";
    else if (event.key === "ArrowUp" && d !== "DOWN") d = "UP";
    else if (event.key === "ArrowRight" && d !== "LEFT") d = "RIGHT";
    else if (event.key === "ArrowDown" && d !== "UP") d = "DOWN";
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < snake.length; i++) {
      ctx.fillStyle = i === 0 ? "blue" : "lightblue";
      ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }

    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(food.x + box / 2, food.y + box / 2, box / 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#000";
    ctx.font = "18px Arial";
    ctx.fillText("Puntaje: " + score, 10, 20);

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if (d === "LEFT") snakeX -= box;
    if (d === "UP") snakeY -= box;
    if (d === "RIGHT") snakeX += box;
    if (d === "DOWN") snakeY += box;

    if (snakeX === food.x && snakeY === food.y) {
      score++;
      food = {
        x: Math.floor(Math.random() * 19 + 1) * box,
        y: Math.floor(Math.random() * 19 + 1) * box
      };
    } else {
      snake.pop();
    }

    let newHead = { x: snakeX, y: snakeY };

    if (
      snakeX < 0 || snakeX >= canvas.width ||
      snakeY < 0 || snakeY >= canvas.height ||
      collision(newHead, snake)
    ) {
      clearInterval(game);
      alert("¡Game Over! Puntaje: " + score);
      location.reload();
    }

    snake.unshift(newHead);
  }

  function collision(head, array) {
    return array.some(segment => segment.x === head.x && segment.y === head.y);
  }

  game = setInterval(draw, 100);
}
