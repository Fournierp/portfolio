module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      screens: {
        xs: '480px',
      },
      colors: {
        brand: {
          navy: '#091540',
          blue: '#1b2cc1',
          indigo: '#3d518c',
          periwinkle: '#7692ff',
          sky: '#abd2fa',
        },
      },
    },
  },
  plugins: [],
};
