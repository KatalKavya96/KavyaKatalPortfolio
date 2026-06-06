import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#070912",
        panel: "#111827",
        mist: "#D8F3FF",
        acid: "#B6FF6D",
        coral: "#FF7A90",
        aqua: "#60EFFF"
      },
      boxShadow: {
        glow: "0 0 40px rgba(96, 239, 255, 0.18)",
        "glow-coral": "0 0 34px rgba(255, 122, 144, 0.18)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
