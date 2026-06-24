import { Snake } from './Snake.js';
import { Food } from './Food.js';

export class GameEngine {
  constructor(options = {}) {
    this.cols = options.cols || 30;
    this.rows = options.rows || 20;
    this.cellSize = options.cellSize || 24;
    // Hacer el tick un poco más lento por defecto para facilitar control (aprox. 7 FPS)
    this.tickMs = options.tickMs || 140;

    this.snake1 = new Snake(5, 10, 1, 0, '#00FF88');
    this.snake2 = new Snake(24, 10, -1, 0, '#FF6B35');

    this.food = new Food(this.cols, this.rows);
    this.spawnFood();

    this.interval = null;
    this.onUpdate = null;
    this.onGameOver = null;

    this.input1 = { x: this.snake1.dirX, y: this.snake1.dirY };
    this.input2 = { x: this.snake2.dirX, y: this.snake2.dirY };
  }

  spawnFood() {
    this.food.spawn([ (x,y) => this.snake1.contains(x,y), (x,y) => this.snake2.contains(x,y) ]);
  }

  setOnUpdate(fn) { this.onUpdate = fn; }
  setOnGameOver(fn) { this.onGameOver = fn; }

  queueInput(player, x, y) { if (player === 1) this.input1 = { x, y }; else this.input2 = { x, y }; }

  start() { if (this.interval) return; this.interval = setInterval(() => this.tick(), this.tickMs); }
  stop() { if (this.interval) { clearInterval(this.interval); this.interval = null; } }

  reset() {
    this.stop();
    this.snake1 = new Snake(5, 10, 1, 0, '#00FF88');
    this.snake2 = new Snake(24, 10, -1, 0, '#FF6B35');
    this.spawnFood();
  }

  tick() {
    if (!this.snake1.alive && !this.snake2.alive) { this.stop(); if (this.onGameOver) this.onGameOver(); return; }

    this.snake1.setDirection(this.input1.x, this.input1.y);
    this.snake2.setDirection(this.input2.x, this.input2.y);

    this.snake1.move();
    this.snake2.move();

    this.checkCollisions();

    const h1 = this.snake1.getHead();
    const h2 = this.snake2.getHead();
    if (h1 && h1.x === this.food.pos.x && h1.y === this.food.pos.y && this.snake1.alive) {
      this.snake1.grow(1);
      this.snake1.score += 10;
      this.spawnFood();
    }
    if (h2 && h2.x === this.food.pos.x && h2.y === this.food.pos.y && this.snake2.alive) {
      this.snake2.grow(1);
      this.snake2.score += 10;
      this.spawnFood();
    }

    if (this.onUpdate) this.onUpdate(this.getState());
  }

  checkCollisions() {
    const h1 = this.snake1.getHead();
    const h2 = this.snake2.getHead();
    const hitWall = (h) => !h || (h.x < 0 || h.x >= this.cols || h.y < 0 || h.y >= this.rows);

    if (h1 && h2 && h1.x === h2.x && h1.y === h2.y) {
      this.snake1.alive = false; this.snake2.alive = false; this.stop(); if (this.onGameOver) this.onGameOver(); return;
    }

    if (h1 && hitWall(h1)) this.snake1.alive = false;
    if (h2 && hitWall(h2)) this.snake2.alive = false;

    const collidesWithOwn = (snake) => {
      const head = snake.body.head;
      let cur = head ? head.next : null;
      while (cur) { if (cur.x === head.x && cur.y === head.y) return true; cur = cur.next; }
      return false;
    };

    if (this.snake1.alive && collidesWithOwn(this.snake1)) this.snake1.alive = false;
    if (this.snake2.alive && collidesWithOwn(this.snake2)) this.snake2.alive = false;

    if (this.snake1.alive && this.snake2.body.contains(h1.x, h1.y)) this.snake1.alive = false;
    if (this.snake2.alive && this.snake1.body.contains(h2.x, h2.y)) this.snake2.alive = false;

    if ((!this.snake1.alive || !this.snake2.alive) && (!this.snake1.alive && !this.snake2.alive)) {
      this.stop(); if (this.onGameOver) this.onGameOver();
    } else if (!this.snake1.alive || !this.snake2.alive) {
      this.stop(); if (this.onGameOver) this.onGameOver();
    }
  }

  getState() {
    return {
      cols: this.cols,
      rows: this.rows,
      cellSize: this.cellSize,
      snake1: { segments: this.snake1.getSegments(), color: this.snake1.color, score: this.snake1.score, alive: this.snake1.alive },
      snake2: { segments: this.snake2.getSegments(), color: this.snake2.color, score: this.snake2.score, alive: this.snake2.alive },
      food: { x: this.food.pos.x, y: this.food.pos.y }
    };
  }
}
