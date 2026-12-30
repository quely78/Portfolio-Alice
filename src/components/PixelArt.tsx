// Pixel art inspirada no banner do perfil no GitHub: cidade à noite com morros e lua crescente.
// Tudo é gerado com quadradinhos (crispEdges), sem imagens externas.

// Gerador pseudoaleatório fixo, para a cidade ser sempre igual.
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
}

const W = 240 // largura em "pixels" do desenho
const H = 44 // altura

function buildCity() {
  const r = rng(78)
  const hills: string[] = []
  // Morros em degraus ao fundo
  let y = 26
  for (let x = 0; x < W; x += 4) {
    y = Math.max(16, Math.min(32, y + Math.round((r() - 0.5) * 4)))
    hills.push(`M${x} ${y}h4V${H}h-4Z`)
  }

  const buildings: { x: number; w: number; h: number }[] = []
  const windows: { x: number; y: number }[] = []
  let x = 0
  while (x < W) {
    const w = 8 + Math.floor(r() * 10)
    // Prédios baixos no meio, altos nas laterais (como no banner)
    const side = Math.abs(x + w / 2 - W / 2) / (W / 2)
    const h = Math.round(6 + side * 22 + r() * 8)
    buildings.push({ x, w, h })
    for (let wy = H - h + 3; wy < H - 2; wy += 4) {
      for (let wx = x + 2; wx < x + w - 2; wx += 3) {
        if (r() < 0.28) windows.push({ x: wx, y: wy })
      }
    }
    x += w + (r() < 0.3 ? 2 : 0)
  }
  return { hills: hills.join(''), buildings, windows }
}

const city = buildCity()

export function PixelSkyline({ className = '' }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} shapeRendering="crispEdges" aria-hidden="true" className={className}>
      <path d={city.hills} className="fill-[rgb(var(--city-hill))]" />
      {city.buildings.map((b) => (
        <rect key={b.x} x={b.x} y={H - b.h} width={b.w} height={b.h} className="fill-[rgb(var(--city-building))]" />
      ))}
      {city.windows.map((w) => (
        <rect key={`${w.x}-${w.y}`} x={w.x} y={w.y} width="1.5" height="1.5" className="fill-[rgb(var(--city-window))]" />
      ))}
    </svg>
  )
}

// Lua crescente: círculo de 14px menos um círculo deslocado. A cor vem de quem usa (text-*).
const moonPixels: [number, number][] = []
for (let py = 0; py < 14; py++) {
  for (let px = 0; px < 14; px++) {
    const inA = (px - 6.5) ** 2 + (py - 6.5) ** 2 <= 42
    const inB = (px - 2.5) ** 2 + (py - 4.5) ** 2 <= 34
    if (inA && !inB) moonPixels.push([px, py])
  }
}

export function PixelMoon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true" className={className}>
      {moonPixels.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
      ))}
    </svg>
  )
}

// Sol: o mesmo círculo da lua, inteiro.
const sunPixels: [number, number][] = []
for (let py = 0; py < 14; py++) {
  for (let px = 0; px < 14; px++) {
    if ((px - 6.5) ** 2 + (py - 6.5) ** 2 <= 42) sunPixels.push([px, py])
  }
}

export function PixelSun({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true" className={className}>
      {sunPixels.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
      ))}
    </svg>
  )
}

// Nuvem em degraus. A cor vem de quem usa (text-*).
export function PixelCloud({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 8" shapeRendering="crispEdges" aria-hidden="true" className={className}>
      <path d="M8 0h7v2h3v2h4v2h2v2H0V6h2V4h3V2h3Z" fill="currentColor" />
    </svg>
  )
}
