# 🐍 Snake.io — Multijugador Local | Especificación del Proyecto

## Contexto Académico

**Materia:** Estructura de Datos I  
**Propósito:** Demostrar el uso de **Listas Doblemente Enlazadas** aplicadas a un videojuego real.  
**Entregable:** Videojuego funcional en el navegador (React + Canvas).

---

## 1. Resumen del Proyecto

Implementar una versión multijugador local del clásico Snake donde **dos jugadores compiten en la misma pantalla** en tiempo real. El proyecto debe demostrar explícitamente el uso de listas doblemente enlazadas para modelar el cuerpo y el movimiento de cada serpiente.

---

## 2. Tecnología Requerida

- **Framework:** React (con hooks)
- **Renderizado:** Elemento `<canvas>` de HTML5
- **Lenguaje:** JavaScript / TypeScript
- **Sin librerías externas de juego** (Phaser, PixiJS, etc. están prohibidas)
- **Sin librerías de estructuras de datos** — la lista enlazada debe implementarse manualmente

---

## 3. Estructura de Datos Obligatoria — Lista Doblemente Enlazada

### 3.1 Nodo de la Lista

```js
class Node {
  constructor(x, y) {
    this.x = x;       // Coordenada columna en la grilla
    this.y = y;       // Coordenada fila en la grilla
    this.next = null; // Puntero al siguiente nodo (hacia la cola)
    this.prev = null; // Puntero al nodo anterior (hacia la cabeza)
  }
}
```

### 3.2 Lista Doblemente Enlazada — Cuerpo de la Serpiente

```js
class DoublyLinkedList {
  constructor() {
    this.head = null; // Cabeza de la serpiente
    this.tail = null; // Cola de la serpiente
    this.size = 0;
  }

  addToHead(x, y) { /* Inserta nodo nuevo como cabeza — O(1) */ }
  removeTail()     { /* Elimina el último nodo (cola) — O(1) */ }
  contains(x, y)   { /* Verifica si una coordenada está en el cuerpo — O(n) */ }
  toArray()        { /* Convierte la lista a array para renderizar */ }
}
```

**Importante:** La implementación de `DoublyLinkedList` debe estar en su propio archivo (`/src/structures/DoublyLinkedList.js`) con comentarios que expliquen cada operación y su complejidad Big-O.

---

## 4. Algoritmos Clave a Implementar

### 4.1 Algoritmo de Movimiento — O(1) por fotograma

En cada frame del juego, la serpiente NO mueve todo su cuerpo. En cambio:

1. **Insertar** un nuevo nodo en la `head` con las coordenadas de la nueva posición `(head.x + dx, head.y + dy)`
2. **Eliminar** el nodo de la `tail`

Resultado: la serpiente "avanza" con solo **2 operaciones O(1)**.

```
Antes:  [HEAD: (5,3)] <-> [(4,3)] <-> [(3,3)] :TAIL
Mueve derecha →
Después:[HEAD: (6,3)] <-> [(5,3)] <-> [(4,3)] :TAIL
```

### 4.2 Algoritmo de Crecimiento — Al comer fruta

1. **Insertar** un nuevo nodo en la `head` con la nueva posición
2. **NO eliminar** el nodo de la `tail`

La serpiente crece sin mover ningún nodo existente — **1 operación O(1)**.

```
Antes:  [HEAD: (5,3)] <-> [(4,3)] <-> [(3,3)] :TAIL  (largo=3)
Come fruta en (6,3):
Después:[HEAD: (6,3)] <-> [(5,3)] <-> [(4,3)] <-> [(3,3)] :TAIL  (largo=4)
```

### 4.3 Detección de Colisiones

- **Con pared:** `head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS`
- **Con cuerpo propio:** `snake.body.contains(newHead.x, newHead.y)`
- **Con cuerpo enemigo:** `otherSnake.body.contains(newHead.x, newHead.y)`

---

## 5. Dinámica del Juego

### 5.1 Tablero
- Grilla de **30 × 20 celdas**
- Cada celda: 24×24 píxeles → Canvas de **720 × 480 px**
- Velocidad: **10 fotogramas por segundo** (`setInterval` de 100ms)

### 5.2 Serpiente 1 — Jugador 1
| Acción | Tecla |
|--------|-------|
| Arriba | `W` |
| Abajo  | `S` |
| Izquierda | `A` |
| Derecha | `D` |

- Color: **Verde (#00FF88)**
- Posición inicial: columna 5, fila 10, apuntando a la derecha
- Longitud inicial: 3 segmentos

### 5.3 Serpiente 2 — Jugador 2
| Acción | Tecla |
|--------|-------|
| Arriba | `↑` (ArrowUp) |
| Abajo  | `↓` (ArrowDown) |
| Izquierda | `←` (ArrowLeft) |
| Derecha | `→` (ArrowRight) |

- Color: **Naranja (#FF6B35)**
- Posición inicial: columna 24, fila 10, apuntando a la izquierda
- Longitud inicial: 3 segmentos

### 5.4 Fruta
- Aparece en posición aleatoria que **no coincida** con ninguna serpiente
- Al ser comida: la serpiente que la comió crece, aparece una nueva fruta
- Puede haber **1 fruta activa** en pantalla en todo momento

### 5.5 Condición de Muerte
Una serpiente muere si su **nueva cabeza** colisiona con:
- Una pared (bordes del canvas)
- Su propio cuerpo
- El cuerpo de la serpiente rival (incluida la cabeza)

### 5.6 Colisión Simultánea (Head-to-Head)
Si ambas cabezas colisionan en el mismo frame → **ambas mueren** → empate.

---

## 6. Sistema de Puntuación

- Cada fruta comida: **+10 puntos** para esa serpiente
- Los puntajes se muestran en pantalla durante la partida
- Al terminar la partida, se muestra la pantalla de resultados

---

## 7. Pantallas del Juego

### 7.1 Pantalla de Inicio
- Título "SNAKE.IO" con diseño llamativo
- Instrucciones de controles para ambos jugadores
- Botón "INICIAR PARTIDA"

### 7.2 Pantalla de Juego (in-game HUD)
- Canvas central con el juego
- Puntuación Jugador 1 (izquierda, en verde)
- Puntuación Jugador 2 (derecha, en naranja)
- Estado: "EN JUEGO"

### 7.3 Pantalla de Fin de Partida
- Mostrar ganador (o "EMPATE")
- Puntajes finales de ambos jugadores
- Botón "JUGAR DE NUEVO"
- Botón "VOLVER AL INICIO"

---

## 8. Estructura de Archivos del Proyecto

```
snake-io/
├── public/
│   └── index.html
├── src/
│   ├── structures/
│   │   └── DoublyLinkedList.js    ← La estructura de datos (comentada con Big-O)
│   ├── game/
│   │   ├── Snake.js               ← Clase Snake (usa DoublyLinkedList internamente)
│   │   ├── Food.js                ← Clase Food (posición aleatoria)
│   │   └── GameEngine.js          ← Loop del juego, detección de colisiones
│   ├── components/
│   │   ├── GameCanvas.jsx         ← Canvas + lógica de renderizado
│   │   ├── StartScreen.jsx        ← Pantalla de inicio
│   │   ├── GameOverScreen.jsx     ← Pantalla de resultados
│   │   └── HUD.jsx                ← Puntuaciones en pantalla
│   ├── App.jsx                    ← Manejo de pantallas (inicio/juego/fin)
│   └── index.js
├── package.json
└── README.md
```

---

## 9. Requisitos de Calidad del Código

1. **Comentarios obligatorios** en `DoublyLinkedList.js`:
   - Explicar qué hace cada método
   - Indicar la complejidad Big-O de cada operación
   - Incluir un diagrama ASCII de cómo cambia la lista al mover/crecer

2. **Sin arrays para el cuerpo:** El cuerpo de la serpiente debe estar exclusivamente en la `DoublyLinkedList`. No usar `Array.push()` / `Array.splice()` para el movimiento.

3. **Separación de responsabilidades:**
   - `DoublyLinkedList` no conoce el juego
   - `Snake` usa la lista pero no dibuja
   - `GameCanvas` dibuja pero no ejecuta la lógica

---

## 10. Estética Visual (Importante para el diseño)

- **Tema:** Arcade retro / neón sobre fondo oscuro
- **Fondo del canvas:** Negro o gris muy oscuro (`#0A0A0F`)
- **Grilla:** Líneas muy sutiles (apenas visibles, `#1A1A2E`)
- **Serpiente 1:** Cuerpo verde neón (`#00FF88`), cabeza más brillante
- **Serpiente 2:** Cuerpo naranja neón (`#FF6B35`), cabeza más brillante
- **Fruta:** Roja brillante con efecto de pulso/parpadeo (`#FF2D55`)
- **UI:** Fuente monoespaciada (estilo terminal), colores que combinen con cada serpiente
- **Efectos opcionales:** Pequeña animación cuando una serpiente muere (flash), partículas al comer fruta

---

## 11. Comportamiento ante Entradas Inválidas

- Si el jugador presiona la tecla opuesta a su dirección actual (ej: va a la derecha y presiona izquierda), **ignorar** ese input (evita muerte inmediata por error).
- Los inputs de teclado deben registrarse en un buffer y aplicarse **una vez por frame**, no múltiples veces.

---

## 12. README del proyecto a generar

El `README.md` del proyecto debe incluir:
- Descripción del proyecto
- Capturas de pantalla (o descripción del juego)
- Cómo ejecutar (`npm install && npm start`)
- Sección **"Estructuras de Datos"** explicando:
  - Por qué se usó una Lista Doblemente Enlazada
  - Comparación con array (por qué la lista es mejor aquí)
  - Diagrama del movimiento O(1)
- Controles de ambos jugadores
- Integrantes del equipo (dejar espacio para llenar)

---

## Notas Finales para Claude Code

- Crear el proyecto con `create-react-app` o `vite + react`
- El juego debe correr con `npm start` sin configuración adicional
- Priorizar que **el código sea legible y educativo**, ya que es un proyecto académico
- Los comentarios en el código deben estar en **español**
- Asegurarse de que el juego funcione correctamente antes de entregar
