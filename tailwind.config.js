/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        bg: '#F9F7F4',
        surface: '#FFFFFF',
        navy: '#1C2B35',
        sage: '#6B8F71',
        cream: '#F5EFE6',
        camel: '#BEB2A2',
        muted: '#8A9BA8',
        border: '#E8E2DA',
        danger: '#D95B5B',
      },
      borderRadius: {
        bubble: '1.25rem',
        'bubble-lg': '1.75rem',
      },
    },
  },
  plugins: [],
};
