import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        parchment: "#F3EAD8",
        cream: "#F8F2E3",
        sand: "#EAE0C8",
        honey: "#D99A3D",
        amber: "#B97A28",
        terracotta: "#BE5C33",
        ruby: "#A8434B",
        olive: "#6E6A4E",
        espresso: "#33291D",
        ink: "#2B2214",
      },
      letterSpacing: {
        eyebrow: "0.28em",
        wide2: "0.18em",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
