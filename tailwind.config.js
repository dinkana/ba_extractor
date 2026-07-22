/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-start': '#5BC0BE',
        'bg-mid': '#7B8FD4',
        'bg-end': '#6B5B95',
        'panel': '#1E3A4C',
        'accent-red': '#E85D5D',
        'accent-purple': '#9B6BDF',
        'accent-green': '#6BCB77',
        'accent-yellow': '#FFD93D',
        'accent-orange': '#F4A261',
        'glass-bg': 'rgba(255, 255, 255, 0.12)',
        'glass-border': 'rgba(255, 255, 255, 0.18)',
        'text-primary': '#FFFFFF',
        'text-secondary': 'rgba(255, 255, 255, 0.7)',
        'text-muted': 'rgba(255, 255, 255, 0.6)',
        'text-dark': '#1E3A4C',
      },
      borderRadius: {
        'glass': '16px',
        'glass-lg': '20px',
      },
      boxShadow: {
        'glass': '0 4px 6px rgba(0, 0, 0, 0.15)',
      },
      backdropBlur: {
        'glass': '12px',
      }
    },
  },
  plugins: [],
}