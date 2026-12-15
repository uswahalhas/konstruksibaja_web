import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#C1272D", dark: "#9E1F24" },
        ink: "#1F2A5C",
        link: "#1A5BA8",
      },
      maxWidth: { container: "1200px" },
    },
  },
  plugins: [],
};
export default config;