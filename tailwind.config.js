/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e8ebf5',
          100: '#c2c9e5',
          200: '#9ba7d5',
          300: '#7485c5',
          400: '#4d63b5',
          500: '#0B1B4F',
          600: '#091648',
          700: '#071241',
          800: '#050e3a',
          900: '#030a33',
        },
        accent: {
          50: '#e8f0ff',
          100: '#c2d9ff',
          200: '#9bc2ff',
          300: '#74abff',
          400: '#4d94ff',
          500: '#1e3a8a',
          600: '#172f6e',
          700: '#102453',
          800: '#0a1937',
          900: '#050e1c',
        },
        neutral: {
          50: '#F3F4F6',
          100: '#e5e7eb',
          200: '#d1d5db',
          300: '#9ca3af',
          400: '#6b7280',
          500: '#4b5563',
          600: '#374151',
          700: '#1f2937',
          800: '#111827',
          900: '#030712',
        },
        text: {
          DEFAULT: '#1F1F1F',
          light: '#4b5563',
          lighter: '#6b7280',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      animation: {
        'gradient': 'gradient 15s ease infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.6s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': '0% 50%'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': '100% 50%'
          }
        },
        shimmer: {
          '0%': {
            'background-position': '-1000px 0'
          },
          '100%': {
            'background-position': '1000px 0'
          }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          'from': {
            'box-shadow': '0 0 20px rgba(30, 58, 138, 0.5)',
          },
          'to': {
            'box-shadow': '0 0 30px rgba(23, 47, 110, 0.8)',
          }
        },
        slideUp: {
          'from': {
            opacity: '0',
            transform: 'translateY(30px)'
          },
          'to': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' }
        },
        scaleIn: {
          'from': {
            opacity: '0',
            transform: 'scale(0.9)'
          },
          'to': {
            opacity: '1',
            transform: 'scale(1)'
          }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh': 'radial-gradient(at 40% 20%, hsla(145,50%,45%,0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(145,55%,50%,0.3) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(0,0%,95%,0.5) 0px, transparent 50%), radial-gradient(at 80% 50%, hsla(145,45%,55%,0.3) 0px, transparent 50%), radial-gradient(at 0% 100%, hsla(145,50%,60%,0.3) 0px, transparent 50%), radial-gradient(at 80% 100%, hsla(220,25%,25%,0.2) 0px, transparent 50%), radial-gradient(at 0% 0%, hsla(145,52%,48%,0.3) 0px, transparent 50%)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
