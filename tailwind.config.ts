import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050608",
        line: "rgba(255,255,255,0.12)",
        mist: "rgba(255,255,255,0.68)",
      },
      boxShadow: {
        glow: "0 24px 90px rgba(0, 186, 255, 0.18)",
        card: "0 18px 70px rgba(0, 0, 0, 0.38)",
      },
      backgroundImage: {
        "fine-grid":
          "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)",
      },
      animation: {
        sheen: "sheen 8s ease-in-out infinite",
        float: "float 9s ease-in-out infinite",
      },
      keyframes: {
        sheen: {
          "0%, 100%": { opacity: "0.55", transform: "translate3d(-2%, 0, 0)" },
          "50%": { opacity: "0.9", transform: "translate3d(2%, -1%, 0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
