import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        page: "#111412",
        paper: "#f1f0e9",
        muted: "#a4aaa4",
        accent: "#86c7b4",
      },
      fontFamily: {
        sans: ["IBM Plex Sans Variable", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
