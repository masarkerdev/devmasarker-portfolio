import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#07060b",
        surface: "#0f0d17",
        line: "rgba(255,255,255,0.08)",
        fg: "#ecebf3",
        muted: "#8b8898",
        accent: { DEFAULT: "#8b5cf6", 2: "#a78bfa", 3: "#c4b5fd", deep: "#5b21b6" },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "'Hind Siliguri'", "sans-serif"],
        sans: ["Inter", "'Hind Siliguri'", "sans-serif"],
        bn: ["'Hind Siliguri'", "sans-serif"],
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "marquee-rev": { from: { transform: "translateX(-50%)" }, to: { transform: "translateX(0)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-18px)" } },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        "marquee-rev": "marquee-rev 35s linear infinite",
        "marquee-slow": "marquee 60s linear infinite",
        float: "float 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
