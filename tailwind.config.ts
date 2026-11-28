import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF8F3",
        midnight: "#08090B",
        lime: "#CDF22B",
        "border-ivory": "#E4E0D6",
        "midnight-border": "#24262B",
        "muted-dark": "#84847F",

        background: "var(--color-background)",
        "on-background": "var(--color-on-background)",
        surface: "var(--color-surface)",
        "surface-bright": "var(--color-surface-bright)",
        "surface-dim": "var(--color-surface-dim)",
        "surface-variant": "var(--color-surface-variant)",
        "surface-tint": "var(--color-surface-tint)",
        "surface-container-lowest": "var(--color-surface-container-lowest)",
        "surface-container-low": "var(--color-surface-container-low)",
        "surface-container": "var(--color-surface-container)",
        "surface-container-high": "var(--color-surface-container-high)",
        "surface-container-highest": "var(--color-surface-container-highest)",
        "on-surface": "var(--color-on-surface)",
        "on-surface-variant": "var(--color-on-surface-variant)",
        "inverse-surface": "var(--color-inverse-surface)",
        "inverse-on-surface": "var(--color-inverse-on-surface)",

        primary: "var(--color-primary)",
        "on-primary": "var(--color-on-primary)",
        "primary-container": "var(--color-primary-container)",
        "on-primary-container": "var(--color-on-primary-container)",
        "primary-fixed": "var(--color-primary-fixed)",
        "primary-fixed-dim": "var(--color-primary-fixed-dim)",
        "on-primary-fixed": "var(--color-on-primary-fixed)",
        "on-primary-fixed-variant": "var(--color-on-primary-fixed-variant)",
        "inverse-primary": "var(--color-inverse-primary)",

        secondary: "var(--color-secondary)",
        "on-secondary": "var(--color-on-secondary)",
        "secondary-container": "var(--color-secondary-container)",
        "on-secondary-container": "var(--color-on-secondary-container)",
        "secondary-fixed": "var(--color-secondary-fixed)",
        "secondary-fixed-dim": "var(--color-secondary-fixed-dim)",
        "on-secondary-fixed": "var(--color-on-secondary-fixed)",
        "on-secondary-fixed-variant": "var(--color-on-secondary-fixed-variant)",

        tertiary: "var(--color-tertiary)",
        "on-tertiary": "var(--color-on-tertiary)",
        "tertiary-container": "var(--color-tertiary-container)",
        "on-tertiary-container": "var(--color-on-tertiary-container)",
        "tertiary-fixed": "var(--color-tertiary-fixed)",
        "tertiary-fixed-dim": "var(--color-tertiary-fixed-dim)",
        "on-tertiary-fixed": "var(--color-on-tertiary-fixed)",
        "on-tertiary-fixed-variant": "var(--color-on-tertiary-fixed-variant)",

        outline: "var(--color-outline)",
        "outline-variant": "var(--color-outline-variant)",

        error: "var(--color-error)",
        "on-error": "var(--color-on-error)",
        "error-container": "var(--color-error-container)",
        "on-error-container": "var(--color-on-error-container)",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
      spacing: {
        "space-xs": "0.25rem",
        "space-sm": "0.5rem",
        "space-md": "1rem",
        "space-lg": "1.5rem",
        "space-xl": "2.5rem",
        "space-2xl": "4rem",
        "space-3xl": "6rem",
        gutter: "1.5rem",
        "gutter-mobile": "1rem",
        margin: "3rem",
        "margin-mobile": "1.25rem",
      },
      fontFamily: {
        anton: ["var(--font-anton)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        "space-grotesk": ["var(--font-space-grotesk)", "sans-serif"],
        "jetbrains-mono": ["var(--font-jetbrains-mono)", "monospace"],

        "display-xl": ["var(--font-anton)", "sans-serif"],
        "display-xl-mobile": ["var(--font-anton)", "sans-serif"],
        "display-lg": ["var(--font-anton)", "sans-serif"],
        "display-lg-mobile": ["var(--font-anton)", "sans-serif"],
        "headline-lg": ["var(--font-anton)", "sans-serif"],
        "headline-lg-mobile": ["var(--font-anton)", "sans-serif"],
        "headline-md": ["var(--font-anton)", "sans-serif"],
        "headline-sm": ["var(--font-anton)", "sans-serif"],

        "body-lg": ["var(--font-inter)", "sans-serif"],
        "body-md": ["var(--font-inter)", "sans-serif"],
        "body-sm": ["var(--font-inter)", "sans-serif"],

        "label-md": ["var(--font-space-grotesk)", "sans-serif"],
        eyebrow: ["var(--font-space-grotesk)", "sans-serif"],

        "code-lg": ["var(--font-jetbrains-mono)", "monospace"],
        "code-md": ["var(--font-jetbrains-mono)", "monospace"],
        "code-sm": ["var(--font-jetbrains-mono)", "monospace"],
      },
      fontSize: {
        "display-xl": [
          "96px",
          { lineHeight: "92px", letterSpacing: "-0.02em", fontWeight: "400" },
        ],
        "display-xl-mobile": [
          "56px",
          { lineHeight: "54px", letterSpacing: "-0.02em", fontWeight: "400" },
        ],
        "display-lg": [
          "72px",
          { lineHeight: "68px", letterSpacing: "-0.02em", fontWeight: "400" },
        ],
        "display-lg-mobile": [
          "40px",
          { lineHeight: "40px", letterSpacing: "-0.02em", fontWeight: "400" },
        ],
        "headline-lg": [
          "48px",
          { lineHeight: "46px", letterSpacing: "-0.01em", fontWeight: "400" },
        ],
        "headline-lg-mobile": [
          "32px",
          { lineHeight: "32px", letterSpacing: "-0.01em", fontWeight: "400" },
        ],
        "headline-md": [
          "32px",
          { lineHeight: "34px", letterSpacing: "0em", fontWeight: "400" },
        ],
        "headline-sm": [
          "24px",
          { lineHeight: "26px", letterSpacing: "0em", fontWeight: "400" },
        ],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "26px", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "22px", fontWeight: "400" }],
        "label-md": [
          "14px",
          { lineHeight: "18px", letterSpacing: "0.06em", fontWeight: "600" },
        ],
        eyebrow: [
          "11px",
          { lineHeight: "14px", letterSpacing: "0.12em", fontWeight: "700" },
        ],
        "code-lg": ["18px", { lineHeight: "24px", fontWeight: "500" }],
        "code-md": ["14px", { lineHeight: "20px", fontWeight: "400" }],
        "code-sm": ["12px", { lineHeight: "16px", fontWeight: "400" }],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        marquee: "marquee 24s linear infinite",
        shimmer: "shimmer 1.8s infinite linear",
      },
    },
  },
  plugins: [],
};

export default config;
