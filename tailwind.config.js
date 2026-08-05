/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#08080a",
          soft: "#0e0e12",
          surface: "#131318",
          raised: "#191921",
          border: "#242430",
        },
        ember: {
          50: "#fff4ed",
          200: "#ffd9b3",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
        },
        muted: {
          DEFAULT: "#9c9ca8",
          soft: "#6c6c78",
        },
      },
      fontFamily: {
        display: ["Cairo", "Tajawal", "sans-serif"],
        body: ["Tajawal", "Cairo", "sans-serif"],
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(to bottom, rgba(249,115,22,0.06), transparent 60%)," +
          "repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 64px)," +
          "repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 64px)",
      },
      boxShadow: {
        ember: "0 0 0 1px rgba(249,115,22,0.25), 0 8px 30px -8px rgba(249,115,22,0.35)",
      },
    },
  },
  plugins: [],
};
