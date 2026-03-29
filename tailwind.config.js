/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pearl: "#fbf7f1",
        sand: "#efe5d8",
        clay: "#d2b492",
        bronze: "#9e6d46",
        ink: "#1b1612",
        moss: "#5f6a5a",
        smoke: "#5c5148",
      },
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
        serif: ["Cormorant Garamond", "serif"],
        mono: ["Space Grotesk", "sans-serif"],
      },
      boxShadow: {
        showroom: "0 30px 90px rgba(33, 22, 14, 0.12)",
        float: "0 24px 60px rgba(33, 22, 14, 0.18)",
      }
    },
  },
  plugins: [],
}
