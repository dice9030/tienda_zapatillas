/** Genera una curva de spring como easing CSS linear() (igual que la maqueta). */
export function springEasing(stiffness = 110, damping = 14) {
  let x = 0, v = 0, t = 0
  const dt = 1 / 120, pts: number[] = []
  while (t < 2.4) {
    const f = -stiffness * (x - 1) - damping * v
    v += f * dt; x += v * dt; t += dt; pts.push(x)
    if (t > 0.35 && Math.abs(x - 1) < 0.0015 && Math.abs(v) < 0.01) break
  }
  const step = Math.max(1, Math.floor(pts.length / 48))
  const vals = pts.filter((_, i) => i % step === 0).map((p) => +p.toFixed(4))
  const ok = typeof CSS !== 'undefined' && CSS.supports('animation-timing-function', 'linear(0, 1)')
  return {
    easing: ok ? `linear(0, ${vals.join(', ')}, 1)` : 'cubic-bezier(.2,1.3,.35,1)',
    duration: Math.round(t * 1000),
  }
}

export const SPRING = springEasing()
export const EASE_OUT = 'cubic-bezier(.16,1,.3,1)'
