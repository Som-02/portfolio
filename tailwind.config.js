/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        base: '#070708',
        surface: {
          DEFAULT: '#11121a',
          2: '#161824',
          3: '#1d2030',
        },
        line: 'rgba(255,255,255,0.08)',
        neon: {
          blue: '#4D8AFF',
          purple: '#A35CFF',
          cyan: '#33E6CC',
          pink: '#FF5CB3',
        },
        ink: {
          DEFAULT: '#F4F5FB',
          dim: '#A6AAC1',
          faint: '#666B82',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
        noise:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      boxShadow: {
        'glow-blue': '0 0 24px rgba(77,138,255,0.45)',
        'glow-purple': '0 0 24px rgba(163,92,255,0.45)',
        'glow-cyan': '0 0 24px rgba(51,230,204,0.45)',
        'glow-soft': '0 8px 40px rgba(0,0,0,0.55)',
      },
      animation: {
        'spin-slow': 'spin 28s linear infinite',
        'spin-slower': 'spin 60s linear infinite',
        'spin-reverse': 'spin-reverse 36s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'float-delay': 'float 7s ease-in-out 1.5s infinite',
        blob: 'blob 22s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'gradient-x': 'gradient-x 6s ease infinite',
        caret: 'caret 0.9s steps(1) infinite',
      },
      keyframes: {
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(60px, -40px) scale(1.1)' },
          '66%': { transform: 'translate(-40px, 30px) scale(0.95)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.5 },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        caret: {
          '0%, 50%': { opacity: 1 },
          '50.01%, 100%': { opacity: 0 },
        },
      },
    },
  },
  plugins: [],
}
