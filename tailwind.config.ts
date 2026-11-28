import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FFFFFF",
        foreground: "#000000",
        surface: "#F7F7F5",
        muted: {
          DEFAULT: "#666666", // WCAG 2.2 AA compliant contrast on white
          light: "#777777",
        },
        border: "#E7E7E7",
      },
      fontFamily: {
        heading: ["var(--font-josefin)", "sans-serif"],
        body: ["var(--font-montserrat)", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.25em",
        tracked: "0.2em",
      },
      borderRadius: {
        none: "0px",
        sm: "2px",
        DEFAULT: "2px",
      },
      borderWidth: {
        hairline: "1px",
      },
    },
  },
  plugins: [],
};

export default config;
