const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 25;
const rows = canvas.height / box;
const cols = canvas.width / box;

let score = 0;
let speed = 120;

let snake = [{ x: 5 * box, y: 5 * box }];
let d;
let game;

// --------------------
// Obstáculos diarios
// --------------------
function generarObstaculosDiarios() {
  const hoy = new Date();
  const seed = hoy.getFullYear() * 10000 + (hoy.getMonth() + 1) * 100 + hoy.getDate();
  let rand = mulberry32(seed);

  let obs = [];
  for (let i = 0; i < 8; i++) {
    let x = Math.floor(rand() * cols) * box;
    let y = Math.floor(rand() * rows) * box;
    if (!(x === 5 * box && y === 5 * box)) {
      obs.push({ x, y });
    }
  }
  return obs;
}

function mulberry32(seed) {
  return function () {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
}

let obstacles = generarObstaculosDiarios();

// --------------------
// Frutas móviles (emoji 🍎🍌🍇)
// --------------------
const emojis = ["🍎", "🍌", "🍇", "🍒", "🍊"];

function generarFrutasDiarias() {
  const hoy = new Date();
  const seed = hoy.getFullYear() * 10000 + (hoy.getMonth() + 1) * 100 + hoy.getDate();
  let rand = mulberry32(seed);

  let numFrutas = 1 + Math.floor(rand() * 3);
  let fruits = [];

  for (let i = 0; i < numFrutas; i++) {
    fruits.push({
      x: Math.floor(rand() * cols) * box,
      y: Math.floor(rand() * rows) * box,
      dx: rand() > 0.5 ? box : 0,
      dy: rand() > 0.5 ? box : 0,
      emoji: emojis[Math.floor(rand() * emojis.length)],
      stepDelay: 6, // controla qué tan lento se mueve
      stepCount: 0
    });
  }
  return fruits;
}

let fruits = generarFrutasDiarias();

function moverFrutas() {
  fruits.forEach(fruit => {
    fruit.stepCount++;
    if (fruit.stepCount >= fruit.stepDelay) {
      fruit.stepCount = 0;
      fruit.x += fruit.dx;
      fruit.y += fruit.dy;

      if (fruit.x < 0 || fruit.x >= canvas.width) {
        fruit.dx *= -1;
        fruit.x += fruit.dx;
      }
      if (fruit.y < 0 || fruit.y >= canvas.height) {
        fruit.dy *= -1;
        fruit.y += fruit.dy;
      }
    }
  });
}

// --------------------
// Controles
// --------------------
document.addEventListener("keydown", direction);

function direction(event) {
  if (event.key === "ArrowLeft" && d !== "RIGHT") d = "LEFT";
  else if (event.key === "ArrowUp" && d !== "DOWN") d = "UP";
  else if (event.key === "ArrowRight" && d !== "LEFT") d = "RIGHT";
  else if (event.key === "ArrowDown" && d !== "UP") d = "DOWN";
}

// --------------------
// Cuadrícula
// --------------------
function drawGrid() {
  ctx.strokeStyle = "#ccc";
  for (let i = 0; i <= rows; i++) {
    ctx.beginPath();
    ctx.moveTo(0, i * box);
    ctx.lineTo(canvas.width, i * box);
    ctx.stroke();
  }
  for (let j = 0; j <= cols; j++) {
    ctx.beginPath();
    ctx.moveTo(j * box, 0);
    ctx.lineTo(j * box, canvas.height);
    ctx.stroke();
  }
}

// --------------------
// Dibujar juego
// --------------------
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Cuadrícula
  drawGrid();

  // Obstáculos
  ctx.fillStyle = "black";
  obstacles.forEach(ob => {
    ctx.fillRect(ob.x, ob.y, box, box);
  });

  // Snake
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "blue" : "lightblue";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  // Frutas móviles (emoji en el canvas)
  fruits.forEach(fruit => {
    ctx.font = "20px Arial";
    ctx.fillText(fruit.emoji, fruit.x + 4, fruit.y + 20);
  });

  // Puntaje
  ctx.fillStyle = "#000";
  ctx.font = "18px Arial";
  ctx.fillText("Puntaje: " + score, 10, 20);

  // Movimiento snake
  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (d === "LEFT") snakeX -= box;
  if (d === "UP") snakeY -= box;
  if (d === "RIGHT") snakeX += box;
  if (d === "DOWN") snakeY += box;

  // Comer frutas
  let comio = false;
  fruits.forEach(fruit => {
    if (snakeX === fruit.x && snakeY === fruit.y) {
      score += 5;
      fruit.x = Math.floor(Math.random() * cols) * box;
      fruit.y = Math.floor(Math.random() * rows) * box;
      comio = true;
    }
  });

  if (!comio) {
    snake.pop();
  }

  let newHead = { x: snakeX, y: snakeY };

  // Colisiones
  if (
    snakeX < 0 || snakeX >= canvas.width ||
    snakeY < 0 || snakeY >= canvas.height ||
    collision(newHead, snake) ||
    collision(newHead, obstacles)
  ) {
    clearInterval(game);
    alert("❌ Fin del Desafío. Puntaje: " + score);
    location.reload();
  }

  snake.unshift(newHead);

  // Mover frutas más lento que la snake
  moverFrutas();
}

function collision(head, array) {
  return array.some(segment => segment.x === head.x && segment.y === head.y);
}

// Inicia el juego
game = setInterval(draw, speed);
