# Spec — Tienda de zapatillas (Nike · Adidas · Puma)

Fuente: `video/Brand-Motions-fdown.net1.mp4` (24 s, 360x640). Fotogramas en `docs/frames/` (1 por segundo), hoja de contacto en `docs/contact.jpg` y detalle ampliado en `docs/detail.jpg`.
El reel muestra la web "Strata Sneaker Store" con 6 "drops" (VOLT, EMBER, GLACIER, SAKURA, DUSK, ONYX). El cliente la quiere **igual, con los mismos efectos**, para su tienda de Nike, Adidas y Puma.

## Marca (placeholder hasta que el cliente confirme)
- Nombre provisional: **PASO** (wordmark en negrita y mayúsculas arriba a la izquierda, con un pequeño ícono).
- Moneda: S/ (soles). Idioma: español.

## Estructura de pantalla (desktop, 100vh, una sola "escena")
```
┌──────────────────────────────────────────────────────────────────────┐
│ ◆ PASO          Drops   Hombre   Mujer   Marcas          (🛒 2) pill │  navbar fina
│                                                                      │
│  NIKE                ░░░ PALABRA GIGANTE (EMBER) ░░░     ┌──────────┐ │
│  AIR JORDAN 1        ░░  zapatilla grande en el centro ░ │ ELIGE TU │ │
│  HIGH                    ligeramente inclinada, sombra   │ PAR      │ │
│  subtítulo corto         suave en el piso                │ tallas   │ │
│  3 mini stats                                            │ cordones │ │
│  S/ 799.00             objetos flotantes del tema        │ [AÑADIR] │ │
│                                                          └──────────┘ │
│              ( ● ● ● ● ● ● )  miniaturas de los 6 drops               │
└──────────────────────────────────────────────────────────────────────┘
```
- **Izquierda**: marca pequeña en mayúsculas, nombre del modelo en 2 líneas (display itálica black, tipo "EMBER HIGH"), subtítulo de una línea, 3 mini stats (Peso / Drop / Estilo) y precio grande.
- **Centro**: zapatilla recortada (PNG transparente) de perfil, rotada unos -8°, con sombra elíptica difusa. Detrás, una **palabra gigante** del drop en itálica black, muy ancha, semitransparente con degradado (se funde con el fondo).
- **Derecha**: tarjeta "ELIGE TU PAR" (glass/blur) con grilla de tallas (EU 38–45, la seleccionada con el color de acento), selector de cordón (3 chips de color), cantidad y botón **AÑADIR AL CARRITO** con el color de acento.
- **Abajo, al centro**: 6 miniaturas circulares de los drops (la activa más grande y con anillo).
- **Navbar**: logo a la izquierda, links al centro y carrito en una píldora con el color de acento a la derecha.

## Drops (tema por zapatilla) — propuesta con modelos reales
| id | palabra | marca / modelo (sugerido) | fondo | acento | texto | flotantes |
|---|---|---|---|---|---|---|
| volt | VOLT | Nike Air Max Plus (lima) | negro #0B0B0B → verde oscuro | #C6FF00 | claro | hojas/rayos verdes |
| ember | EMBER | Nike Air Jordan 1 High (rojo/negro) | #7A1F0A → #3A0D05 | #FFB000 | claro | pelotas de básquet, llamas |
| glacier | GLACIER | Adidas Forum Low (blanco/azul) | #EAF2FA → #CFE0F0 | #2563EB | oscuro | plumas, cristales de hielo |
| sakura | SAKURA | Adidas Gazelle (rosa) | #F9D7E3 → #F3B6CB | #E11D74 | oscuro | pétalos y flores de cerezo |
| dusk | DUSK | Puma RS-X (morado) | #3B1E8F → #1E0F52 | #A78BFA | claro | piedras, anillos |
| onyx | ONYX | Puma Suede (negro/dorado) | #111 → #2A2110 | #D4A017 | claro | piedras oscuras, destellos dorados |

## Efectos (lo más importante: "100% igual")
1. **Scroll cambia de zapatilla** ("Scroll to switch your sneaker"): cada paso de rueda, flecha o swipe avanza un drop. Bloqueado durante la transición (~900 ms).
2. **Transición de zapatilla**: la actual sale hacia la izquierda con blur de movimiento y fade, rotando -15°. La nueva entra desde la derecha, gira de 20° a -8° y escala de 0,85 a 1, con un spring suave. Hay un breve solapamiento de ambas (como en el fotograma de DUSK).
3. **Fondo**: el degradado radial cambia de color en 700 ms.
4. **Palabra gigante**: sale hacia arriba y entra desde abajo con blur, desfasada unos 100 ms respecto a la zapatilla.
5. **Texto izquierdo**: el nombre, el precio y los stats entran escalonados (stagger de 60 ms, fade + y).
6. **Flotantes**: 5–7 objetos por tema, con bobbing infinito y parallax con el mouse. En cada cambio de drop vuelan fuera y entran los del nuevo tema.
7. **Zapatilla**: hover con leve tilt 3D siguiendo el mouse; idle con flotación suave (y ±8 px).
8. **Tarjeta derecha**: al elegir talla o cordón, micro-animación (scale + color). El acento de toda la UI cambia con el drop.
9. **Carga inicial**: la navbar baja, la zapatilla aparece desde el piso y luego la palabra.
10. **Canvas**: los flotantes y las partículas (pétalos, destellos, cristales) se dibujan en un `<canvas>` a pantalla completa para tener rendimiento con muchas partículas; la UI va en DOM.

## Responsive
- **≥1280**: 3 columnas como el diagrama.
- **768–1279**: texto arriba a la izquierda, zapatilla al centro y tarjeta "Elige tu par" en un drawer inferior (botón "Elegir talla").
- **<768**: palabra gigante en ~30vw detrás, zapatilla al 95 % del ancho, nombre y precio debajo, miniaturas abajo, swipe horizontal para cambiar de drop y botón fijo "Elegir talla" que abre un bottom sheet.

## Secciones debajo del hero (no aparecen en el video; propuesta mínima)
Marcas (Nike, Adidas, Puma) → Más vendidos (grid) → Envíos y cambios → Footer con WhatsApp.

## Assets necesarios
- 6 fotos de producto **de perfil, sobre fondo liso** (idealmente del cliente o del proveedor) → se recortan sin fondo con `tools/cutout.py`.
- Logos de las marcas: el cliente es revendedor; usar los logos oficiales solo como referencia de marca, en SVG monocromo.
- Flotantes: SVG o partículas dibujadas en canvas (sin fotos).

## Supuestos
- El nombre "PASO", los modelos y los precios son propuestas hasta que el cliente los confirme.
- El video no muestra móvil, carrito ni checkout: el comportamiento responsive y lo que va debajo del hero es propuesta.
