import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    visualizer({
      open: true, // automatically opens after build
      filename: "bundle-report.html", // report file location
      gzipSize: true,
      brotliSize: true,
    }),
  ],
  server: {
    allowedHosts: [
      "stoneshq.com",
      "www.stoneshq.com",
      "localhost"
    ],
    host: true, // Allows external access
    port: 4173
  },
  preview: {
    allowedHosts: [
      "stoneshq.com",
      "www.stoneshq.com"
    ],
    host: true,
    port: 4173
  },
  build: {
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      output: {
        manualChunks: {
          gsap: ["gsap", "gsap/ScrollTrigger", "gsap/SplitText"],
          framer: ["framer-motion"],
          mui: ["@mui/material"],
          ogl: ["ogl"],
        },
      },
    },
  },
});