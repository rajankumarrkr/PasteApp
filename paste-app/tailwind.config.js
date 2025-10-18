 /** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'paste-dark': '#1a1b1e',
        'paste-card': '#25262b',
        'paste-border': '#2c2d32',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}