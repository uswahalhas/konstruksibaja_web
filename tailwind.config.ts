import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#C1272D", dark: "#9E1F24" },
        ink: "#1F2A5C",
        link: "#1A5BA8",
        teal: "#084C61",
        navy: "#173488",
        tentang: "#203A45",
        gelap: "#0F172A",
        judulkartu: "#1E293B",
        tautan: "#046BD2",
      },
      fontFamily: {
        judul: ["var(--font-judul)", "sans-serif"],
        kondensed: ["var(--font-kondensed)", "sans-serif"],
        lato: ["var(--font-lato)", "sans-serif"],
        sistem: ['-apple-system', "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
      },
      maxWidth: { container: "1200px" },
    },
  },
  plugins: [],
};
export default config;