/* Parámetros de URL útiles para revisar y hacer capturas:
   ?drop=ember   arranca en ese drop
   ?nointro      sin animación de entrada
   ?reduce       fuerza movimiento reducido
   ?sheet        abre el bottom sheet de tallas (tablet / móvil) */
export const params = new URLSearchParams(typeof location !== 'undefined' ? location.search : '')
export const SHEET_MQ = '(max-width: 1279px)'
export const MOBILE_MQ = '(max-width: 767px)'

/** Animación de entrada inicial (no con movimiento reducido ni ?nointro) */
export const PLAY_INTRO =
  typeof window !== 'undefined' &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches &&
  !params.has('reduce') &&
  !params.has('nointro')
