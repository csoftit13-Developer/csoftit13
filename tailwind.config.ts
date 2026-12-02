import type { Config } from "tailwindcss";

const config: Config = {
  // STRICT LIGHT THEME ONLY — darkMode intentionally disabled
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#FFFFFF",
          surface: "#F4F7FA",
          soft: "#EFF6FF",
          card: "#FFFFFF",
          ink: "#0B1F3A",
          muted: "#64748B",
          blue: "#2563EB",
          blueHover: "#1D4ED8",
          cyan: "#00D4FF",
          border: "#E2E8F0",
          admin: "#F8FAFC",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-space-grotesk)", "var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(11, 31, 58, 0.05), 0 10px 25px -5px rgba(11, 31, 58, 0.04)",
        cardHover: "0 12px 32px -8px rgba(37, 99, 235, 0.14), 0 4px 12px -2px rgba(11, 31, 58, 0.06)",
        header: "0 1px 0 #E2E8F0, 0 4px 20px rgba(11, 31, 58, 0.03)",
      },
    },
  },
  plugins: [],
};

export default config;
