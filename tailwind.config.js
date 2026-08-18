/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0D12',
        surface: '#12161F',
        'surface-raised': '#171C26',
        border: '#232937',
        primary: '#E7E9EE',
        secondary: '#8992A6',
        accent: '#E8A33D',
        'accent-dim': '#B8822F',
        'diff-add': '#3FC97F',
        'diff-add-bg': 'rgba(63, 201, 127, 0.08)',
        'diff-remove': '#E5637A',
        'diff-remove-bg': 'rgba(229, 99, 122, 0.08)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        container: '1280px',
      },
    },
  },
  plugins: [],
}
