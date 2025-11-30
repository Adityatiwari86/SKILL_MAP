/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'orange-accent': '#F36A4A',
        'blue-accent': '#3B82F6',
        'teal-accent': '#14B8A6',
        'purple-accent': '#8B5CF6',
      },
      borderRadius: {
        '24px': '24px',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
