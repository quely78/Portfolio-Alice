import mascot from '@/assets/mascote.svg'

// SVG animado (CSS dentro do próprio arquivo). Respeita prefers-reduced-motion.
export function Mascot({ className = '' }: { className?: string }) {
  // hue-rotate leva o laranja original para o rosa da paleta do GitHub
  return <img src={mascot} alt="Mascote em pixel art com café e notebook" className={`[filter:hue-rotate(290deg)_saturate(1.15)] ${className}`} />
}
