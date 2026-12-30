// Gatinho dormindo em pixel art: corpo todo roxo (P) com detalhes pretos (K). O corpo "respira"
// e os Z sobem e somem um depois do outro. Não tem fundo; a animação está em index.css.
const CAT = [
  '...............PP.......PP......',
  '..............PPPP.....PPPP.....',
  '.............PPKPPP...PPPKPP....',
  '............PPPKKPPPPPPPKKPPP...',
  '..........PPPPPPPPPPPPPPPPPPPP..',
  '.........PPPPPPPPPPPPPPPPPPPPPP.',
  '........PPPPPPPPPPPPPPPPPPPPPPP.',
  '........PPPPPPPPPPPPPPPPPPPPPPP.',
  '.PPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP',
  'PPKPPKPPPPPPPPPPKKKPPPPPKKKPPPPP',
  'PPKPPKPPPPPPPPPPPPPPPPPPPPPPPPPP',
  '.PPPPPPPPPPPPPPPPPPPPKPPPPPPPPPP',
  '......PPPPPPPPPPPPPPPPPPPPPPPPP.',
  '.........PPPPPPPPPPPPPPPPPPPPP..',
]
const Z = ['PPPPP', '...P.', '..P..', '.P...', 'PPPPP']

// Junta os pixels vizinhos da mesma cor em faixas horizontais (menos retângulos no SVG).
function runs(rows: string[], ch: string) {
  const out: [number, number, number][] = []
  rows.forEach((row, y) => {
    let start = -1
    for (let x = 0; x <= row.length; x++) {
      if (row[x] === ch) { if (start < 0) start = x }
      else if (start >= 0) { out.push([start, y, x - start]); start = -1 }
    }
  })
  return out
}

function Pixels({ rows, ch, fill }: { rows: string[]; ch: string; fill: string }) {
  return (
    <>
      {runs(rows, ch).map(([x, y, w]) => (
        // 0.02 a mais evita frestas entre as faixas quando o corpo estica na respiração
        <rect key={`${x}-${y}`} x={x} y={y} width={w + 0.02} height={1.02} fill={fill} />
      ))}
    </>
  )
}

const zs = [
  { x: 29, y: 5, s: 0.8, delay: '0s' },
  { x: 34, y: 2.2, s: 0.62, delay: '.7s' },
  { x: 38, y: 0.2, s: 0.46, delay: '1.4s' },
]

export function SleepingCat({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 41 25" shapeRendering="crispEdges" aria-hidden="true" className={`sleepy-cat ${className}`}>
      {zs.map((z) => (
        <g key={z.delay} transform={`translate(${z.x} ${z.y}) scale(${z.s})`}>
          <g className="cat-z" style={{ animationDelay: z.delay }}>
            <Pixels rows={Z} ch="P" fill="currentColor" />
          </g>
        </g>
      ))}
      <g transform="translate(0 11)">
        <g className="cat-breath">
          <Pixels rows={CAT} ch="P" fill="currentColor" />
          <Pixels rows={CAT} ch="K" fill="#0d0710" />
        </g>
      </g>
    </svg>
  )
}
