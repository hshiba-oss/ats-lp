import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#332c54",
          light: "#4a4270",
        },
        secondary: {
          DEFAULT: "#4e878c",
        },
        accent: {
          DEFAULT: "#65b891",
          light: "#7ec9a4",
        },
        background: {
          DEFAULT: "#f4f4ed",
          dark: "#e8e8df",
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans JP"', "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
