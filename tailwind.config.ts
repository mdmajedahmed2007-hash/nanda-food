import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {
    colors: {
      leaf: { DEFAULT:"#14532D", deep:"#0B3520", darker:"#072619", soft:"#1E6B3C", pale:"#E4F0E2", mist:"#F0F6EA" },
      mango: { DEFAULT:"#F59E0B", deep:"#D97706", dark:"#B45309", pale:"#FEF3C7", cream:"#FFFBEB" },
      cream: { DEFAULT:"#FDF8EC", dark:"#F6ECD4", deeper:"#EDDCB4" },
      ink: { DEFAULT:"#1C2A1A", soft:"#4A5A45" },
      berry: { DEFAULT:"#C2185B", deep:"#9D1450", pale:"#FCE4EC" },
    },
    fontFamily: {
      display: ["'Noto Serif Bengali'","serif"],
      sans: ["'Hind Siliguri'","sans-serif"],
    },
    boxShadow: {
      card:"0 14px 34px -16px rgba(11,53,32,.35)",
      lift:"0 26px 50px -20px rgba(11,53,32,.45)",
      soft:"0 8px 24px -10px rgba(11,53,32,.25)",
    },
  }},
  plugins: [],
};
export default config;
