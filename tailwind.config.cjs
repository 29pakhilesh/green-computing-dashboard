/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif"
        ]
      },
      colors: {
        surface: {
          DEFAULT: "#030712",
          raised: "#0a0f1a",
          card: "#0d1321"
        },
        brand: {
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d"
        },
        accent: {
          cyan: "#22d3ee",
          emerald: "#34d399"
        }
      },
      boxShadow: {
        glow: "0 0 60px -12px rgba(34, 197, 94, 0.25)",
        "glow-sm": "0 0 30px -8px rgba(34, 197, 94, 0.2)",
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 4px 24px -4px rgba(0,0,0,0.5)",
        "card-hover":
          "0 1px 0 0 rgba(255,255,255,0.06) inset, 0 8px 32px -4px rgba(0,0,0,0.6), 0 0 0 1px rgba(34,197,94,0.08)"
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(34,197,94,0.15), transparent)"
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        shimmer: "shimmer 2.5s ease-in-out infinite"
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        shimmer: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" }
        }
      }
    }
  },
  plugins: []
};
