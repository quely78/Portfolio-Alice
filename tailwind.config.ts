import type { Config } from 'tailwindcss'

// Cores semânticas vêm de variáveis CSS (src/index.css).
// Para trocar o tema, mude só os valores lá.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        surface2: token('surface-2'),
        fg: token('fg'),
        muted: token('muted'),
        line: token('line'),
        control: token('control'),
        accent: token('accent'),
        'accent-text': token('accent-text'),
        'accent-ink': token('accent-ink'),
        // Paleta da marca, igual à do perfil no GitHub (fixa nos dois temas)
        noite: '#1e1022',
        uva: '#4a2150',
        ameixa: '#b0389f',
        rosa: '#d65cc8',
        neon: '#ff13f0',
        lua: '#f5c6ec',
        creme: '#f8efe6',
        danger: token('danger'),
      },
      fontFamily: {
        sans: ['Arimo', 'Liberation Sans', 'Arial', 'sans-serif'],
        pixel: ['"Jersey 10"', 'monospace'],
        // Só o nome (apresentação e rodapé)
        script: ['Lobster', 'cursive'],
      },
    },
  },
} satisfies Config
