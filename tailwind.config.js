/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        moss: '#2f855a',
        pine: '#1f5134',
        sky: '#38bdf8',
        earth: '#6b4226'
      },
      boxShadow: {
        soft: '0 18px 30px rgba(15, 23, 42, 0.25)'
      },
      backgroundImage: {
        'forest-grad': 'linear-gradient(135deg, rgba(46, 96, 64, 0.8), rgba(66, 123, 91, 0.8))'
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
};
