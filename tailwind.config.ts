import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        "ink-soft": "#0b0b0c",
        panel: "rgba(255,255,255,0.045)",
        line: "rgba(255,255,255,0.09)",
        bone: "#F3F1EA",
        mute: "#8C8A85",
        amber: {
          DEFAULT: "#E7B457",
          soft: "#F2D08A",
          deep: "#B8842E",
        },
        rust: "#D65F3C",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      letterSpacing: {
        tightest2: "-0.045em",
        widest2: "0.28em",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0) rotate(0deg)" },
          "50%": { transform: "translate3d(0,-14px,0) rotate(0.4deg)" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0,0)" },
          "10%": { transform: "translate(-2%,-3%)" },
          "20%": { transform: "translate(-4%,2%)" },
          "30%": { transform: "translate(2%,-4%)" },
          "40%": { transform: "translate(-2%,5%)" },
          "50%": { transform: "translate(-4%,2%)" },
          "60%": { transform: "translate(3%,0)" },
          "70%": { transform: "translate(0,3%)" },
          "80%": { transform: "translate(-3%,0)" },
          "90%": { transform: "translate(2%,2%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        drift: "drift 9s ease-in-out infinite",
        grain: "grain 1s steps(6) infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
