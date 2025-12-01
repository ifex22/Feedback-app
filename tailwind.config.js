/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6', // A nice blue
        secondary: '#60A5FA',
        accent: '#BFDBFE',
        background: '#F3F4F6',
        text: '#1F2937',
      },
    },
  },
  plugins: [],
}