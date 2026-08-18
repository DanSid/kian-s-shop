/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        /* Kiyan's Shop — deep royal blues paired with a confident retail red */
        navy: {
          50: '#eef4ff', 100: '#dbe7ff', 200: '#bed3ff', 300: '#91b4ff',
          400: '#5d8bff', 500: '#3762fb', 600: '#2141ef', 700: '#1b31db',
          800: '#1c2bb1', 900: '#0d1b57', 950: '#070f33',
        },
        royal: {
          50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd',
          400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8',
          800: '#1e40af', 900: '#1e3a8a',
        },
        crimson: {
          50: '#fff1f2', 100: '#ffe0e2', 200: '#ffc7cb', 300: '#ff9fa7',
          400: '#ff6874', 500: '#f93a4a', 600: '#e6162a', 700: '#c20d20',
          800: '#a00f1f', 900: '#851320', 950: '#490510',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(13,27,87,.06), 0 8px 24px -12px rgba(13,27,87,.18)',
        lift: '0 18px 40px -18px rgba(13,27,87,.35)',
        glow: '0 20px 50px -20px rgba(230,22,42,.55)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(115deg,#0d1b57 0%,#1b31db 55%,#2563eb 100%)',
        'deal-gradient': 'linear-gradient(115deg,#851320 0%,#e6162a 60%,#f93a4a 100%)',
        'split-gradient': 'linear-gradient(115deg,#0d1b57 0%,#1b31db 48%,#c20d20 100%)',
      },
      keyframes: {
        'fade-up': { '0%': { opacity: 0, transform: 'translateY(18px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        'fade-in': { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        'slide-in': { '0%': { opacity: 0, transform: 'translateX(30px) scale(.98)' }, '100%': { opacity: 1, transform: 'translateX(0) scale(1)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        'ken-burns': { '0%': { transform: 'scale(1.04)' }, '100%': { transform: 'scale(1.14)' } },
        shimmer: { '0%': { backgroundPosition: '-500px 0' }, '100%': { backgroundPosition: '500px 0' } },
      },
      animation: {
        'fade-up': 'fade-up .6s cubic-bezier(.22,1,.36,1) both',
        'fade-in': 'fade-in .5s ease both',
        'slide-in': 'slide-in .7s cubic-bezier(.22,1,.36,1) both',
        marquee: 'marquee 32s linear infinite',
        'ken-burns': 'ken-burns 9s ease-out both',
      },
    },
  },
  plugins: [],
};
