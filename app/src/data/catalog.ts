import { DROPS, type Lace } from './drops'

/* =========================================================================
   CATÁLOGO "Más vendidos": los 6 drops + 4 modelos extra.
   Nombres, precios y categorías de los extras son placeholder.
   ========================================================================= */

export type Gender = 'hombre' | 'mujer' | 'unisex'

export interface Product {
  id: string
  brand: string
  name: string
  price: number
  was: number | null
  img: string
  tilt: number
  /** Colores para el fondo de la tarjeta */
  tone: [string, string]
  laces: Lace[]
  gender: Gender
  tag?: string
  /** Si es un drop del hero, su id (permite "Ver drop") */
  dropId?: string
}

const GENDER_BY_DROP: Record<string, Gender> = {
  volt: 'hombre', ember: 'hombre', glacier: 'unisex', sakura: 'mujer', dusk: 'mujer', onyx: 'unisex',
}

const fromDrops: Product[] = DROPS.map((d) => ({
  id: d.id,
  brand: d.brand,
  name: d.name.join(' '),
  price: d.price,
  was: d.was,
  img: d.img,
  tilt: d.tilt,
  tone: [d.theme.bg1, d.theme.bg3] as [string, string],
  laces: d.laces,
  gender: GENDER_BY_DROP[d.id],
  tag: 'Drop ' + d.word,
  dropId: d.id,
}))

const extras: Product[] = [
  {
    id: 'jordan-3-low', brand: 'JORDAN', name: 'AIR JORDAN 3 LOW', price: 749, was: null,
    img: `${import.meta.env.BASE_URL}img/catalogo/jordan-3-low.webp`, tilt: 8, tone: ['#4a4552', '#151418'],
    laces: [['Crema', '#efe6d2'], ['Gris', '#8a8a8a'], ['Morado', '#4b2a6b']], gender: 'hombre', tag: 'Nuevo',
  },
  {
    id: 'running-negro-morado', brand: 'NIKE', name: 'RUNNING NEGRO MORADO', price: 529, was: 589,
    img: `${import.meta.env.BASE_URL}img/catalogo/running-negro-morado.webp`, tilt: 8, tone: ['#3b2fa0', '#120d33'],
    laces: [['Negro', '#151515'], ['Lila', '#a78bfa'], ['Blanco', '#f4f4f4']], gender: 'mujer',
  },
  {
    id: 'airmax-azul-verde', brand: 'NIKE', name: 'AIR MAX AZUL VERDE', price: 689, was: null,
    img: `${import.meta.env.BASE_URL}img/catalogo/airmax-azul-verde.webp`, tilt: -8, tone: ['#1f4fc4', '#0a1640'],
    laces: [['Negro', '#151515'], ['Verde', '#6ee7a0'], ['Azul', '#2563eb']], gender: 'hombre',
  },
  {
    id: 'training-rojo', brand: 'NIKE', name: 'TRAINING ROJO', price: 459, was: 519,
    img: `${import.meta.env.BASE_URL}img/catalogo/training-rojo.webp`, tilt: 8, tone: ['#b3202a', '#3a070b'],
    laces: [['Rojo', '#e0262f'], ['Blanco', '#f4f4f4'], ['Gris', '#9ca3af']], gender: 'mujer',
  },
]

export const CATALOG: Product[] = [...fromDrops, ...extras]

export const SOLD_OUT_EXTRA: Record<string, number[]> = {
  'jordan-3-low': [38, 45], 'running-negro-morado': [44, 45], 'airmax-azul-verde': [38], 'training-rojo': [45],
}

/** Marcas que se muestran en la sección "Marcas" (wordmarks de texto, no logos oficiales) */
export const BRANDS = [
  { id: 'nike', label: 'NIKE', note: 'Running · Básquet · Lifestyle' },
  { id: 'adidas', label: 'adidas', note: 'Originals · Running · Urbano' },
  { id: 'puma', label: 'PUMA', note: 'Suede · RS · Motorsport' },
] as const
