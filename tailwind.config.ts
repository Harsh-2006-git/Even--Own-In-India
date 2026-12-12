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
        oi: {
          forest: "#192722",
          terracotta: "#CF4935",
          orange: "#E96832",
          cream: "#F5F2EB",
          white: "#FFFFFF",
          muted: "#68736D",
          ink: "#202824",
          "ink-soft": "#3F4943",
          stone: "#E8E4DB",
          border: "#D8D5CC",
          mist: "#F9F8F4",
          saffron: "#F28C28",
          "india-green": "#16834A",
        },
      },
      fontFamily: {
        display: ["var(--font-manrope)", "Manrope", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        editorial: ["Georgia", "Cambria", "Times New Roman", "serif"],
      },
      borderRadius: {
        pill: "999px",
      },
      maxWidth: {
        container: "1320px",
        wide: "1440px",
        reading: "720px",
        heroText: "760px",
      },
      lineHeight: {
        tightest: "0.98",
        hero: "1.02",
      },
      letterSpacing: {
        hero: "-0.055em",
        page: "-0.045em",
        section: "-0.035em",
        eyebrow: "0.12em",
      },
    },
  },
  plugins: [],
};

export default config;
