/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#080B12',
          secondary: '#0D1117',
        },
        accent: {
          primary: '#00D4FF',
          secondary: '#7B61FF',
          glow: 'rgba(0, 212, 255, 0.15)',
        },
        text: {
          primary: '#F0F4FF',
          secondary: '#8892A4',
          muted: '#4A5568',
        },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #00D4FF 0%, #7B61FF 100%)',
        'gradient-card': 'linear-gradient(145deg, rgba(0,212,255,0.05), rgba(123,97,255,0.05))',
      },
      animation: {
        'shimmer': 'shimmer 3s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
