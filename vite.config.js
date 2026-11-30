import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" fa funzionare il sito anche su GitHub Pages (sottocartella) e Netlify.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
