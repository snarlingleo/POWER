/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        oled: '#000000',
        surface: '#0D0D0F',
        card: '#16161A',
        border: '#26262C',
        accent: '#10B981', // Émeraude haute visibilité
        warning: '#F59E0B',
        danger: '#EF4444'
      },
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)'
      }
    }
  },
  plugins: []
};
