import { useUI, type CatalogFilter } from '../context/UIContext'
import { scrollToId } from '../lib/scroll'

/** Navega a una sección (y aplica el filtro del catálogo si viene). */
export function useNavGo() {
  const { setFilter, setMenuOpen } = useUI()
  return (target: string, filter?: CatalogFilter) => {
    if (filter) setFilter(filter)
    setMenuOpen(false)
    // tras cerrar el menú (y liberar el bloqueo de scroll)
    requestAnimationFrame(() => scrollToId(target))
  }
}
