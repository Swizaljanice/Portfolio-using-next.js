/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        pinkSoft: "#fff1f5",
        pinkLight: "#ffd6e8",
        pinkButton: "#f7a1c4",
        pinkDark: "#8b3a62",
      },
      keyframes: {
    slideUp: {
    "0%": { transform: "translateY(40px)", opacity: "0" },
    "100%": { transform: "translateY(0)", opacity: "1" },
  },
  homeFade: {
    "0%": { opacity: "0" },
    "100%": { opacity: "1" },
  },
  floatSlow: {
    "0%, 100%": { transform: "translateY(0)" },
    "50%": { transform: "translateY(-25px)" },
  },
  },
  animation: {
    slideUp: "slideUp 0.7s ease-out forwards",
  homeFade: "homeFade 0.8s ease-out",
  floatSlow: "floatSlow 10s ease-in-out infinite",
  },
    },
  },
  plugins: [],
};
