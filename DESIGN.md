---
name: Santi Subidia Portfolio Design System
description: Ilustrado — personaje de línea con relleno desfasado, slab de titulares, botones "impresos" y animaciones con propósito
colors:
  paper: "#fbf8f1"
  paper-raised: "#f3ede0"
  ink: "#1d2b4f"
  ink-muted: "#505a73"
  sun: "#ffc94d"
  coral: "#ef6349"
  hair: "#6b4a3a"
  rule: "#ddd4c2"
colors-dark:
  paper: "#141b2e"
  paper-raised: "#1d263e"
  ink: "#f4eee2"
  ink-muted: "#b2baca"
  sun: "#f0ba40"
  coral: "#ff7c64"
typography:
  display: "Zilla Slab 700"
  body: "Schibsted Grotesk 400–700"
  meta: "JetBrains Mono 400, mayúsculas, tracking 0.08em"
inspiration: "robbowen.digital (lenguaje visual: ilustración de línea + slab + movimiento). No se copian sus elementos."
---

# Design System: Santi Subidia Portfolio

## Idea

Un portfolio con personalidad: un personaje ilustrado de Santiago que mira al cursor y habla, íconos de línea para cada proyecto que se dibujan al aparecer, y una paleta cálida. Todo el juego visual está al servicio de mostrar proyectos reales.

## Lenguaje de ilustración

- **Trazo** de tinta (`--ink`), 3.5px, puntas redondeadas.
- **Relleno desfasado**: el color va corrido unos píxeles abajo a la derecha del trazo, como una impresión mal registrada. Amarillo (`--sun`) como color principal, coral para acentos, marrón solo para el pelo.
- Todas las ilustraciones son SVG en `src/render/illustrations.ts` y toman los colores de variables CSS, así cambian con el tema.
- Para agregar un proyecto nuevo, sumar su ícono en `PROJECT_ICONS` con la clave del `id` del proyecto (si no, usa uno genérico).

## Componentes

- **Botones "impresos"** (`.btn-sun`, `.btn-paper`, `.btn-sm`): borde de tinta de 2px y sombra sólida desplazada que se hunde al presionar.
- **Tarjetas** (`.card`): mismo borde y sombra de 6px.
- **Resaltador** (`.hl`): franja amarilla detrás de una palabra clave de cada título; se pinta al aparecer.
- **Fondo de puntos** (`.dots`) detrás de ilustraciones.

## Movimiento

- Aparición suave con `data-reveal` (opcionalmente `--delay`).
- Íconos: el trazo se dibuja y el relleno cae en su lugar.
- Personaje: sin marco ni globo, parado sobre la franja de datos como parte de la página. Sigue el cursor con la mirada y la cabeza, parpadea, respira y levanta las cejas si te acercás. Sin mouse, mira a lugares al azar. No es un botón: no hay clic ni diálogo.
- Todo se desactiva con `prefers-reduced-motion`. Sin JS el contenido se ve completo.

## Hacer / No hacer

- **Hacer:** datos reales y verificables; contraste ≥ 4.5:1 en texto; una sola acción amarilla por grupo.
- **No hacer:** métricas inventadas, brillos o vidrio esmerilado, animaciones que tapen el contenido, copiar elementos de la referencia (marco de pantalla, punto de color tras los títulos, botones rayados).
