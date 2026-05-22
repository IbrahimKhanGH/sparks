/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        electric: "#2D9CFF",
        sky2: "#7EDCFF",
        comic: "#FFC928",
        ink: "#111111",
        sparkred: "#E7362E",
      },
      fontFamily: {
        display: ['"Luckiest Guy"', "cursive"],
        comic: ['"Bangers"', "cursive"],
        body: ['"Nunito"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        comic: "6px 6px 0 #111111",
        "comic-sm": "4px 4px 0 #111111",
        "comic-lg": "10px 10px 0 #111111",
        "comic-white": "6px 6px 0 #ffffff, 6px 6px 0 1px #111111",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        pop: {
          "0%": { transform: "scale(0.8)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        spinslow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        marquee: "marquee 22s linear infinite",
        "marquee-fast": "marquee 14s linear infinite",
        bob: "bob 3s ease-in-out infinite",
        wiggle: "wiggle 2.5s ease-in-out infinite",
        pop: "pop 0.35s ease-out both",
        spinslow: "spinslow 40s linear infinite",
      },
    },
  },
  plugins: [],
};
