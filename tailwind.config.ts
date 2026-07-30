import type { Config } from "tailwindcss";

// Los valores reales llegan como variables CSS (ver app/layout.tsx), seteadas
// en cada request a partir de `site_config` — así la paleta es 100% editable
// desde el panel de administración sin tocar código ni rebuildear el sitio.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        tinta: "var(--color-tinta)",
        papel: "var(--color-papel)",
        acento: "var(--color-acento)",
        acento2: "var(--color-acento2)",
        urgente: "var(--color-urgente)",
      },
      fontFamily: {
        // Titulares grandes y directos, en sans bold — la referencia (tn.com.ar)
        // usa este tipo de tipografía de alto impacto en vez de serif editorial.
        display: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: ["ui-monospace", "SF Mono", "Menlo", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
