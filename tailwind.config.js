/** @type {import('tailwindcss').Config} */
// Los colores se definen como variables CSS (canales RGB) en src/styles/index.css,
// así el modo oscuro solo cambia las variables y las clases quedan iguales.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.ts'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: v('paper'), raised: v('paper-raised') },
        ink: { DEFAULT: v('ink'), muted: v('ink-muted'), faint: v('ink-faint') },
        sun: v('sun'),
        coral: v('coral'),
        rule: v('rule'),
        signal: v('signal'),
        // Tinta fija para texto sobre amarillo: no cambia con el tema.
        navy: '#1d2b4f',
      },
      fontFamily: {
        display: ['"Zilla Slab"', 'Rockwell', 'Georgia', 'serif'],
        sans: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        page: '74rem',
      },
    },
  },
  plugins: [],
};
