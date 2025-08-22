/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        wave: {
          '0%, 60%, 100%': { transform: 'translateY(0)' },
          '30%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'wave-1': 'wave 1s infinite ease-in-out',
        'wave-2': 'wave 1s infinite ease-in-out 0.15s',
        'wave-3': 'wave 1s infinite ease-in-out 0.3s',
      },
    },
  },
  plugins: [],
};
