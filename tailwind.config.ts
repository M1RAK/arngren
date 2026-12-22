import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-body)", "system-ui", "sans-serif"],
      },
      colors: {
        brand: { DEFAULT: "#ea6a1a", dark: "#d4570d", soft: "#fde8d8" },
        ink: "#1f1a17",
        cream: "#fbf6f0",
        sand: "#f3ebe2",
        line: "#eadfd3",
      },
      boxShadow: {
        card: "0 1px 2px rgba(60,40,20,.06), 0 8px 24px rgba(60,40,20,.06)",
      },
    },
  },
  plugins: [],
};
export default config;
