/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron', 'monospace'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        purple: {
          950: '#0d0818',
          900: '#1a0a2e',
          800: '#2d1054',
          700: '#4c1d95',
          600: '#6d28d9',
          500: '#7c3aed',
          400: '#8b5cf6',
          300: '#a855f7',
          200: '#c084fc',
          100: '#e9d5ff',
          50:  '#faf5ff',
        },
        neon: {
          purple: '#c084fc',
          blue:   '#60a5fa',
          pink:   '#f472b6',
          green:  '#4ade80',
          cyan:   '#22d3ee',
        }
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'float':      'float 3s ease-in-out infinite',
        'scan':       'scan 3s linear infinite',
        'blink':      'blink 1.5s ease-in-out infinite',
        'fadeIn':     'fadeIn .7s ease forwards',
        'slideUp':    'slideUp .6s ease forwards',
        'spin-slow':  'spin 8s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%,100%': { textShadow: '0 0 20px #a855f7, 0 0 40px #7c3aed' },
          '50%':     { textShadow: '0 0 30px #a855f7, 0 0 60px #7c3aed, 0 0 100px #6d28d9' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        scan: {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        blink: {
          '0%,100%': { opacity: 1 },
          '50%':     { opacity: .3 },
        },
        fadeIn: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(30px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'grid-purple': "linear-gradient(rgba(109,40,217,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(109,40,217,.08) 1px, transparent 1px)",
        'radial-purple': 'radial-gradient(ellipse at center, #1a0a2e 0%, #000000 70%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
    },
  },
  plugins: [],
};
