export class Food {
  constructor(cols, rows) {
    this.cols = cols;
    this.rows = rows;
    this.pos = { x: 0, y: 0 };
  }

  // spawn evita posiciones donde alguna función de avoidChecks devuelva true
  spawn(avoidChecks = []) {
    let tries = 0;
    while (true) {
      const x = Math.floor(Math.random() * this.cols);
      const y = Math.floor(Math.random() * this.rows);
      let collide = false;
      for (const fn of avoidChecks) if (fn(x, y)) { collide = true; break; }
      if (!collide) { this.pos = { x, y }; return this.pos; }
      tries += 1;
      if (tries > 1000) {
        for (let yy = 0; yy < this.rows; yy++) {
          for (let xx = 0; xx < this.cols; xx++) {
            let c = false;
            for (const fn of avoidChecks) if (fn(xx, yy)) { c = true; break; }
            if (!c) { this.pos = { x: xx, y: yy }; return this.pos; }
          }
        }
        return this.pos;
      }
    }
  }
}
