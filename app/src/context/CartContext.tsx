import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { SITE } from '../data/site'
import { fmt } from '../lib/format'

export interface CartItem {
  /** productId-talla-cordón */
  key: string
  productId: string
  brand: string
  name: string
  img: string
  tilt: number
  size: number
  lace: string
  laceColor: string
  price: number
  qty: number
}

export type NewCartItem = Omit<CartItem, 'key'>

interface CartValue {
  items: CartItem[]
  count: number
  total: number
  isOpen: boolean
  open: () => void
  close: () => void
  add: (item: NewCartItem) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
  whatsappUrl: string
}

const STORAGE_KEY = 'paso-cart-v1'
const MAX_QTY = 9
const CartContext = createContext<CartValue | null>(null)

function load(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const data = JSON.parse(raw)
    return Array.isArray(data)
      ? data.filter((i): i is CartItem => i && typeof i.key === 'string' && typeof i.price === 'number' && typeof i.qty === 'number')
      : []
  } catch {
    return []
  }
}

function buildWhatsappMessage(items: CartItem[], total: number) {
  const lines = items.map(
    (i) => `• ${i.qty} x ${i.brand} ${i.name} · Talla EU ${i.size} · Cordón ${i.lace} · ${fmt(i.price * i.qty)}`,
  )
  return [`Hola ${SITE.name}, quiero hacer este pedido:`, '', ...lines, '', `Total: ${fmt(total)}`, '', '¿Me confirman disponibilidad y envío? Gracias.'].join('\n')
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(load)
  const [isOpen, setOpen] = useState(false)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)) } catch { /* modo privado o cuota llena */ }
  }, [items])

  // Sincroniza entre pestañas
  useEffect(() => {
    const onStorage = (e: StorageEvent) => { if (e.key === STORAGE_KEY) setItems(load()) }
    addEventListener('storage', onStorage)
    return () => removeEventListener('storage', onStorage)
  }, [])

  const add = useCallback((item: NewCartItem) => {
    const key = `${item.productId}-${item.size}-${item.lace}`
    setItems((prev) => {
      const found = prev.find((i) => i.key === key)
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, i.qty + item.qty) } : i))
      return [...prev, { ...item, key, qty: Math.min(MAX_QTY, item.qty) }]
    })
  }, [])
  const setQty = useCallback((key: string, qty: number) => {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, Math.min(MAX_QTY, qty)) } : i)))
  }, [])
  const remove = useCallback((key: string) => setItems((prev) => prev.filter((i) => i.key !== key)), [])
  const clear = useCallback(() => setItems([]), [])
  const open = useCallback(() => setOpen(true), [])
  const close = useCallback(() => setOpen(false), [])

  const value = useMemo<CartValue>(() => {
    const count = items.reduce((s, i) => s + i.qty, 0)
    const total = items.reduce((s, i) => s + i.qty * i.price, 0)
    return {
      items, count, total, isOpen, open, close, add, setQty, remove, clear,
      whatsappUrl: `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(buildWhatsappMessage(items, total))}`,
    }
  }, [items, isOpen, open, close, add, setQty, remove, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return ctx
}
