/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundColor: {
        blue: "#074BEE",
        hero_black: "#16161C",
        green: "#00FF54",
        light_teal: "#D4FFE2",
        light_blue: "#ECF8F9",
      },
      colors: {
        black: "#232536",
        green: "#00FF54",
        p_black: "#5D5F6D",
        blue: "#444CFC",
      },
      screens: {
        xxl: "1160px",
        xs: "411px",
        xxs: "380px",
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        krona: ["Krona One", "sans-serif"],
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".no-scrollbar::-webkit-scrollbar": {
          display: "none",
        },
        ".no-scrollbar": {
          "-ms-overflow-style": "none" ,
          "scrollbar-width": "none" 
        },
      });
    },
  ],
};
