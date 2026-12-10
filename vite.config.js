import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import catalogue from "./vite-plugin-catalogue.js";

export default defineConfig({
  plugins: [react(), catalogue()],
  server: {
    port: 5173,
    open: true,
    watch: {
      ignored: ["**/public/video/**"],
    },
  },
});