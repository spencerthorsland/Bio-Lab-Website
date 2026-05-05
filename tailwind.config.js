/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bio: {
          mint: "#E0F2F1",
          teal: "#B2DFDB",
          green: "#81C784",
          dark: "#2D3748",
        }
      },
      borderRadius: {
        '2xl': '2rem',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
