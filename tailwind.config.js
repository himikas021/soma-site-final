/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "'Hiragino Kaku Gothic ProN'",
          "'ヒラギノ角ゴ ProN W3'",
          "'Hiragino Sans'",
          "sans-serif",
        ],
      },
      colors: {
        soma: {
          yellow: "#FBFF8C",
          blue: "#407FEB",
          teal: "#62C9C8",
          sky: "#67C1E3",
          mist: "#F5FBFC",
        },
      },
      borderRadius: { card: "24px" },
      boxShadow: {
        soft: "0 20px 50px 0 rgba(0,0,0,0.04)",
      },
    },
  },
  plugins: [],
};
