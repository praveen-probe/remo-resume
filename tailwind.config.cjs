/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0b3d91',
        sky: '#60a5fa',
        accent: '#f3f4f6'
      }
    }
  },
  plugins: []
};
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}', './lib/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f9ff',
          100: '#e6f1ff',
          200: '#cfe0ff',
          300: '#a7c7ff',
          400: '#6c9cff',
          500: '#3b74f2',
          600: '#2f5ad1',
          700: '#23459f',
          800: '#203d91',
          900: '#1b306f'
        }
      },
      boxShadow: {
        soft: '0 24px 70px rgba(15, 23, 42, 0.08)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
