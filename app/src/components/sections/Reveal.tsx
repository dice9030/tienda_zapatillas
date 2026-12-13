import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'

type RevealProps = HTMLMotionProps<'div'> & { delay?: number; y?: number; as?: 'div' | 'li' }

/** Aparece al entrar en pantalla (transform + opacity, una sola vez). */
export function Reveal({ delay = 0, y = 28, as = 'div', ...rest }: RevealProps) {
  const C = (as === 'li' ? motion.li : motion.div) as typeof motion.div
  return (
    <C
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: .7, delay, ease: [.16, 1, .3, 1] }}
      {...rest}
    />
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 flex items-center gap-2.5 text-[11px] font-bold tracking-[.24em] text-white/65 uppercase">
      <i className="block h-0.5 w-[18px] bg-paso-lime" aria-hidden="true" />
      {children}
    </p>
  )
}
