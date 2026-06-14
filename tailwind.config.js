/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#42C48B',
          dark: '#2FAE78',
          navy: '#0B1725',
          navyLight: '#112236',
          navyMid: '#0F1E30',
        },
        surface: {
          light: '#F8FAFC',
          card: '#111827',
        }
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Montserrat', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #42C48B, #2FAE78)',
        'hero-gradient': 'radial-gradient(ellipse at 30% 50%, rgba(66,196,139,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(47,174,120,0.1) 0%, transparent 50%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
        'marquee2': 'marquee2 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        marquee2: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
      boxShadow: {
        'brand': '0 0 30px rgba(66,196,139,0.3)',
        'brand-lg': '0 0 60px rgba(66,196,139,0.2)',
        'glass': '0 8px 32px rgba(0,0,0,0.3)',
      }
    },
  },
  plugins: [],
}
