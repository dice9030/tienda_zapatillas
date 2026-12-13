/* =========================================================================
   DROPS del hero (copiados de la maqueta aprobada).
   Placeholder hasta que el cliente confirme modelos y precios.
   - tilt: rotación en grados según hacia dónde mira la punta (8 = punta a la
     izquierda, -8 = punta a la derecha). Las fotos no se espejan.
   - theme: colores que se interpolan en 700 ms al cambiar de drop.
   ========================================================================= */

export type DropId = 'volt' | 'ember' | 'glacier' | 'sakura' | 'dusk' | 'onyx'

export interface DropTheme {
  bg1: string
  bg2: string
  bg3: string
  accent: string
  accentInk: string
  ink: string
  inkDim: string
  word: string
  glass: string
  line: string
  chip: string
  light: boolean
}

/** [nombre, color] */
export type Lace = [string, string]

export interface Drop {
  id: DropId
  word: string
  brand: string
  name: [string, string]
  tilt: number
  sub: string
  price: number
  was: number | null
  stats: [string, string][]
  theme: DropTheme
  laces: Lace[]
  /** Imagen grande (1600x900, fondo transparente) */
  img: string
}

export const DROPS: Drop[] = [
  {
    id: 'volt', word: 'VOLT', brand: 'NIKE', name: ['PEGASUS', '41'], tilt: 8,
    sub: 'ReactX y Air Zoom para tus kilómetros de cada día.', price: 649, was: 719,
    stats: [['280 g', 'Peso'], ['10 mm', 'Drop'], ['Running', 'Estilo']],
    theme: { bg1: '#3f6118', bg2: '#1a2c0b', bg3: '#0b0b0b', accent: '#c6ff00', accentInk: '#0b0b0b',
      ink: '#f4f7ec', inkDim: 'rgba(244,247,236,.62)', word: '#86b52a', glass: 'rgba(255,255,255,.06)', line: 'rgba(255,255,255,.13)', chip: 'rgba(255,255,255,.05)', light: false },
    laces: [['Lima', '#c6ff00'], ['Negro', '#151515'], ['Blanco', '#f4f4f4']],
    img: `${import.meta.env.BASE_URL}img/shoe-volt.webp`,
  },
  {
    id: 'ember', word: 'EMBER', brand: 'NIKE', name: ['JA', '4'], tilt: 8,
    sub: 'La firma de Ja Morant, hecha para explotar en la cancha.', price: 599, was: null,
    stats: [['390 g', 'Peso'], ['8 mm', 'Drop'], ['Básquet', 'Estilo']],
    theme: { bg1: '#a9400f', bg2: '#7a1f0a', bg3: '#3a0d05', accent: '#ffb000', accentInk: '#1d0a00',
      ink: '#fff6ec', inkDim: 'rgba(255,240,225,.66)', word: '#e0702a', glass: 'rgba(255,255,255,.07)', line: 'rgba(255,255,255,.14)', chip: 'rgba(0,0,0,.14)', light: false },
    laces: [['Rojo', '#d4231c'], ['Ámbar', '#ffb000'], ['Negro', '#151515']],
    img: `${import.meta.env.BASE_URL}img/shoe-ember.webp`,
  },
  {
    id: 'glacier', word: 'GLACIER', brand: 'NIKE', name: ['DUNK LOW', 'DENIM'], tilt: -8,
    sub: 'Denim lavado y gamuza crema, el clásico del skate.', price: 549, was: null,
    stats: [['400 g', 'Peso'], ['10 mm', 'Drop'], ['Urbano', 'Estilo']],
    theme: { bg1: '#f6f9fd', bg2: '#e3edf7', bg3: '#c9dcee', accent: '#2563eb', accentInk: '#ffffff',
      ink: '#0f1b2e', inkDim: 'rgba(15,27,46,.6)', word: '#a9c1db', glass: 'rgba(255,255,255,.55)', line: 'rgba(15,27,46,.10)', chip: 'rgba(255,255,255,.7)', light: true },
    laces: [['Blanco', '#ffffff'], ['Hielo', '#9cc4ee'], ['Azul', '#2563eb']],
    img: `${import.meta.env.BASE_URL}img/shoe-glacier.webp`,
  },
  {
    id: 'sakura', word: 'SAKURA', brand: 'NIKE', name: ['AIR MAX', '1000'], tilt: 8,
    sub: 'Silueta esculpida en blanco con la cámara Air rosa a la vista.', price: 899, was: 989,
    stats: [['360 g', 'Peso'], ['10 mm', 'Drop'], ['Lifestyle', 'Estilo']],
    theme: { bg1: '#fde8ef', bg2: '#f9d7e3', bg3: '#f1b2c8', accent: '#e11d74', accentInk: '#ffffff',
      ink: '#3a0b22', inkDim: 'rgba(58,11,34,.62)', word: '#f08db1', glass: 'rgba(255,255,255,.5)', line: 'rgba(58,11,34,.10)', chip: 'rgba(255,255,255,.66)', light: true },
    laces: [['Rosa', '#f49ab9'], ['Crema', '#fbf1e6'], ['Fucsia', '#e11d74']],
    img: `${import.meta.env.BASE_URL}img/shoe-sakura.webp`,
  },
  {
    id: 'dusk', word: 'DUSK', brand: 'NIKE', name: ['ZOOMX', 'INVINCIBLE 3'], tilt: 8,
    sub: 'Espuma ZoomX al máximo para que cada zancada rebote.', price: 799, was: null,
    stats: [['300 g', 'Peso'], ['9 mm', 'Drop'], ['Running', 'Estilo']],
    theme: { bg1: '#5a32c2', bg2: '#3b1e8f', bg3: '#1e0f52', accent: '#a78bfa', accentInk: '#160a3a',
      ink: '#f3efff', inkDim: 'rgba(236,230,255,.64)', word: '#7a5be0', glass: 'rgba(255,255,255,.07)', line: 'rgba(255,255,255,.14)', chip: 'rgba(0,0,0,.12)', light: false },
    laces: [['Lila', '#a78bfa'], ['Gris', '#9ca3af'], ['Negro', '#151515']],
    img: `${import.meta.env.BASE_URL}img/shoe-dusk.webp`,
  },
  {
    id: 'onyx', word: 'ONYX', brand: 'NIKE', name: ['AIR MAX', 'EXCEE'], tilt: 8,
    sub: 'Total black inspirada en la legendaria Air Max 90.', price: 449, was: 499,
    stats: [['380 g', 'Peso'], ['10 mm', 'Drop'], ['Lifestyle', 'Estilo']],
    theme: { bg1: '#3a2c10', bg2: '#1c170d', bg3: '#0d0d0d', accent: '#d4a017', accentInk: '#141005',
      ink: '#f7f1e3', inkDim: 'rgba(247,241,227,.6)', word: '#957424', glass: 'rgba(255,255,255,.05)', line: 'rgba(255,255,255,.12)', chip: 'rgba(255,255,255,.04)', light: false },
    laces: [['Negro', '#151515'], ['Oro', '#d4a017'], ['Hueso', '#efe6d2']],
    img: `${import.meta.env.BASE_URL}img/shoe-onyx.webp`,
  },
]

export const SIZES = [38, 39, 40, 41, 42, 43, 44, 45]

/** Tallas agotadas por drop / producto */
export const SOLD_OUT: Record<string, number[]> = {
  volt: [45], ember: [38], glacier: [44], sakura: [45], dusk: [39], onyx: [45],
}

/** Versión pequeña (200 px) y mediana (800 px) de cada imagen */
export const imgSm = (src: string) => src.replace('/img/', '/img/sm/').replace('/catalogo/', '/')
export const imgMd = (src: string) => src.replace('/img/', '/img/md/').replace('/catalogo/', '/')
