# N-Spade Memory Game 

Un juego de memoria y búsqueda de parejas desarrollado con **React** y **JavaScript**, diseñado con un tablero de **6×3** (18 cartas en total / 9 parejas) para practicar lógica de programación, manejo de estado, funciones puras y diseño de componentes en React.

## Características

- **Tablero 6×3:** 18 cartas con 9 parejas únicas para encontrar.
- **Animación de giro:** Tarjetas interactivas con efecto *flip* 3D entre el reverso (♠) y el frente.
- **Estadísticas en tiempo real:** Contador de intentos, parejas encontradas (`0 / 9`) y cronómetro de partida.
- **Validación de jugadas:** Bloqueo temporal del tablero al voltear dos cartas que no coinciden para evitar clics adicionales.
- **Accesibilidad:** Etiquetas dinámicas (`aria-label`, `aria-pressed`) para una mejor navegación y lectura del estado de cada carta.
- **Modal de victoria y reinicio:** Resumen final al completar las 9 parejas y botón para volver a jugar con un mazo barajado aleatoriamente.

## Tecnologías utilizadas

- **React**
- **JavaScript (ES6+)**
- **Vite**
- **HTML5 & CSS3**

## Cómo ejecutar el proyecto localmente

1. Clona el repositorio o descarga el código:
   ```bash
   git clone <URL-DEL-REPOSITORIO>

Autores
Proyecto elaborado por:

Geronimo Hernandez

Yulian Munera

Cristian Loaiza


# N-Spade Memory

Juego de memoria para encontrar nueve parejas de símbolos en un tablero de 18 cartas.

## Requisitos

- Node.js
- npm

## Desarrollo

```bash
npm install
npm run dev
```

## Validación

```bash
npm run build
npm run lint
```

Voltea dos cartas por turno, memoriza los símbolos y encuentra todas las parejas. El tablero registra los intentos y el tiempo de la partida; puedes reiniciarla en cualquier momento.
