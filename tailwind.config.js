/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          cream: '#FDFBF7',      // Warm ivory background
          sand: '#F5ECE1',       // Soft neutral tan
          gold: '#D4AF37',       // Warm champagne gold
          'gold-dark': '#B89020', // Richer gold for hover states
          rose: '#E8D5CD',       // Soft, muted blush rose
          charcoal: '#1E1E1E',   // Soft obsidian / dark gray
          black: '#121212',      // Pure high-end black
          gray: '#7A7A7A',       // Muted slate grey
          'light-gray': '#EAEAEA' // Very soft border gray
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Outfit"', '"Inter"', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'marquee': 'marquee 25s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      boxShadow: {
        'luxury': '0 4px 20px -2px rgba(18, 18, 18, 0.05)',
        'luxury-lg': '0 10px 40px -10px rgba(18, 18, 18, 0.08)',
        'gold-glow': '0 0 15px rgba(212, 175, 55, 0.25)',
      }
    },
  },
  plugins: [],
}
