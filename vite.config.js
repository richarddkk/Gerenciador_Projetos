import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "./",
  esbuild: { jsx: "automatic" },
  plugins: [
    VitePWA({
      strategies: "generateSW",
      filename: "sw.js",
      registerType: "autoUpdate",
      manifest: {
        name: "Pronto — Gerenciador de Projetos Pessoais",
        short_name: "Pronto",
        description: "Organize seus projetos pessoais e acompanhe suas prioridades.",
        lang: "pt-BR",
        theme_color: "#14191d",
        background_color: "#14191d",
        display: "standalone",
        start_url: "./",
        scope: "./",
        icons: [
          { src: "favicon.svg", sizes: "any", type: "image/svg+xml" },
          { src: "icone-192.png", sizes: "192x192", type: "image/png" },
          { src: "icone-512.png", sizes: "512x512", type: "image/png" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png}"],
      },
    }),
  ],
});
