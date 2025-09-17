/** @type {import('tailwindcss').Config} */

const nativewind = require("nativewind/preset");
module.exports = {
  content: ["./app/**/*.{js,ts,tsx}", "./components/**/*.{js,ts,tsx}"],
  presets: [nativewind],
  theme: {
    extend: {
      colors: {
        primary: "#00BEC4",
        primaryDark: "#009AA0",

        secondary: "#FF6B6B",
        secondaryDark: "#E55A5A",

        background: "#FAFAFA",
        backgroundDark: "#121212",

        cardBg: "#ffffff",
        cardBgDark: "#1E1E1E",

        text: "#121212",
        textDark: "#FFFFFF",

        highlight: "#C7F464",
        highlightDark: "#A5D850",
      },
    },
  },
  darkMode: "media",
  plugins: [],
};
