import type { Config } from "tailwindcss";

// TODO hari 1-3: ganti warna & font dengan hasil audit CSS website referensi
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#1f3a5f", dark: "#14263f", accent: "#f59e0b" },
      },
      maxWidth: { container: "1200px" },
    },
  },
  plugins: [],
};
export default config;
