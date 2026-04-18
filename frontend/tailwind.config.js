/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#05070B",
          900: "#0B0F17",
          800: "#111725",
          700: "#1A2234",
          600: "#243049",
          500: "#3B4A6B",
        },
        accent: {
          DEFAULT: "#22D3EE",
          soft: "#0891B2",
          glow: "#67E8F9",
        },
        ink: {
          DEFAULT: "#E2E8F0",
          muted: "#94A3B8",
          dim: "#64748B",
        },
      },
      fontFamily: {
        sans: ["'IBM Plex Sans'", "Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(34,211,238,0.25), 0 0 30px -5px rgba(34,211,238,0.2)",
      },
    },
  },
  plugins: [],
};
