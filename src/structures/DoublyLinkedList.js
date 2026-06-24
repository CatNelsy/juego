// Lista Doblemente Enlazada usada para modelar el cuerpo de la serpiente.
// Comentarios en español y Big-O de cada operación.
// Big-O:
// - addToHead: O(1)
// - removeTail: O(1)
// - contains: O(n)
// - toArray: O(n)

class Node {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.next = null; // hacia la cola
    this.prev = null; // hacia la cabeza
  }
}

export class DoublyLinkedList {
  constructor() {
    this.head = null; // cabeza (primer segmento)
    this.tail = null; // cola (último segmento)
    this.size = 0;
  }

  // Inserta un nuevo nodo como cabeza. O(1).
  addToHead(x, y) {
    const node = new Node(x, y);
    if (!this.head) {
      this.head = this.tail = node;
    } else {
      node.next = this.head;
      this.head.prev = node;
      this.head = node;
    }
    this.size += 1;
    return node;
  }

  // Elimina el nodo de la cola y lo devuelve. O(1).
  removeTail() {
    if (!this.tail) return null;
    const old = this.tail;
    if (this.head === this.tail) {
      this.head = this.tail = null;
    } else {
      this.tail = old.prev;
      this.tail.next = null;
      old.prev = null;
    }
    this.size -= 1;
    return old;
  }

  // Verifica si la lista contiene la coordenada (x,y). O(n).
  contains(x, y) {
    let cur = this.head;
    while (cur) {
      if (cur.x === x && cur.y === y) return true;
      cur = cur.next;
    }
    return false;
  }

  // Convierte la lista a array [{x,y}, ...] empezando por la cabeza. O(n).
  toArray() {
    const out = [];
    let cur = this.head;
    while (cur) {
      out.push({ x: cur.x, y: cur.y });
      cur = cur.next;
    }
    return out;
  }

  // Limpia la lista.
  clear() {
    this.head = this.tail = null;
    this.size = 0;
  }
}

/*
  Diagrama ASCII de ejemplo (movimiento O(1)):
  Antes:  [HEAD: (5,3)] <-> (4,3) <-> (3,3) :TAIL
  Movimiento derecha:
  addToHead(6,3) -> removeTail() ->
  Después: [HEAD: (6,3)] <-> (5,3) <-> (4,3) :TAIL

  Al crecer (comer fruta):
  addToHead(nuevaPos) y NO remover la cola -> longitud +1
*/
// fin del archivo
