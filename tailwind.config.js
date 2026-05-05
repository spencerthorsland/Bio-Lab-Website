/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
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
          blue: "#5E8CFF",
          coral: "#F9735B",
          amber: "#F4B942",
          ink: "#111827",
          paper: "#F7FAF8",
          dark: "#2D3748",
        }
      },
      borderRadius: {
        '2xl': '0.5rem',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
