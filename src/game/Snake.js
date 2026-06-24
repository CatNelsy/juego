import { DoublyLinkedList } from '../structures/DoublyLinkedList.js';

export class Snake {
  constructor(startX, startY, dirX, dirY, color) {
    this.body = new DoublyLinkedList();
    this.dirX = dirX;
    this.dirY = dirY;
    this.nextDir = { x: dirX, y: dirY };
    this.color = color;
    this.alive = true;
    this.growSegments = 0;
    this.score = 0;

    // Inicializar longitud 4 (un segmento extra para dar margen al jugador):
    this.body.addToHead(startX - 3 * dirX, startY - 3 * dirY);
    this.body.addToHead(startX - 2 * dirX, startY - 2 * dirY);
    this.body.addToHead(startX - dirX, startY - dirY);
    this.body.addToHead(startX, startY);
  }

  setDirection(x, y) {
    // evitar giro 180°
    if (x === -this.dirX && y === -this.dirY) return;
    this.nextDir = { x, y };
  }

  move() {
    if (!this.alive) return;
    this.dirX = this.nextDir.x;
    this.dirY = this.nextDir.y;
    const head = this.body.head;
    const nx = head.x + this.dirX;
    const ny = head.y + this.dirY;
    this.body.addToHead(nx, ny);
    if (this.growSegments > 0) {
      this.growSegments -= 1;
    } else {
      this.body.removeTail();
    }
  }

  grow(amount = 1) { this.growSegments += amount; }
  contains(x, y) { return this.body.contains(x, y); }
  getHead() { return this.body.head ? { x: this.body.head.x, y: this.body.head.y } : null; }
  getSegments() { return this.body.toArray(); }
}
