/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#8C9C8A",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#D4AF37",
          foreground: "#2C302B",
        },
        background: "#FDFBF7",
        surface: "#F4F1EB",
        text: {
          main: "#2C302B",
          muted: "#6C756B"
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
