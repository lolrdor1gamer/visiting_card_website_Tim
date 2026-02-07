import type { Config } from "tailwindcss";

/**
 * Tailwind Configuration
 * 
 * Minimalistic Design System
 * - Clean, elegant aesthetic
 * - Purple as primary color
 * - Lots of whitespace and simplicity
 * - Focus on typography and content
 */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base colors - light/neutral palette
        base: {
          900: "#1a1a1a", // Dark text
          800: "#2d2d2d", // Secondary text
          700: "#4a4a4a", // Tertiary text
          600: "#cccccc", // Light borders
          500: "#e8e8e8", // Very light borders
        },
        // Primary accent - purple
        cyber: {
          DEFAULT: "#7c3aed",
          50: "#faf5ff",
          100: "#f3e8ff",
          200: "#e9d5ff",
          300: "#d8b4fe",
          400: "#c084fc",
          500: "#a855f7",
          600: "#9333ea",
          700: "#7e22ce",
          800: "#6b21a8",
          900: "#581c87",
        },
        // Secondary accent - subtle gray
        punk: {
          DEFAULT: "#6b7280",
          50: "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
        },
        // Accent - light warm accent for subtle emphasis
        acid: {
          DEFAULT: "#f97316",
          muted: "#fed7aa",
        },
        // Text colors
        text: {
          primary: "#1a1a1a",
          secondary: "#666666",
          muted: "#999999",
        },
      },
      fontFamily: {
        // Clean serif for elegance
        serif: [
          "Georgia",
          "Cambria",
          "serif",
        ],
        // Clean sans-serif for body text
        sans: [
          "var(--font-geist-sans)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      fontSize: {
        // Custom type scale for hierarchy
        "display": ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "headline": ["2rem", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
        "title": ["1.5rem", { lineHeight: "1.4", letterSpacing: "0" }],
        "body-lg": ["1.125rem", { lineHeight: "1.7" }],
        "label": ["0.875rem", { lineHeight: "1.5", letterSpacing: "0.02em" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
      borderWidth: {
        "1": "1px",
      },
      boxShadow: {
        // Subtle shadows for minimalist design
        "soft": "0 2px 8px rgba(0, 0, 0, 0.08)",
        "medium": "0 4px 16px rgba(0, 0, 0, 0.12)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
