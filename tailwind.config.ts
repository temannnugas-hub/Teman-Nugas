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
        obsidian: {
          950: "#07080A",
          900: "#0B0C0E",
          850: "#101216",
          800: "#15181E",
          700: "#1E222B",
        },
        tn: {
          blue: "#5CA6E6",
          lilac: "#C984CE",
          mint: "#4AC9AC",
          cream: "#E8E2A6",
        },
      },
      fontFamily: {
        display: ["var(--font-oswald)", "sans-serif"],
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-jakarta)", "sans-serif"],
      },
      backgroundImage: {
        "tn-gradient":
          "linear-gradient(135deg, #5CA6E6 0%, #C984CE 35%, #4AC9AC 70%, #E8E2A6 100%)",
        "tn-radial-mist":
          "radial-gradient(ellipse at 50% 0%, rgba(92, 166, 230, 0.16) 0%, rgba(201, 132, 206, 0.08) 35%, rgba(11, 12, 14, 0) 72%)",
      },
      boxShadow: {
        "tn-glow-blue": "0 0 40px -10px rgba(92, 166, 230, 0.35)",
        "tn-glow-lilac": "0 0 40px -10px rgba(201, 132, 206, 0.35)",
        "tn-glow-mint": "0 0 40px -10px rgba(74, 201, 172, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
