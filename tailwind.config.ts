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
        surface: "var(--surface)",
        'on-surface': "var(--on-surface)",
        'surface-variant': "var(--surface-variant)",
        'on-surface-variant': "var(--on-surface-variant)",
        'surface-container': "var(--surface-container)",
        'surface-container-low': "var(--surface-container-low)",
        'surface-container-highest': "var(--surface-container-highest)",
        
        primary: "var(--primary)",
        'on-primary': "var(--on-primary)",
        'primary-container': "var(--primary-container)",
        'on-primary-container': "var(--on-primary-container)",
        
        secondary: "var(--secondary)",
        'on-secondary': "var(--on-secondary)",
        
        tertiary: "var(--tertiary)",
        
        outline: "var(--outline)",
        'outline-variant': "var(--outline-variant)",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
