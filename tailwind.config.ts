import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          DEFAULT: "#0066FF",
          light: "#3385FF",
          dark: "#0044CC",
        },
        navy: {
          DEFAULT: "#040D1F",
          mid: "#081428",
        },
        gunmetal: {
          DEFAULT: "#1A1F2E",
          2: "#252A3A",
        },
        cyan: {
          aim: "#00E5FF",
        },
        violet: {
          aim: "#7B2FFF",
        },
        orange: {
          aim: "#FF6B1A",
        },
      },
      fontFamily: {
        sans: ["Space Grotesk", "Inter", "sans-serif"],
        heading: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "grid-pattern": "linear-gradient(rgba(0,102,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,102,255,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid": "60px 60px",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        "glow-dot": "glow-dot 2s ease-in-out infinite",
        "scroll-line": "scroll-anim 2s ease-in-out infinite",
        "hero-glow": "hero-glow-pulse 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.7)" },
        },
        "glow-dot": {
          "0%, 100%": { boxShadow: "0 0 12px #FF6B1A, 0 0 24px rgba(255,107,26,0.5)" },
          "50%": { boxShadow: "0 0 20px #FF6B1A, 0 0 40px rgba(255,107,26,0.7)" },
        },
        "scroll-anim": {
          "0%": { opacity: "0", transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { opacity: "1", transform: "scaleY(1)" },
          "100%": { opacity: "0", transform: "scaleY(0)", transformOrigin: "bottom" },
        },
        "hero-glow-pulse": {
          "0%, 100%": { opacity: "0.7", transform: "translateX(-50%) scale(1)" },
          "50%": { opacity: "1", transform: "translateX(-50%) scale(1.1)" },
        },
      },
      boxShadow: {
        "blue-glow": "0 0 40px rgba(0,102,255,0.4)",
        "blue-glow-lg": "0 0 80px rgba(0,102,255,0.3)",
        "cyan-glow": "0 0 30px rgba(0,229,255,0.3)",
      },
      backdropBlur: {
        xs: "4px",
      },
    },
  },
  plugins: [],
};

export default config;
