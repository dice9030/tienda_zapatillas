# Assets de zapatillas (drops)

Ruta de los recortes: `sneakers/assets-src/cut/`. Todos son PNG con fondo transparente, ancho 1400 px.

| id | archivo | URL origen | autor | licencia | notas |
|---|---|---|---|---|---|
| onyx | shoe-onyx.png | https://commons.wikimedia.org/wiki/File:Puma_Suede.jpg | LeDroider (Wikimedia Commons) | CC0 1.0 (dominio público) | Puma Suede negra con detalle dorado. Recorte limpio, zapatilla completa con cordones. Espejada horizontal para que la punta quede a la derecha; el logo PUMA queda invertido por el espejo. Pesa 1.1 MB (PNG). |
| sakura | shoe-sakura.png | https://commons.wikimedia.org/wiki/File:Puma_suede_red.jpg | DavidIvar (Wikimedia Commons) | CC BY-SA 4.0 | Puma Suede rosa-rojiza (no pastel). Punta ya a la derecha. Recorte con limpieza manual de una piedra pegada bajo la suela. Requiere atribución y licencia compartida si se usa tal cual. Pesa 1.1 MB (PNG). |

## Pendientes (sin foto libre válida todavía)

| id | motivo |
|---|---|
| volt | Falta zapatilla verde lima de perfil. Commons y Openverse no dieron resultados útiles; la foto "Green Sneaker (4576365833)" de Commons (CC BY 2.0) está por confirmar, la descarga dio error 429. |
| ember | Falta caña alta roja/negra (tipo Air Jordan 1 High). No aparece ninguna en las fuentes consultadas. |
| glacier | Falta zapatilla blanca con azul claro. Candidata: "Adidas Forum High & Low" (Commons, CC0), descarga pendiente por error 429. |
| dusk | Falta zapatilla morada de running/trail. Los resultados de "purple sneaker" son fotos de DJ, no sirven. |

## Fuentes descartadas
- Unsplash: la API `napi/search` devuelve una página de verificación anti-bots (Anubis); no se usó.
- Pexels: la búsqueda devuelve 403.
- Descartadas por no ser perfil único: Adidas Gazelle amarilla (dos zapatillas), Nike Air Max 97 plateada (dos zapatillas), Nike Air Max 97 negra (en caja, en mano), Nike Air Max 90 (dos zapatillas; el archivo quedó truncado al descargar), Pink Gazelle (con pies).

## Fotos del cliente (reemplazan a las anteriores)
Originales en `assets-src/client/`. Proceso: `tools/cutout.py` (rembg isnet, `CUTOUT_MAX=1600`) → `assets-src/cut-client/` → `tools/shoe_finish.py` (sombra del piso, defringe de bordes, ampliación Lanczos + suavizado de máscara, lienzo común 1600x900 con suela en y=820) → `assets-src/final/` → `assets/img/`.
No se espeja ninguna foto (los logos se mantienen correctos); cada drop tiene `tilt` según hacia dónde mira la punta.

| drop | archivo web | modelo (a confirmar con el cliente) | original | notas |
|---|---|---|---|---|
| volt | shoe-volt.webp | Nike Pegasus 41 | 13.webp (748x997) | — |
| ember | shoe-ember.webp | Nike Ja 4 | ja-4.avif (1184) | — |
| glacier | shoe-glacier.webp | Nike Dunk Low Denim | 14.jpg (1080) | punta a la derecha (tilt -8) |
| sakura | shoe-sakura.webp | Nike Air Max 1000 | airmax-1000.avif (1184) | sombra del piso borrada `#408` |
| dusk | shoe-dusk.webp | Nike ZoomX Invincible 3 | 9.webp (2000) | — |
| onyx | shoe-onyx.webp | Nike Air Max Excee | 8.webp (360) | ampliada x4,5: detalle limitado |
| catálogo | catalogo/jordan-3-low, running-negro-morado, airmax-azul-verde, training-rojo | — | 10/11/12/15 (360–500 px) | para "Más vendidos"; ampliadas |
