/* Motor del canvas de partículas y flotantes (lógica de la maqueta, encapsulada). */
import type { DropId } from '../../../data/drops'
import { DRAW, PCOUNT, SCENES, petalShape, rand, type DrawOpts, type Kind } from './sprites'

const TAU = Math.PI * 2
const easeOutBack = (t: number) => { const c1 = 1.3, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2) }
const easeInCubic = (t: number) => t * t * t
const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t)

interface Sprite { cv: HTMLCanvasElement; half: number }
interface Item {
  kind: Kind; x: number; y: number; s: number; depth: number; opt?: DrawOpts; sprite: Sprite
  phase: number; bob: number; rot: number; spin: number; i: number
}
interface Group { id: DropId; items: Item[]; born: number; out: number | null; dir: number }
interface Particle {
  id: DropId; a: number; life: number; dying: boolean; fadeIn: number; depth: number
  x: number; y: number; rot: number; ph: number
  vx: number; vy: number; r: number; vr?: number; kind?: string; sway?: number; tw?: number
}

export class FxEngine {
  private ctx: CanvasRenderingContext2D
  private W = 0
  private H = 0
  private DPR = 1
  private groups: Group[] = []
  private parts: Particle[] = []
  private theme: DropId | null = null
  private running = false
  private last = 0
  private raf = 0
  private mouse = { x: 0, y: 0, tx: 0, ty: 0 }
  reduced = false

  private cv: HTMLCanvasElement

  constructor(cv: HTMLCanvasElement) {
    this.cv = cv
    this.ctx = cv.getContext('2d')!
  }

  setPointer(clientX: number, clientY: number) {
    this.mouse.tx = (clientX / innerWidth) * 2 - 1
    this.mouse.ty = (clientY / innerHeight) * 2 - 1
  }

  private makeSprite(kind: Kind, s: number, opt: DrawOpts | undefined, depth: number): Sprite {
    const pad = 2.6, size = Math.ceil(s * pad * 2 * this.DPR)
    const sp = document.createElement('canvas'); sp.width = sp.height = size
    const c = sp.getContext('2d')!; c.scale(this.DPR, this.DPR); c.translate(s * pad, s * pad)
    if (depth < .62) c.filter = `blur(${((.62 - depth) * 6).toFixed(1)}px)`
    DRAW[kind](c, s, opt || {})
    return { cv: sp, half: s * pad }
  }

  private buildGroup(id: DropId, now: number, dir: number): Group {
    const { W, H } = this, vmin = Math.min(W, H), mobile = W < 768
    const items = SCENES[id].map(([kind, x, y, sz, depth, opt], i) => {
      const s = sz * vmin * (mobile ? 1.25 : 1)
      let yy = y; if (mobile && yy > .5) yy = .52 + (yy - .5) * .45 // en móvil dejamos libre la zona de texto
      return {
        kind, x, y: yy, s, depth, opt, sprite: this.makeSprite(kind, s, opt, depth),
        phase: rand(0, TAU), bob: rand(.55, .95), rot: rand(-.4, .4),
        spin: rand(-.12, .12) * (kind === 'ring' || kind === 'stone' ? .4 : 1), i,
      }
    })
    return { id, items, born: now, out: null, dir }
  }

  private spawn(id: DropId, initial: boolean): Particle {
    const { W, H } = this
    const p: Particle = { id, a: 0, life: 0, dying: false, fadeIn: initial ? rand(0, .4) : 0, depth: rand(.3, 1), x: rand(0, W), y: rand(0, H), rot: rand(0, TAU), ph: rand(0, TAU), vx: 0, vy: 0, r: 1 }
    switch (id) {
      case 'volt': Object.assign(p, { vx: rand(-6, 6), vy: rand(-22, -6), r: rand(.8, 2.4), kind: Math.random() < .25 ? 'streak' : 'dot' }); if (!initial) p.y = H + 10; break
      case 'ember': Object.assign(p, { vx: rand(-10, 10), vy: rand(-110, -40), r: rand(.8, 2.6) }); if (!initial) p.y = H + rand(0, 40); break
      case 'glacier': Object.assign(p, { vx: rand(-8, 8), vy: rand(10, 28), r: rand(2.5, 6), vr: rand(-.6, .6), kind: Math.random() < .45 ? 'flake' : 'dot' }); if (!initial) p.y = -10; break
      case 'sakura': Object.assign(p, { vx: rand(10, 30), vy: rand(22, 50), r: rand(5, 10), vr: rand(-1.2, 1.2), sway: rand(14, 34) }); if (!initial) { p.y = -20; p.x = rand(-W * .2, W) } break
      case 'dusk': Object.assign(p, { vx: rand(-6, 6), vy: rand(-10, -2), r: rand(.6, 2.2) }); break
      case 'onyx': Object.assign(p, { vx: rand(-3, 3), vy: rand(-8, -1), r: rand(.6, 1.8), kind: Math.random() < .28 ? 'glint' : 'dust', tw: rand(.4, 1.1) }); break
    }
    return p
  }

  private fillParticles(id: DropId, initial: boolean) {
    const n = Math.round(PCOUNT[id] * (this.W < 768 ? .55 : 1))
    for (let i = 0; i < n; i++) this.parts.push(this.spawn(id, initial))
  }

  setTheme(id: DropId, dir = 1, instant = false) {
    const now = performance.now()
    this.groups.forEach((g) => { if (!g.out) g.out = now; g.dir = dir })
    this.parts.forEach((p) => (p.dying = true))
    this.theme = id
    if (!this.W) return // aún sin tamaño: resize() construirá la escena
    const g = this.buildGroup(id, instant ? now - 5000 : now + 120, dir)
    this.groups.push(g)
    this.fillParticles(id, true)
    if (instant) { this.groups = [g]; this.parts = this.parts.filter((p) => !p.dying); this.parts.forEach((p) => (p.fadeIn = 1)) }
    if (this.reduced || !this.running) this.renderStatic()
  }

  resize(w: number, h: number) {
    this.DPR = Math.min(window.devicePixelRatio || 1, 2)
    this.W = w; this.H = h
    this.cv.width = Math.round(w * this.DPR); this.cv.height = Math.round(h * this.DPR)
    this.cv.style.width = w + 'px'; this.cv.style.height = h + 'px'
    if (this.theme) {
      const now = performance.now()
      this.groups = [this.buildGroup(this.theme, now - 5000, 1)]
      this.parts = []; this.fillParticles(this.theme, true); this.parts.forEach((p) => (p.fadeIn = 1))
    }
    if (this.reduced || !this.running) this.renderStatic()
  }

  private drawParticle(p: Particle, alpha: number, t: number, ox: number, oy: number) {
    const ctx = this.ctx
    const x = p.x + ox * p.depth, y = p.y + oy * p.depth
    ctx.globalAlpha = alpha
    switch (p.id) {
      case 'volt':
        ctx.globalCompositeOperation = 'lighter'
        if (p.kind === 'streak') { ctx.strokeStyle = '#d8ff4a'; ctx.lineWidth = p.r * .7; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - p.vx * .4, y - p.vy * .4); ctx.stroke() }
        else { ctx.fillStyle = '#c6ff00'; ctx.beginPath(); ctx.arc(x, y, p.r, 0, TAU); ctx.fill() }
        break
      case 'ember': {
        ctx.globalCompositeOperation = 'lighter'
        const fl = .6 + .4 * Math.sin(t * 14 + p.ph)
        const g = ctx.createRadialGradient(x, y, 0, x, y, p.r * 4)
        g.addColorStop(0, 'rgba(255,236,170,' + fl + ')'); g.addColorStop(.3, 'rgba(255,150,40,' + fl * .7 + ')'); g.addColorStop(1, 'rgba(255,80,0,0)')
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, p.r * 4, 0, TAU); ctx.fill(); break
      }
      case 'glacier':
        ctx.globalCompositeOperation = 'source-over'
        if (p.kind === 'flake') {
          ctx.save(); ctx.translate(x, y); ctx.rotate(p.rot); ctx.strokeStyle = 'rgba(120,165,220,.85)'; ctx.lineWidth = 1; ctx.beginPath()
          for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; ctx.moveTo(Math.cos(a) * p.r, Math.sin(a) * p.r); ctx.lineTo(-Math.cos(a) * p.r, -Math.sin(a) * p.r) }
          ctx.stroke(); ctx.restore()
        } else { ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.arc(x, y, p.r * .45, 0, TAU); ctx.fill() }
        break
      case 'sakura': {
        ctx.globalCompositeOperation = 'source-over'
        ctx.save(); ctx.translate(x + Math.sin(t * 1.2 + p.ph) * (p.sway ?? 0), y); ctx.rotate(p.rot); ctx.scale(1, .35 + .65 * Math.abs(Math.sin(t * 1.8 + p.ph)))
        ctx.fillStyle = '#f6a3bf'; petalShape(ctx, p.r); ctx.fill()
        ctx.fillStyle = 'rgba(255,240,245,.7)'; ctx.beginPath(); ctx.ellipse(0, -p.r * .55, p.r * .18, p.r * .3, 0, 0, TAU); ctx.fill()
        ctx.restore(); break
      }
      case 'dusk': {
        ctx.globalCompositeOperation = 'lighter'
        const tw = .5 + .5 * Math.sin(t * 1.6 + p.ph)
        ctx.fillStyle = `rgba(200,180,255,${.35 + .55 * tw})`; ctx.beginPath(); ctx.arc(x, y, p.r, 0, TAU); ctx.fill(); break
      }
      case 'onyx': {
        ctx.globalCompositeOperation = 'lighter'
        if (p.kind === 'glint') {
          const k = Math.pow(Math.max(0, Math.sin(t * (p.tw ?? 1) + p.ph)), 6), r = p.r * 5 * (.3 + k)
          ctx.globalAlpha = alpha * (.15 + .85 * k); ctx.strokeStyle = '#ffd86a'; ctx.lineWidth = 1
          ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); ctx.moveTo(x, y - r); ctx.lineTo(x, y + r); ctx.stroke()
          ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.arc(x, y, 1.2, 0, TAU); ctx.fill()
        } else { ctx.fillStyle = 'rgba(230,180,60,.8)'; ctx.beginPath(); ctx.arc(x, y, p.r, 0, TAU); ctx.fill() }
        break
      }
    }
  }

  private frame(now: number, dt: number) {
    const { ctx, W, H, mouse, DPR } = this
    const t = now / 1000
    mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 4); mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 4)
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
    ctx.clearRect(0, 0, W, H)

    // Partículas (detrás de los flotantes)
    const ox = mouse.x * 22, oy = mouse.y * 16
    const parts = this.parts
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]
      if (dt) {
        p.x += p.vx * dt * (.5 + p.depth * .5); p.y += p.vy * dt * (.5 + p.depth * .5)
        if (p.vr) p.rot += p.vr * dt
        if (p.id === 'ember') p.x += Math.sin(t * 3 + p.ph) * 12 * dt
        p.fadeIn = Math.min(1, p.fadeIn + dt * 1.4)
        if (p.dying) p.life += dt * 1.8
      }
      const a = p.fadeIn * (p.dying ? Math.max(0, 1 - p.life) : 1) * (.45 + .55 * p.depth)
      if (p.dying && p.life >= 1) { parts.splice(i, 1); continue }
      if (!p.dying && (p.y < -40 || p.y > H + 50 || p.x < -60 || p.x > W + 60)) { parts[i] = this.spawn(p.id, false); continue }
      this.drawParticle(p, a, t, ox, oy)
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'

    // Flotantes
    for (let gi = this.groups.length - 1; gi >= 0; gi--) {
      const g = this.groups[gi]
      if (g.out && now - g.out > 1300) this.groups.splice(gi, 1)
    }
    for (const g of this.groups) {
      for (const it of g.items) {
        let bx = it.x * W, by = it.y * H
        const cx = W / 2, cy = H / 2
        let dx = bx - cx, dy = by - cy
        const dl = Math.hypot(dx, dy) || 1; dx /= dl; dy /= dl
        let alpha = 1, sc = 1, extraRot = 0
        const pin = clamp01((now - g.born - it.i * 70) / 1150)
        if (pin < 1) {
          const e = easeOutBack(pin), k = 1 - e
          bx += (dx * Math.max(W, H) * .55 + g.dir * W * .25) * k; by += dy * H * .5 * k
          alpha = clamp01(pin * 2.2); sc = .35 + .65 * e; extraRot = k * 1.4 * g.dir
        }
        if (g.out) {
          const po = easeInCubic(clamp01((now - g.out - it.i * 45) / 820))
          bx += (dx * Math.max(W, H) * .7 - g.dir * W * .3) * po; by += (dy * H * .6 - H * .12) * po
          alpha *= 1 - po; sc *= 1 - .45 * po; extraRot -= po * 1.6 * g.dir
        }
        if (alpha <= 0.002) continue
        const bob = Math.sin(t * it.bob + it.phase) * (8 + 10 * it.depth)
        const x = bx + mouse.x * 46 * it.depth, y = by + bob + mouse.y * 32 * it.depth
        const rot = it.rot + Math.sin(t * .5 + it.phase) * .18 + t * it.spin + extraRot
        ctx.save(); ctx.globalAlpha = alpha * (.55 + .45 * Math.min(1, it.depth)); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc)
        ctx.drawImage(it.sprite.cv, -it.sprite.half, -it.sprite.half, it.sprite.half * 2, it.sprite.half * 2)
        ctx.restore()
      }
    }
  }

  private loop = (now: number) => {
    if (!this.running) return
    const dt = this.last ? Math.min(.05, (now - this.last) / 1000) : 0
    this.last = now
    this.frame(now, dt)
    this.raf = requestAnimationFrame(this.loop)
  }

  renderStatic() {
    if (!this.W) return
    const now = performance.now()
    this.groups.forEach((g) => { if (!g.out) g.born = now - 5000 })
    this.groups = this.groups.filter((g) => !g.out)
    this.parts = this.parts.filter((p) => !p.dying)
    this.parts.forEach((p) => (p.fadeIn = 1))
    this.frame(now, 0)
  }

  start() {
    if (this.reduced) { this.stop(); this.renderStatic(); return }
    if (!this.running) { this.running = true; this.last = 0; this.raf = requestAnimationFrame(this.loop) }
  }

  stop() {
    this.running = false
    cancelAnimationFrame(this.raf)
  }
}
