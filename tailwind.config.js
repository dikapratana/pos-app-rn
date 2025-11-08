// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  // PENTING: Konten harus mencakup folder 'app' dan 'components'
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",        // ✅ covers (auth), (app), etc.
    "./components/**/*.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}