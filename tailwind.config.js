/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'neon-green': '#39ff14',
        'neon-purple': '#bf00ff',
        'dark-bg': '#030108',
        'card-bg': 'rgba(15, 5, 30, 0.7)',
        'border-glow': 'rgba(57, 255, 20, 0.3)',
      },
      fontFamily: {
        'mono': ['Share Tech Mono', 'monospace'],
        'display': ['Rajdhani', 'sans-serif'],
        'body': ['Exo 2', 'sans-serif'],
      },
      boxShadow: {
        'neon-green': '0 0 20px rgba(57, 255, 20, 0.4), 0 0 40px rgba(57, 255, 20, 0.2)',
        'neon-purple': '0 0 20px rgba(191, 0, 255, 0.4), 0 0 40px rgba(191, 0, 255, 0.2)',
        'neon-green-sm': '0 0 10px rgba(57, 255, 20, 0.5)',
        'neon-purple-sm': '0 0 10px rgba(191, 0, 255, 0.5)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'scan': 'scan 3s linear infinite',
        'counter': 'counter 2s ease-out forwards',
        'flicker': 'flicker 0.5s ease-in-out infinite alternate',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        scan: {
          '0%': { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '0% 100%' },
        },
        flicker: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0.8' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
