/* Tailwind preset — v3.12.0 · generated. Utilities map to the token CSS vars.
   Load a brand stylesheet (dist/brands/<brand>.css or dist/brands.css) so the vars resolve. */
module.exports = {
  theme: {
    extend: {
      colors: {
        bg: "var(--brand-background)",
        "bg-2": "var(--brand-background-secondary)",
        ink: "var(--brand-foreground)",
        "ink-muted": "var(--brand-foreground-muted)",
        accent: { DEFAULT: "var(--brand-accent)", hover: "var(--brand-accent-hover)" },
        border: "var(--brand-border)",
        ring: "var(--brand-ring)",
        success: "var(--brand-success)",
        warning: "var(--brand-warning)",
        error: "var(--brand-error)",
      },
      fontFamily: {
        display: ["var(--brand-font-display)"],
        sans: ["var(--brand-font-body)"],
        mono: ["var(--brand-font-mono)"],
      },
      borderRadius: { xs: "var(--ct-radius-xs)", sm: "var(--ct-radius-sm)", md: "var(--ct-radius-md)", lg: "var(--ct-radius-lg)", xl: "var(--ct-radius-xl)", "2xl": "var(--ct-radius-2xl)", "3xl": "var(--ct-radius-3xl)" },
      boxShadow: { xs: "var(--ct-shadow-xs)", sm: "var(--ct-shadow-sm)", md: "var(--ct-shadow-md)", lg: "var(--ct-shadow-lg)", xl: "var(--ct-shadow-xl)" },
      transitionTimingFunction: { DEFAULT: "var(--ct-ease-default)", spring: "var(--ct-ease-spring)" },
    },
  },
};
