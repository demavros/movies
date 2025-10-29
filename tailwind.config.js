/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,tx,tsx}", "./components/**/*.{js,jsx,tx,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#030014",
        secondary: '#151312',
        light: {
          100: '#D6C6FF',
          200: '#ABB5DB',
          300: '#9CA4AB',
        },
        accent: "#AB8BFF",
      }
    },
  },
  plugins: [],
};
