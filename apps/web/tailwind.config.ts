import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        qil: {
          base: "var(--bg-base)",
          elevated: "var(--bg-elevated)",
          card: "var(--card-bg)",
          border: "var(--card-border)",
          "border-hover": "var(--card-hover-border)",
          hairline: "var(--hairline)",
          primary: "var(--text-primary)",
          muted: "var(--text-muted)",
          faint: "var(--text-faint)",
          accent: "var(--accent)",
          "accent-contrast": "var(--accent-contrast)",
          "accent-soft": "var(--accent-soft)",
          "accent-glow": "var(--accent-glow)",
          positive: "var(--positive)",
          "positive-soft": "var(--positive-soft)",
          negative: "var(--negative)",
          "negative-soft": "var(--negative-soft)",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
