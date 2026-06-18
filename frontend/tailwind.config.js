/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#09090b', // main deep black/zinc background
          soft: '#121214',     // secondary dark background
          card: 'rgba(18, 18, 20, 0.75)', // glassmorphism card fill
          border: 'rgba(255, 255, 255, 0.08)',
        },
        brand: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b', // Amber
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          DEFAULT: '#fbbf24', // Amber/Yellow accent
        },
        glass: {
          border: 'rgba(255, 255, 255, 0.08)',
          highlight: 'rgba(255, 255, 255, 0.03)',
        }
      },
      boxShadow: {
        'glass-sm': '0 2px 8px 0 rgba(0, 0, 0, 0.5)',
        'glass-md': '0 8px 32px 0 rgba(0, 0, 0, 0.6)',
        'glass-glow': '0 0 20px 0 rgba(251, 191, 36, 0.15)',
        'brand-glow': '0 0 15px 0 rgba(245, 158, 11, 0.3)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
