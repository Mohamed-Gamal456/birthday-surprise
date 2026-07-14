/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // === Act I — Blush chapter (hero, greeting cards) ===
        blush: {
          50: "#FFF6F4",
          100: "#FFE9EC",
          200: "#FFD3DA",
          300: "#FFB0C0",
          400: "#FF87A0",
          500: "#FF6285",
          600: "#F5416C",
        },
        plum: {
          400: "#6E4159",
          500: "#4A2A3D",
          600: "#2D1B2E",
          700: "#1E1220",
        },
        cream: "#FFF9F3",
        gold: {
          300: "#F2D28A",
          400: "#E8B94A",
          500: "#C9962E",
        },
        // === Act II — Ember chapter (love letter scene) ===
        ember: {
          100: "#F7B9A8",
          300: "#E4593F",
          500: "#B3121C",
          600: "#8A0E17",
          700: "#5C0A10",
          900: "#2E0507",
        },
        parchment: "#FBF1DD",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        script: ["var(--font-script)", "cursive"],
        body: ["var(--font-body)", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-22px) rotate(3deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-14px) translateX(8px)" },
        },
        drift: {
          "0%": { transform: "translateY(0) translateX(0) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "100%": { transform: "translateY(-120vh) translateX(40px) rotate(360deg)", opacity: "0" },
        },
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "14%": { transform: "scale(1.12)" },
          "28%": { transform: "scale(1)" },
          "42%": { transform: "scale(1.08)" },
          "70%": { transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        floatSlow: "floatSlow 8s ease-in-out infinite",
        drift: "drift 9s linear infinite",
        heartbeat: "heartbeat 1.4s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
      boxShadow: {
        soft: "0 20px 60px -15px rgba(45, 27, 46, 0.25)",
        card: "0 10px 40px -10px rgba(45, 27, 46, 0.18)",
        glow: "0 0 60px rgba(232, 185, 74, 0.35)",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
