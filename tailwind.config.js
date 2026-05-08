/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      colors: {
        // Warm Luxury Palette - Matching MURRYIE'S Pieces Logo
        ivory: {
          50: '#fefefe',
          100: '#fefcf8',
          200: '#fdf8f0',
          300: '#fbf2e8',
          400: '#f8ebe0',
          500: '#f5e4d8',
          600: '#e8d4c4',
          700: '#d4c0a8',
          800: '#b8a188',
          900: '#9a8468',
        },
        beige: {
          50: '#fdfcfa',
          100: '#f9f6f1',
          200: '#f3ede3',
          300: '#ebe1d5',
          400: '#e3d5c7',
          500: '#d9c7b5',
          600: '#c9b39d',
          700: '#b39a81',
          800: '#9a8268',
          900: '#7d6a54',
        },
        champagne: {
          50: '#fefdfb',
          100: '#fef7e7',
          200: '#fdecc4',
          300: '#fbdc96',
          400: '#f8c866',
          500: '#f5b041',
          600: '#e8952a',
          700: '#c17424',
          800: '#9a5c24',
          900: '#7c4a22',
        },
        'soft-gold': {
          50: '#fefcf5',
          100: '#fdf6e3',
          200: '#faedc7',
          300: '#f5dfa0',
          400: '#efc96b',
          500: '#d2b48c',
          600: '#c19a6b',
          700: '#a67c52',
          800: '#8b6f47',
          900: '#6f5b3a',
        },
        mocha: {
          50: '#f8f6f4',
          100: '#ede8e3',
          200: '#ddd4ca',
          300: '#c9baab',
          400: '#b39d88',
          500: '#a08264',
          600: '#8b6f52',
          700: '#725a43',
          800: '#5e4a38',
          900: '#4d3d2f',
        },
        'dark-brown': {
          50: '#f5f3f2',
          100: '#e6e2df',
          200: '#cfc6bf',
          300: '#b3a599',
          400: '#968375',
          500: '#7d6a5d',
          600: '#6b5a4f',
          700: '#584a41',
          800: '#4a3e37',
          900: '#3d342f',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
        elegant: ['Cormorant Garamond', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'shimmer': 'shimmer 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'float-soft': 'floatSoft 6s ease-in-out infinite',
        'glow-soft': 'glowSoft 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        floatSoft: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glowSoft: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}