import { useEffect, useRef } from 'react'

// As cores vêm das variáveis --wave-* de src/index.css, que mudam com o tema claro/escuro.
function readColors(el: Element) {
  const cs = getComputedStyle(el)
  const get = (name: string) => cs.getPropertyValue(name).trim().split(/\s+/).join(', ')
  return { line1: get('--wave-1'), line2: get('--wave-2'), star: get('--wave-star'), glow: get('--wave-glow') }
}

// Malha 3D: COLS pontos na largura, ROWS linhas em profundidade.
const COLS = 44
const ROWS = 38
const SPAN = 30 // largura do terreno
const STEP = 0.9 // distância entre linhas
const NEAR = 1.1 // linha mais próxima da câmera
const SPEED = 1.1 // velocidade com que o terreno vem na direção da tela

// Altura do terreno: vale no meio e morros que crescem para os lados.
function height(x: number, z: number, t: number) {
  const side = Math.min(1, Math.abs(x) / (SPAN / 2))
  const amp = 0.3 + 4.4 * side ** 1.5
  const wave =
    Math.sin(x * 0.32 + t * 0.5) * Math.cos(z * 0.21 - t * 0.35) +
    0.6 * Math.sin(z * 0.43 + x * 0.17 + t * 0.8) +
    0.3 * Math.sin(x * 0.9 - z * 0.3 + t * 1.2)
  return amp * (0.55 + 0.45 * wave)
}

// Terreno em malha 3D vindo na direção da tela, com estrelas e brilho no horizonte.
// Usado na abertura e no contato. horizonAt = altura do horizonte (0 = topo, 1 = base).
export function WaveCanvas({ className = '', horizonAt = 0.56 }: { className?: string; horizonAt?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    let colors = readColors(canvas)
    // Troca de tema = classe "dark" no <html>: relê as cores
    const themeWatch = new MutationObserver(() => { colors = readColors(canvas) })
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    const start = performance.now()
    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random(), y: Math.random() * (horizonAt + 0.02), r: Math.random() * 1.2 + 0.3, p: Math.random() * Math.PI * 2,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      const horizon = h * horizonAt
      const f = Math.max(w * 0.42, h * 0.75)
      const camY = 2.4

      // Brilho no horizonte
      const glow = ctx.createRadialGradient(w / 2, horizon, 0, w / 2, horizon, Math.max(w, h) * 0.6)
      glow.addColorStop(0, `rgba(${colors.glow}, 0.28)`)
      glow.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, w, h)

      // Estrelas piscando
      for (const s of stars) {
        const a = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.8 + s.p))
        ctx.fillStyle = `rgba(${colors.star}, ${a})`
        ctx.fillRect(s.x * w, s.y * h, s.r, s.r)
      }

      // Projeta todos os pontos da malha
      // Com movimento reduzido, o terreno não avança: só ondula devagar no lugar.
      const offset = reduce ? 0 : t * SPEED
      const tw = reduce ? t * 0.45 : t
      const base = offset % STEP
      const pts: { x: number; y: number; z: number }[][] = []
      for (let r = 0; r < ROWS; r++) {
        const z = NEAR + r * STEP - base
        const row: { x: number; y: number; z: number }[] = []
        for (let c = 0; c < COLS; c++) {
          const x = -SPAN / 2 + (c / (COLS - 1)) * SPAN
          const y = height(x, z + offset, tw)
          row.push({ x: w / 2 + (x * f) / z, y: horizon + ((camY - y) * f) / z, z })
        }
        pts.push(row)
      }

      const maxZ = NEAR + ROWS * STEP
      const alpha = (z: number) => Math.max(0, 1 - z / maxZ) ** 0.85

      ctx.lineWidth = 1.3
      // Linhas na largura (do fundo para a frente)
      for (let r = ROWS - 1; r >= 0; r--) {
        const row = pts[r]
        ctx.strokeStyle = `rgba(${colors.line1}, ${alpha(row[0].z)})`
        ctx.beginPath()
        row.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)))
        ctx.stroke()
      }
      // Linhas em profundidade
      for (let c = 0; c < COLS; c++) {
        for (let r = ROWS - 1; r > 0; r--) {
          const a = pts[r][c]
          const b = pts[r - 1][c]
          ctx.strokeStyle = `rgba(${colors.line2}, ${alpha(a.z) * 0.85})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }
    }

    const loop = (now: number) => {
      if (visible) draw((now - start) / 1000)
      raf = requestAnimationFrame(loop)
    }

    resize()
    const onResize = () => resize()
    window.addEventListener('resize', onResize)

    // Só anima enquanto a abertura está na tela
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(canvas)

    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      themeWatch.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [horizonAt])

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}
