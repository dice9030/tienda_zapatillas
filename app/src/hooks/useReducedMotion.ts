import { params } from '../lib/env'
import { useMediaQuery } from './useMediaQuery'

/** prefers-reduced-motion (o ?reduce en la URL) */
export function useReducedMotion() {
  const mq = useMediaQuery('(prefers-reduced-motion: reduce)')
  return mq || params.has('reduce')
}

export const isReducedNow = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('reduce')
