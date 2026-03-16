import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0F172A",
        steel: "#3B82F6",
        cyan: "#22D3EE",
        shell: "#F8FAFC",
        line: "#E5E7EB",
        warning: "#F59E0B",
        danger: "#EF4444",
        success: "#10B981"
      },
      boxShadow: {
        panel: "0 18px 50px rgba(15, 23, 42, 0.08)"
      },
      backgroundImage: {
        "security-grid":
          "linear-gradient(rgba(15,23,42,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.03) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
