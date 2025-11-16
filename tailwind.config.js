/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        "ki-gold": "#f9d423",
        "ki-crimson": "#d4145a",
        "sky-electric": "#12fff7"
      },
      fontFamily: {
        battle: ["'Rajdhani'", "sans-serif"]
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.05), rgba(0,0,0,0.25))"
      },
      animation: {
        "energy-pulse": "energy-pulse 2.2s infinite ease-in-out",
        "slash-burst": "slash-burst 3s infinite linear",
        "camera-shake": "camera-shake 0.18s infinite"
      },
      keyframes: {
        "energy-pulse": {
          "0%, 100%": { transform: "scale(1)", filter: "brightness(1)" },
          "40%": { transform: "scale(1.04)", filter: "brightness(1.25)" },
          "70%": { transform: "scale(0.98)", filter: "brightness(0.85)" }
        },
        "slash-burst": {
          "0%": { transform: "translateX(-120%) skewX(-12deg)", opacity: "0" },
          "30%": { transform: "translateX(0) skewX(-3deg)", opacity: "1" },
          "55%": { transform: "translateX(20%) skewX(5deg)", opacity: "0.6" },
          "100%": { transform: "translateX(120%) skewX(18deg)", opacity: "0" }
        },
        "camera-shake": {
          "0%": { transform: "translate(0, 0)" },
          "25%": { transform: "translate(-2px, 1px)" },
          "50%": { transform: "translate(2px, -1px)" },
          "75%": { transform: "translate(-1px, -2px)" },
          "100%": { transform: "translate(1px, 2px)" }
        }
      }
    }
  },
  plugins: []
};
