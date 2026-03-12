import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        tm: {
          blue: "#026CDF",
          darkBlue: "#01285E",
          red: "#E60000",
          dark: "#1A1A2E",
          darker: "#0F0F1A",
          light: "#F5F7FA",
          accent: "#00B4D8",
        },
      },
      fontFamily: {
        sans: ["Inter", "Avenir Next", "Helvetica Neue", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
