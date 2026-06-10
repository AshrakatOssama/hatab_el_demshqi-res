/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17110D',
        charcoal: '#2A211B',
        saffron: '#F59E0B',
        copper: '#B45309',
        olive: '#6B5B45',
        pearl: '#FFF7E8',
        mist: '#F7E7D0',
        flame: '#E53920',
        ember: '#FF6A1A',
        wood: '#8A4D24',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(18, 16, 14, 0.12)',
      },
    },
  },
  plugins: [],
};
