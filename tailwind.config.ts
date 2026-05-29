import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#FCFCFC",
        paper: "#F5F5ED",
        ink: {
          max: "#021618",
          900: "#042326",
          800: "#093A3F",
          700: "#0F5958",
          600: "#1D7374",
        },
        brand: {
          DEFAULT: "#1D8D78",
          500: "#1D8D78",
          700: "#107361",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      letterSpacing: {
        "display-xl": "-0.04em",
        "display-l": "-0.035em",
        "display-m": "-0.03em",
        "display-s": "-0.02em",
        eyebrow: "0.16em",
      },
      borderRadius: {
        pill: "999px",
      },
      boxShadow: {
        "hairline-light":
          "inset 0 1px 0 0 rgba(245, 245, 237, 0.06)",
        "card-dark":
          "inset 0 1px 0 0 rgba(245, 245, 237, 0.06), 0 24px 64px -24px rgba(2, 22, 24, 0.7)",
        "card-light":
          "0 1px 0 0 rgba(2, 22, 24, 0.04), 0 24px 64px -24px rgba(2, 22, 24, 0.32)",
        "demo-frame":
          "0 1px 0 0 rgba(245, 245, 237, 0.08), 0 60px 120px -40px rgba(2, 22, 24, 0.9), 0 0 0 1px rgba(245, 245, 237, 0.06)",
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        drift: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        shimmer: "shimmer 1.4s ease-in-out infinite",
        drift: "drift 9s ease-in-out infinite",
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
