/** Una capa de zapatilla o palabra. Durante el cambio conviven la que sale y la que entra. */
export interface Layer {
  key: number
  /** Índice del drop */
  i: number
  /** Cómo entra al montarse */
  enter: 'intro' | 'enter' | 'none'
  leaving: boolean
  dir: number
}
