/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: "#0a0f1a",
          900: "#0f172a",
          850: "#172033",
          800: "#1e293b"
        },
        gold: {
          50: "#fffaf0",
          100: "#fdf3d4",
          200: "#fce6a3",
          300: "#f9d36e",
          400: "#f5c044",
          500: "#e0a92e",
          600: "#b8881f",
          700: "#8c6516",
          800: "#5e4310"
        },
        cream: {
          DEFAULT: "#fbf8f3",
          50: "#fdfbf6"
        }
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
        display: ["Montserrat", "Plus Jakarta Sans", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(245,192,68,0.25), 0 8px 32px -4px rgba(245,192,68,0.15)",
        card: "0 4px 24px -8px rgba(0,0,0,0.5)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        "pulse-soft": {
          "0%,100%": { transform: "scale(1)", boxShadow: "0 0 0 0 rgba(37,211,102,0.6)" },
          "50%": { transform: "scale(1.05)", boxShadow: "0 0 0 14px rgba(37,211,102,0)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "pulse-soft": "pulse-soft 2.5s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite"
      }
    }
  },
  plugins: []
};