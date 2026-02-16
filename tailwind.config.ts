import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#C6A75E",
          dark: "#A88A3C",
        },
      },
    },
  },
  plugins: [],
};

export default config;