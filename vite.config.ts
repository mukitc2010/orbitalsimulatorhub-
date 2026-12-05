import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

function orbitEmbedDev(): Plugin {
  return {
    name: "orbit-embed-dev",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split("?")[0] ?? "";
        if (url !== "/embed/orbit-widget.js") return next();
        const esbuild = await import("esbuild");
        const result = await esbuild.build({
          absWorkingDir: path.resolve(__dirname),
          entryPoints: [path.resolve(__dirname, "client/src/embed/mount.ts")],
          bundle: true,
          format: "iife",
          globalName: "OrbitBenchWidget",
          platform: "browser",
          write: false,
          jsx: "automatic",
          define: { "process.env.NODE_ENV": '"development"' },
        });
        res.setHeader("Content-Type", "application/javascript; charset=utf-8");
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.end(result.outputFiles[0].text);
      });
    },
  };
}

export default defineConfig({
  base: "/",
  root: path.resolve(__dirname, "client"),
  build: {
    outDir: path.resolve(__dirname, "dist"),
    emptyOutDir: true,
    sourcemap: true,
  },
  plugins: [react(), orbitEmbedDev()],
  resolve: {
    alias: {
      "~": path.resolve(__dirname, "./"),
      "@": path.resolve(__dirname, "client/src"),
      ...(process.env.ORBIT_PRERENDER === "1"
        ? {
            "@react-three/fiber": path.resolve(__dirname, "client/src/prerender/stubs/fiber.tsx"),
            "@react-three/drei": path.resolve(__dirname, "client/src/prerender/stubs/drei.tsx"),
          }
        : {}),
    },
  },
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 3000,
    proxy: {
      "/api": {
        target: `http://localhost:${process.env.API_PORT || 3001}`,
        changeOrigin: true,
      },
    },
  },
});
