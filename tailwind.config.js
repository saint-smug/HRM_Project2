/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef5ff',
          100: '#d8e8ff',
          500: '#2454a6',
          700: '#173a74',
          800: '#102b59',
          900: '#071a33'
        },
        steel: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          500: '#64748b',
          700: '#334155',
          900: '#0f172a'
        },
        signal: {
          500: '#17a2a4',
          600: '#0f8487'
        }
      },
      boxShadow: {
        card: '0 18px 50px rgba(15, 23, 42, 0.08)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif']
      }
    }
  },
  plugins: []
};
