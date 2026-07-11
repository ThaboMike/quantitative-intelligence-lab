import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        qil: {
          base: "#0a0e1a",
          glass: "rgba(255,255,255,0.05)",
          border: "rgba(255,255,255,0.12)",
          teal: "#2dd4bf",
          purple: "#a78bfa",
          blue: "#60a5fa",
          muted: "#94a3b8",
          primary: "#f1f5f9",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      backdropBlur: {
        glass: "12px",
      },
    },
  },
  plugins: [],
};

export default config;
