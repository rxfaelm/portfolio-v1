export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: {
      ink: 'rgb(var(--color-bg) / <alpha-value>)',
      ink2: 'rgb(var(--color-surface) / <alpha-value>)',
      paper: 'rgb(var(--color-text) / <alpha-value>)',
      cobalt: 'rgb(var(--color-accent) / <alpha-value>)',
      mute: 'rgb(var(--color-muted) / <alpha-value>)',
      sand: 'rgb(var(--color-secondary) / <alpha-value>)',
    },
    fontFamily: { display: 'var(--font-display)', sans: 'var(--font-sans)' },
  } },
  plugins: [],
}
