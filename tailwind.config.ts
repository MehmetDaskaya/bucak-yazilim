import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#EFEEEA",
        ink: "#111111",
        muted: "#5F5F5A",
        rule: "rgba(17,17,17,0.16)",
        wa: "#1A9E50",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { site: "88rem" },
      letterSpacing: { tightest: "-0.045em" },
    },
  },
  plugins: [],
};
export default config;
