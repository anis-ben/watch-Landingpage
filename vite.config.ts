import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    target: "es2022",
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replaceAll("\\", "/");
          if (
            normalized.includes("/node_modules/three/") ||
            normalized.includes("/node_modules/@react-three/")
          ) {
            return "three-core";
          }
          if (
            normalized.includes("/node_modules/gsap/") ||
            normalized.includes("/node_modules/lenis/")
          ) {
            return "motion";
          }
          return undefined;
        },
      },
    },
  },
});
