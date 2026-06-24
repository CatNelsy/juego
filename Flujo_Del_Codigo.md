# Flujo Del Codigo

Este documento explica, paso a paso, como funciona el proyecto desde que el usuario presiona el boton de `JUGAR` hasta que termina la partida o se reinicia.

## 1. Punto de entrada del proyecto

El flujo comienza en `index.html`, que contiene el nodo principal:

```html
<div id="root"></div>
```

Ese archivo carga `src/main.jsx`, y ahi se monta la aplicacion React.

### `src/main.jsx`

Este archivo hace tres cosas:

1. Importa React.
2. Importa `createRoot` desde `react-dom/client`.
3. Renderiza el componente principal `App` dentro de `#root`.

En otras palabras, `main.jsx` es el arranque visual de toda la aplicacion.

## 2. Entrada a la interfaz principal

El componente principal es `src/App.jsx`. Este componente maneja las pantallas del juego:

- Pantalla de inicio.
- Pantalla de juego.
- Pantalla de Game Over.

Tambien guarda el estado general de la partida:

- `screen`: indica en que pantalla esta el usuario.
- `scores`: almacena los puntajes de ambos jugadores.
- `lastState`: guarda el ultimo estado del motor del juego.
- `gameKey`: fuerza el reinicio del motor cuando se quiere jugar otra vez.

## 3. Que pasa cuando se presiona `JUGAR`

Cuando el usuario presiona el boton `JUGAR` en `StartScreen`, se ejecuta la funcion `handleStart` definida en `App.jsx`.

Esa funcion cambia el estado:

```javascript
setScreen('game')
```

Con eso, React deja de mostrar la pantalla de inicio y empieza a mostrar la vista de juego.

## 4. Render de la pantalla de juego

Cuando `screen === 'game'`, `App.jsx` renderiza:

- `HUD`: muestra los puntajes y el estado de la partida.
- `GameCanvas`: contiene el canvas y conecta la logica del juego con el dibujo en pantalla.

Ademas, `GameCanvas` recibe funciones de callback:

- `onScoreUpdate`: actualiza los puntajes.
- `onGameOver`: notifica cuando termina la partida.

## 5. Inicializacion del motor de juego

Dentro de `GameCanvas.jsx`, se crea una instancia de `GameEngine`.

Ese motor se encarga de toda la logica de la partida:

- crear las serpientes,
- crear la comida,
- avanzar los movimientos,
- detectar colisiones,
- detectar cuando alguien gana o pierde,
- emitir actualizaciones para la interfaz.

Tambien se inicia el loop del juego con:

```javascript
eng.start()
```

Eso hace que el juego empiece a avanzar por ticks o ciclos.

## 6. Como entra el teclado

`GameCanvas.jsx` escucha eventos de teclado con `window.addEventListener('keydown', handler)`.

Los controles son:

- Jugador 1: `W`, `A`, `S`, `D`
- Jugador 2: flechas

Cuando el usuario presiona una tecla valida:

1. Se identifica a que jugador pertenece.
2. Se obtiene la direccion correspondiente.
3. Se llama a `queueInput(player, x, y)` del motor.

Ese metodo no mueve la serpiente de inmediato; solo guarda la siguiente direccion para aplicarla en el siguiente tick.

## 7. Ciclo del juego en `GameEngine`

El motor trabaja con un intervalo definido por `tickMs`.

Cada vez que se ejecuta `tick()` sucede este orden:

1. Se aplican las direcciones pendientes de ambos jugadores.
2. Se mueve cada serpiente una casilla.
3. Se revisan colisiones.
4. Se revisa si alguna cabeza cae sobre la comida.
5. Se actualiza el estado y se lo envia a la UI.

Ese ciclo se repite automaticamente hasta que la partida termina.

## 8. Como se mueve una serpiente

La clase `Snake` usa una `DoublyLinkedList` para representar el cuerpo.

Cada movimiento funciona asi:

1. Se calcula la nueva posicion de la cabeza.
2. Se agrega un nuevo nodo al inicio de la lista.
3. Si la serpiente no esta creciendo, se elimina el ultimo nodo.

Esto permite que el movimiento sea rapido y eficiente, porque agregar al inicio y quitar al final cuesta O(1).

### Crecimiento

Cuando la serpiente come comida, `grow(1)` aumenta el contador de crecimiento.

En el siguiente movimiento, la serpiente agrega una nueva cabeza pero no elimina la cola, por lo que aumenta su longitud.

## 9. Como se genera la comida

La clase `Food` guarda la posicion actual de la fruta.

Cuando se necesita generar una nueva, el metodo `spawn()` busca una casilla aleatoria que no este ocupada por ninguna serpiente.

Eso evita que la comida aparezca dentro del cuerpo de un jugador.

## 10. Colisiones y fin de la partida

Despues de mover las serpientes, `GameEngine` revisa varias colisiones:

- contra las paredes,
- contra el propio cuerpo,
- contra la serpiente enemiga,
- cabeza contra cabeza.

Si una serpiente choca, su estado `alive` cambia a `false`.

Si ambas mueren al mismo tiempo, la partida termina en empate.

Si solo una sigue viva, la otra pierde.

Cuando se detecta Game Over, el motor llama a `onGameOver`, y React cambia la vista a la pantalla final.

## 11. Como se actualiza la interfaz

Cada tick el motor llama a `onUpdate(this.getState())`.

Ese estado incluye:

- segmentos de la serpiente 1,
- segmentos de la serpiente 2,
- puntaje de ambos jugadores,
- color de cada serpiente,
- posicion de la comida,
- si cada serpiente sigue viva.

`GameCanvas` recibe ese estado y vuelve a dibujar el canvas:

- limpia el fondo,
- dibuja la cuadricula,
- dibuja la fruta,
- dibuja las dos serpientes.

Luego `HUD` recibe los puntajes actualizados y los muestra en pantalla.

## 12. Pantalla de Game Over

Cuando termina la partida, `App.jsx` cambia `screen` a `gameover`.

En esa vista se muestra `GameOverScreen`, que tiene dos botones:

- `JUGAR DE NUEVO`
- `VOLVER AL INICIO`

### `JUGAR DE NUEVO`

Este boton ya no regresa a la pantalla inicial.

Ahora hace esto:

1. Cambia `screen` a `game`.
2. Incrementa `gameKey`.
3. Eso fuerza a React a volver a montar `GameCanvas`.
4. Al montarse otra vez, el motor se reinicia con una partida nueva.

Por eso el boton realmente vuelve a jugar, no solo a la pantalla de inicio.

### `VOLVER AL INICIO`

Este boton solo cambia `screen` a `start`, por lo que regresa al menu principal.

## 13. Resumen corto del flujo completo

1. El navegador carga `index.html`.
2. `main.jsx` monta `App`.
3. `App` muestra `StartScreen`.
4. El usuario presiona `JUGAR`.
5. `App` cambia a la pantalla de juego.
6. `GameCanvas` crea `GameEngine`.
7. El jugador mueve las serpientes con el teclado.
8. `GameEngine` ejecuta ticks, mueve, detecta colisiones y comida.
9. El canvas se redibuja con cada actualizacion.
10. Si alguien pierde, aparece `GameOverScreen`.
11. `JUGAR DE NUEVO` reinicia la partida sin regresar al menu.

## 14. Idea general de arquitectura

El proyecto esta dividido en capas:

- `App.jsx` controla pantallas.
- `GameCanvas.jsx` controla entrada y dibujo.
- `GameEngine.js` controla reglas y estado del juego.
- `Snake.js`, `Food.js` y `DoublyLinkedList.js` representan la logica y estructura de datos.

Esta separacion hace que el codigo sea mas facil de entender, mantener y explicar en una presentacion academica.
