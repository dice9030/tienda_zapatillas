import { createContext, useContext, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import type { Gender } from '../data/catalog'

export type CatalogFilter = 'todos' | Gender

interface UIValue {
  menuOpen: boolean
  setMenuOpen: (v: boolean) => void
  sheetOpen: boolean
  setSheetOpen: (v: boolean) => void
  filter: CatalogFilter
  setFilter: (f: CatalogFilter) => void
  /** Lo registra el hero: permite saltar a un drop desde otras secciones */
  goToDrop: RefObject<((id: string) => void) | null>
}

const UIContext = createContext<UIValue | null>(null)

export function UIProvider({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [filter, setFilter] = useState<CatalogFilter>('todos')
  const goToDrop = useRef<((id: string) => void) | null>(null)
  const value = useMemo(
    () => ({ menuOpen, setMenuOpen, sheetOpen, setSheetOpen, filter, setFilter, goToDrop }),
    [menuOpen, sheetOpen, filter],
  )
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUI() {
  const ctx = useContext(UIContext)
  if (!ctx) throw new Error('useUI debe usarse dentro de <UIProvider>')
  return ctx
}
