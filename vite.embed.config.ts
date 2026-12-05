import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
  publicDir: false,
  build: {
    emptyOutDir: false,
    outDir: path.resolve(__dirname, "dist/embed"),
    lib: {
      entry: path.resolve(__dirname, "client/src/embed/mount.ts"),
      name: "OrbitBenchWidget",
      formats: ["iife"],
      fileName: () => "orbit-widget.js",
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
        extend: true,
      },
    },
    minify: "esbuild",
    sourcemap: false,
    cssCodeSplit: false,
  },
});
