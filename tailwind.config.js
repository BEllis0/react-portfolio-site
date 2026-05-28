/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a0a0a',
          800: '#111111',
          700: '#1a1a1a',
          600: '#222222',
          500: '#2a2a2a',
        },
        accent: {
          DEFAULT: '#7aa3c1',
          light: '#9ec5e0',
          dark: '#5a8aab',
          glow: '#7aa3c1',
        },
        neon: {
          blue: '#00d4ff',
          cyan: '#00fff2',
          purple: '#b44aff',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'neon': '0 0 5px theme("colors.accent.glow"), 0 0 20px theme("colors.accent.glow")',
        'neon-lg': '0 0 10px theme("colors.accent.glow"), 0 0 40px theme("colors.accent.glow"), 0 0 80px theme("colors.accent.glow")',
        'neon-cyan': '0 0 5px theme("colors.neon.cyan"), 0 0 20px theme("colors.neon.cyan")',
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%': { boxShadow: '0 0 5px #7aa3c1, 0 0 10px #7aa3c1' },
          '100%': { boxShadow: '0 0 10px #7aa3c1, 0 0 30px #7aa3c1, 0 0 60px #7aa3c1' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
