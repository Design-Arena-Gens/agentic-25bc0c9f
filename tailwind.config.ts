import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
    "./content/**/*.{md,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
        display: ["var(--font-lexend)", "ui-sans-serif", "system-ui"]
      },
      colors: {
        midnight: "#0f172a",
        lavender: "#c7d2fe",
        accent: "#38bdf8"
      },
      boxShadow: {
        glow: "0 0 40px rgba(59, 130, 246, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
