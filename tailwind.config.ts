import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
        heading: ["var(--font-heading-active)", "var(--font-sans)", ...fontFamily.sans],
        pixel: ["var(--font-pixel)", "var(--font-sans)", ...fontFamily.sans],
        silkscreen: ["var(--font-silkscreen)", "var(--font-mono)", ...fontFamily.mono],
        mono: ["var(--font-mono)", ...fontFamily.mono],
        hand: ["var(--font-caveat)", "cursive"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sakura: {
          50: "#fff5f8",
          100: "#ffe6ef",
          200: "#ffcade",
          300: "#f8a3c2",
          400: "#ee74a2",
          500: "#da4d84",
          600: "#b8356b",
          900: "#4c1b30",
        },
        emeraldmc: {
          300: "#7ee87d",
          400: "#58c958",
          500: "#3f9d3a",
          600: "#2e752a",
          700: "#21551e",
        },
        campfire: {
          300: "#ffd27a",
          400: "#f7a83e",
          500: "#e07b24",
          600: "#b85518",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 1px)",
        sm: "var(--radius-sm)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "mc-bob": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-4px)" },
        },
        "mc-splash": {
          "0%, 100%": { transform: "rotate(-6deg) scale(1)" },
          "50%": { transform: "rotate(-6deg) scale(1.06)" },
        },
        "mc-sway": {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        "mc-note": {
          "0%": { transform: "translateY(0) translateX(0) scale(0.8)", opacity: "0" },
          "25%": { opacity: "1" },
          "100%": { transform: "translateY(-22px) translateX(6px) scale(1.1)", opacity: "0" },
        },
        "mc-twinkle": {
          "0%, 100%": { opacity: "0.25", transform: "scale(1)" },
          "50%": { opacity: "0.95", transform: "scale(1.25)" },
        },
        "mc-cloud": {
          "0%": { transform: "translateX(-12vw)" },
          "100%": { transform: "translateX(112vw)" },
        },
        "mc-aurora": {
          "0%, 100%": { transform: "translateX(-4%) translateY(0) skewX(-6deg)", opacity: "0.42" },
          "50%": { transform: "translateX(4%) translateY(10px) skewX(4deg)", opacity: "0.62" },
        },
        "mc-spin-disc": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "slide-up-fade": {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: "float 4s ease-in-out infinite",
        "mc-bob": "mc-bob 2.8s steps(6, end) infinite",
        "mc-splash": "mc-splash 1.15s ease-in-out infinite",
        "mc-sway": "mc-sway 4.2s ease-in-out infinite",
        "mc-note": "mc-note 1.8s ease-out infinite",
        "mc-twinkle": "mc-twinkle 3.4s ease-in-out infinite",
        "mc-cloud": "mc-cloud 64s linear infinite",
        "mc-aurora": "mc-aurora 14s ease-in-out infinite",
        "mc-spin-disc": "mc-spin-disc 4s linear infinite",
        "slide-up-fade": "slide-up-fade 0.36s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;

export default config;
