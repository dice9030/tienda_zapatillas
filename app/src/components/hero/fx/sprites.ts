/* Dibujos de los flotantes por tema (portados 1:1 de la maqueta). s = radio aprox. */
import type { DropId } from '../../../data/drops'

export type Ctx = CanvasRenderingContext2D
export interface DrawOpts {
  col?: [string, string, string]
  glow?: string
  seed?: number
  rim?: string
}
export type Kind =
  | 'ball' | 'flame' | 'leaf' | 'bolt' | 'ring' | 'crystal' | 'snowflake'
  | 'feather' | 'blossom' | 'petal' | 'stone' | 'glint'

const TAU = Math.PI * 2
export const rand = (a: number, b: number) => a + Math.random() * (b - a)

export function petalShape(c: Ctx, s: number) {
  c.beginPath(); c.moveTo(0, s * .1)
  c.bezierCurveTo(-s * .55, -s * .15, -s * .5, -s * .82, -s * .14, -s * .98)
  c.lineTo(0, -s * .82); c.lineTo(s * .14, -s * .98)
  c.bezierCurveTo(s * .5, -s * .82, s * .55, -s * .15, 0, s * .1)
}

export const DRAW: Record<Kind, (c: Ctx, s: number, o: DrawOpts) => void> = {
  ball(c, s) {
    const g = c.createRadialGradient(-s * .38, -s * .42, s * .08, 0, 0, s)
    g.addColorStop(0, '#ffb877'); g.addColorStop(.45, '#f0681c'); g.addColorStop(1, '#8e2f0a')
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, s, 0, TAU); c.fill()
    c.save(); c.clip()
    c.strokeStyle = 'rgba(35,12,4,.85)'; c.lineWidth = s * .065; c.lineCap = 'round'
    c.beginPath(); c.moveTo(-s * .1, -s); c.quadraticCurveTo(s * .18, 0, -s * .05, s)
    c.moveTo(-s, s * .05); c.quadraticCurveTo(0, s * .22, s, -s * .05)
    c.moveTo(-s * .62, -s * .82); c.quadraticCurveTo(-s * .2, 0, -s * .7, s * .76)
    c.moveTo(s * .55, -s * .86); c.quadraticCurveTo(s * .12, -s * .05, s * .6, s * .82); c.stroke()
    for (let i = 0; i < 90; i++) { c.fillStyle = 'rgba(60,20,5,.12)'; c.fillRect(rand(-s, s), rand(-s, s), 1.4, 1.4) }
    const sh = c.createRadialGradient(-s * .3, -s * .35, s * .2, 0, 0, s * 1.05)
    sh.addColorStop(0, 'rgba(255,255,255,.18)'); sh.addColorStop(.6, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.35)')
    c.fillStyle = sh; c.fillRect(-s, -s, s * 2, s * 2); c.restore()
  },
  flame(c, s) {
    c.save(); c.shadowColor = 'rgba(255,120,20,.8)'; c.shadowBlur = s * .6
    const path = (k: number) => {
      c.beginPath(); c.moveTo(0, -s * k)
      c.bezierCurveTo(s * .25 * k, -s * .45 * k, s * .78 * k, -s * .05 * k, s * .55 * k, s * .5 * k)
      c.bezierCurveTo(s * .38 * k, s * .9 * k, -s * .38 * k, s * .9 * k, -s * .55 * k, s * .5 * k)
      c.bezierCurveTo(-s * .78 * k, -s * .05 * k, -s * .1 * k, -s * .35 * k, 0, -s * k)
    }
    let g = c.createRadialGradient(0, s * .45, 0, 0, s * .2, s * 1.1)
    g.addColorStop(0, '#fff2a8'); g.addColorStop(.35, '#ffb020'); g.addColorStop(.75, '#f2460f'); g.addColorStop(1, 'rgba(180,20,0,.6)')
    path(1); c.fillStyle = g; c.fill(); c.shadowBlur = 0
    g = c.createRadialGradient(0, s * .45, 0, 0, s * .3, s * .6)
    g.addColorStop(0, '#fffbe6'); g.addColorStop(1, 'rgba(255,200,60,.0)')
    c.translate(0, s * .2); path(.55); c.fillStyle = g; c.fill(); c.restore()
  },
  leaf(c, s) {
    c.save(); c.shadowColor = 'rgba(198,255,0,.45)'; c.shadowBlur = s * .4
    const g = c.createLinearGradient(-s * .5, -s, s * .5, s)
    g.addColorStop(0, '#e6ff6b'); g.addColorStop(.55, '#a8de00'); g.addColorStop(1, '#4d7400')
    c.beginPath(); c.moveTo(0, -s); c.bezierCurveTo(s * .75, -s * .55, s * .62, s * .55, 0, s)
    c.bezierCurveTo(-s * .62, s * .55, -s * .75, -s * .55, 0, -s); c.fillStyle = g; c.fill(); c.shadowBlur = 0
    c.strokeStyle = 'rgba(40,70,0,.55)'; c.lineWidth = s * .05; c.beginPath(); c.moveTo(0, -s * .85); c.lineTo(0, s * 1.15); c.stroke()
    c.lineWidth = s * .03
    for (let i = -3; i <= 3; i++) { const y = i * s * .22; c.beginPath(); c.moveTo(0, y); c.lineTo(s * .38, y - s * .2); c.moveTo(0, y); c.lineTo(-s * .38, y - s * .2); c.stroke() }
    c.restore()
  },
  bolt(c, s) {
    c.save(); c.shadowColor = 'rgba(198,255,0,.9)'; c.shadowBlur = s * .7
    const p = [[.18, -1], [-.5, .12], [-.04, .12], [-.24, 1], [.52, -.22], [.06, -.22], [.34, -1]]
    c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x * s, y * s) : c.moveTo(x * s, y * s))); c.closePath()
    const g = c.createLinearGradient(0, -s, 0, s); g.addColorStop(0, '#f4ffb0'); g.addColorStop(1, '#a4dc00')
    c.fillStyle = g; c.fill(); c.restore()
  },
  ring(c, s, o) {
    const col = o.col || ['#c9b8ff', '#6c4fd8', '#22125e']
    c.save(); c.rotate(-.35)
    const g = c.createLinearGradient(0, -s * .6, 0, s * .6)
    g.addColorStop(0, col[0]); g.addColorStop(.5, col[1]); g.addColorStop(1, col[2])
    c.shadowColor = o.glow || 'rgba(167,139,250,.5)'; c.shadowBlur = s * .35
    c.lineWidth = s * .26; c.strokeStyle = g; c.beginPath(); c.ellipse(0, 0, s * .82, s * .4, 0, 0, TAU); c.stroke()
    c.shadowBlur = 0; c.lineWidth = s * .06; c.strokeStyle = 'rgba(255,255,255,.55)'
    c.beginPath(); c.ellipse(0, -s * .04, s * .86, s * .44, 0, Math.PI * 1.1, Math.PI * 1.75); c.stroke()
    c.restore()
  },
  crystal(c, s) {
    c.save(); c.shadowColor = 'rgba(80,140,220,.35)'; c.shadowBlur = s * .4
    const pts = [[0, -1], [.42, -.55], [.42, .5], [0, 1], [-.42, .5], [-.42, -.55]].map(([x, y]) => [x * s, y * s])
    c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath()
    const g = c.createLinearGradient(-s * .4, -s, s * .4, s); g.addColorStop(0, 'rgba(235,245,255,.95)'); g.addColorStop(1, 'rgba(120,170,228,.75)')
    c.fillStyle = g; c.fill(); c.shadowBlur = 0
    c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(0, -s); c.lineTo(-s * .42, -s * .55); c.lineTo(-s * .42, s * .5); c.lineTo(0, s); c.closePath(); c.fill()
    c.fillStyle = 'rgba(70,120,200,.22)'; c.beginPath(); c.moveTo(0, -s); c.lineTo(s * .42, -s * .55); c.lineTo(s * .42, s * .5); c.lineTo(0, s); c.closePath(); c.fill()
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1.2; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.moveTo(0, -s); c.lineTo(0, s); c.stroke()
    c.restore()
  },
  snowflake(c, s) {
    c.save(); c.strokeStyle = 'rgba(235,245,255,.95)'; c.lineCap = 'round'; c.shadowColor = 'rgba(70,130,210,.45)'; c.shadowBlur = s * .25
    c.lineWidth = s * .09
    for (let i = 0; i < 6; i++) {
      c.save(); c.rotate(i * TAU / 6); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -s)
      c.moveTo(0, -s * .45); c.lineTo(s * .24, -s * .7); c.moveTo(0, -s * .45); c.lineTo(-s * .24, -s * .7)
      c.moveTo(0, -s * .72); c.lineTo(s * .15, -s * .88); c.moveTo(0, -s * .72); c.lineTo(-s * .15, -s * .88); c.stroke(); c.restore()
    }
    c.restore()
  },
  feather(c, s) {
    c.save(); c.rotate(.5); c.shadowColor = 'rgba(60,90,140,.25)'; c.shadowBlur = s * .3
    const g = c.createLinearGradient(-s * .3, -s, s * .3, s); g.addColorStop(0, 'rgba(255,255,255,.98)'); g.addColorStop(1, 'rgba(200,216,236,.9)')
    c.beginPath(); c.moveTo(0, -s); c.bezierCurveTo(s * .42, -s * .7, s * .4, s * .3, s * .05, s * .78)
    c.lineTo(-s * .05, s * .78); c.bezierCurveTo(-s * .38, s * .3, -s * .34, -s * .7, 0, -s); c.fillStyle = g; c.fill(); c.shadowBlur = 0
    c.strokeStyle = 'rgba(120,145,180,.35)'; c.lineWidth = .8
    for (let i = 0; i < 18; i++) { const y = -s * .85 + i * s * .09; c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(s * .2, y - s * .02, s * .33, y - s * .12); c.moveTo(0, y); c.quadraticCurveTo(-s * .2, y - s * .02, -s * .3, y - s * .12); c.stroke() }
    c.strokeStyle = 'rgba(150,170,200,.9)'; c.lineWidth = s * .035; c.beginPath(); c.moveTo(0, -s * .95); c.quadraticCurveTo(s * .03, 0, 0, s * 1.15); c.stroke()
    c.restore()
  },
  blossom(c, s) {
    c.save(); c.shadowColor = 'rgba(200,60,110,.25)'; c.shadowBlur = s * .25
    for (let i = 0; i < 5; i++) {
      c.save(); c.rotate(i * TAU / 5)
      const g = c.createLinearGradient(0, 0, 0, -s); g.addColorStop(0, '#e05587'); g.addColorStop(.35, '#f7a9c4'); g.addColorStop(1, '#fff0f5')
      petalShape(c, s); c.fillStyle = g; c.fill()
      c.strokeStyle = 'rgba(210,80,130,.25)'; c.lineWidth = .8; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -s * .7); c.stroke()
      c.restore()
    }
    c.shadowBlur = 0
    for (let i = 0; i < 10; i++) {
      const a = i * TAU / 10 + .2, r = s * .3
      c.strokeStyle = 'rgba(190,40,90,.7)'; c.lineWidth = .9; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); c.stroke()
      c.fillStyle = '#ffd36b'; c.beginPath(); c.arc(Math.cos(a) * r, Math.sin(a) * r, s * .04, 0, TAU); c.fill()
    }
    c.fillStyle = '#c2185b'; c.beginPath(); c.arc(0, 0, s * .09, 0, TAU); c.fill()
    c.restore()
  },
  petal(c, s) {
    const g = c.createLinearGradient(0, 0, 0, -s); g.addColorStop(0, '#ec6f9b'); g.addColorStop(.5, '#f9b4cb'); g.addColorStop(1, '#fff2f6')
    c.save(); c.shadowColor = 'rgba(200,60,110,.25)'; c.shadowBlur = s * .3; c.translate(0, s * .45); petalShape(c, s); c.fillStyle = g; c.fill(); c.restore()
  },
  stone(c, s, o) {
    const col = o.col || ['#7a64c4', '#2e1d70', '#100733']
    const n = 9, pts: [number, number][] = []
    for (let i = 0; i < n; i++) {
      const a = i / n * TAU
      const r = s * (o.seed ? .72 + ((Math.sin(o.seed * (i + 1) * 12.9898) * 43758.5453) % 1 + 1) % 1 * .3 : .8)
      pts.push([Math.cos(a) * r, Math.sin(a) * r * .78])
    }
    c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = s * .4; c.shadowOffsetY = s * .2
    c.beginPath()
    for (let i = 0; i <= n; i++) {
      const p = pts[i % n], q = pts[(i + 1) % n]
      const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2
      if (i) c.quadraticCurveTo(p[0], p[1], mx, my); else c.moveTo(mx, my)
    }
    const g = c.createRadialGradient(-s * .35, -s * .4, s * .05, 0, 0, s * 1.1)
    g.addColorStop(0, col[0]); g.addColorStop(.5, col[1]); g.addColorStop(1, col[2])
    c.fillStyle = g; c.fill(); c.shadowColor = 'transparent'
    if (o.rim) {
      c.clip(); c.lineWidth = s * .1
      const rg = c.createLinearGradient(-s, -s, s * .3, s * .3); rg.addColorStop(0, o.rim); rg.addColorStop(.5, 'rgba(0,0,0,0)')
      c.strokeStyle = rg; c.stroke()
    }
    c.restore()
  },
  glint(c, s) {
    c.save()
    const halo = c.createRadialGradient(0, 0, 0, 0, 0, s * 1.1); halo.addColorStop(0, 'rgba(255,214,110,.55)'); halo.addColorStop(1, 'rgba(255,190,60,0)')
    c.fillStyle = halo; c.beginPath(); c.arc(0, 0, s * 1.1, 0, TAU); c.fill()
    const star = (r: number, k: number) => {
      c.beginPath()
      for (let i = 0; i < 4; i++) {
        const a = i * TAU / 4 - Math.PI / 2, b = a + TAU / 8
        const x = Math.cos(a) * r, y = Math.sin(a) * r
        if (i) c.lineTo(x, y); else c.moveTo(x, y)
        c.quadraticCurveTo(Math.cos(b) * r * k, Math.sin(b) * r * k, Math.cos(a + TAU / 4) * r, Math.sin(a + TAU / 4) * r)
      }
      c.closePath()
    }
    const g = c.createRadialGradient(0, 0, 0, 0, 0, s); g.addColorStop(0, '#fffbe8'); g.addColorStop(.35, '#ffd768'); g.addColorStop(1, '#b8860b')
    c.shadowColor = 'rgba(255,200,70,.9)'; c.shadowBlur = s * .5; star(s, .14); c.fillStyle = g; c.fill()
    c.rotate(Math.PI / 4); star(s * .45, .2); c.fill(); c.restore()
  },
}

const gold = 'rgba(232,184,64,.85)'
const onyxCol: [string, string, string] = ['#4b4b4b', '#1b1b1b', '#050505']
const voltCol: [string, string, string] = ['#efff9a', '#b6ea00', '#4c6c00']

/** Escenas: [tipo, x, y, tamaño (fracción de vmin), profundidad, opciones] */
export type SceneItem = [Kind, number, number, number, number, DrawOpts?]
export const SCENES: Record<DropId, SceneItem[]> = {
  volt: [['ring', .15, .74, .085, 1.15, { col: voltCol, glow: 'rgba(198,255,0,.55)' }], ['ring', .31, .17, .04, .6, { col: voltCol, glow: 'rgba(198,255,0,.5)' }],
    ['leaf', .77, .15, .045, .8], ['bolt', .64, .8, .045, .95], ['leaf', .05, .2, .03, .5], ['bolt', .9, .87, .035, .7], ['leaf', .45, .9, .026, .45]],
  ember: [['ball', .12, .8, .075, 1.15], ['ball', .3, .17, .034, .6], ['ball', .79, .1, .024, .45], ['flame', .68, .16, .04, .7], ['flame', .88, .86, .045, .95], ['flame', .05, .22, .028, .5]],
  glacier: [['feather', .25, .18, .065, .7], ['crystal', .78, .13, .045, .65], ['crystal', .14, .79, .065, 1.1], ['snowflake', .87, .86, .045, .9], ['feather', .63, .85, .05, .85], ['snowflake', .05, .22, .03, .5]],
  sakura: [['blossom', .12, .78, .07, 1.15], ['blossom', .31, .16, .034, .6], ['blossom', .77, .12, .03, .55], ['petal', .65, .82, .035, .9], ['blossom', .88, .85, .05, .95], ['petal', .05, .22, .028, .55]],
  dusk: [['stone', .11, .82, .065, 1.15, { seed: 3 }], ['ring', .7, .14, .042, .7], ['stone', .3, .16, .026, .5, { seed: 7 }], ['ring', .05, .22, .03, .5], ['stone', .87, .87, .045, .9, { seed: 11 }], ['ring', .6, .87, .034, .8]],
  onyx: [['stone', .14, .8, .065, 1.15, { seed: 5, col: onyxCol, rim: gold }], ['glint', .3, .17, .03, .7], ['stone', .73, .12, .03, .6, { seed: 9, col: onyxCol, rim: gold }],
    ['glint', .88, .86, .035, .9], ['glint', .05, .22, .022, .5], ['stone', .61, .87, .036, .85, { seed: 2, col: onyxCol, rim: gold }]],
}

/** Cantidad de partículas por tema (se reduce al 55 % en móvil) */
export const PCOUNT: Record<DropId, number> = { volt: 46, ember: 70, glacier: 55, sakura: 42, dusk: 60, onyx: 64 }
