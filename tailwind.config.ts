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
        background: "#050505",
        surface: {
          DEFAULT: "#0C0C0E",
          hover: "#141418",
          glass: "rgba(18, 18, 22, 0.65)",
          glassHover: "rgba(28, 28, 35, 0.8)",
          glassActive: "rgba(35, 35, 45, 0.9)",
        },
        border: {
          DEFAULT: "rgba(255, 255, 255, 0.08)",
          bright: "rgba(255, 255, 255, 0.2)",
          glass: "rgba(255, 255, 255, 0.12)",
        },
        yevia: {
          white: "#FFFFFF",
          black: "#050505",
          gray: {
            100: "#F4F4F6",
            200: "#E2E2E8",
            300: "#C4C4CF",
            400: "#8E8E9B",
            500: "#636370",
            600: "#3F3F48",
            700: "#27272D",
            800: "#18181C",
            900: "#0D0D0F",
          },
          gold: "#F59E0B",
          emerald: "#10B981",
          sky: "#0EA5E9",
          violet: "#8B5CF6",
          rose: "#F43F5E",
        },
      },
      backdropBlur: {
        xs: "2px",
        glass: "16px",
        heavy: "24px",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.45)",
        glassGlow: "0 0 25px rgba(255, 255, 255, 0.08)",
        glassCard: "inset 0 1px 1px 0 rgba(255, 255, 255, 0.1), 0 10px 30px -10px rgba(0, 0, 0, 0.5)",
      },
      animation: {
        "shimmer": "shimmer 2.5s infinite linear",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
