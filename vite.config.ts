import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import path from "path";

function blogLcpPreload(): Plugin {
  const boot = `<script>!function(){var p=location.pathname.replace(/\\/+$/,"")||"/";if(p.indexOf("/blog/")!==0||p.indexOf("/blog/category/")===0)return;var s=document.createElement("script");s.src="/blog-hero-preload.js";document.head.appendChild(s);}();</script>`;
  return {
    name: "blog-lcp-preload",
    transformIndexHtml(html) {
      return html.replace("</head>", `${boot}</head>`);
    },
    generateBundle(_options, bundle) {
      const map = JSON.parse(fs.readFileSync(path.resolve(__dirname, "client/src/data/blogHeroMap.json"), "utf8")) as Record<string, string>;
      const chunks = Object.keys(bundle).filter((file) => /(?:BlogPost|blogPosts)-[^/]+\.js$/.test(file));
      const payload = JSON.stringify({ map, chunks });
      this.emitFile({
        type: "asset",
        fileName: "blog-hero-preload.js",
        source: `!function(){var d=${payload};var p=location.pathname.replace(/\\/+$/,"")||"/";var slug=decodeURIComponent(p.slice(6));var cat=d.map[slug];if(cat){var l=document.createElement("link");l.rel="preload";l.as="image";l.href="/blog-heroes/"+cat+".webp";l.setAttribute("fetchpriority","high");document.head.appendChild(l);}for(var i=0;i<d.chunks.length;i++){var m=document.createElement("link");m.rel="modulepreload";m.href="/"+d.chunks[i];document.head.appendChild(m);}}();`,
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
    sourcemap: false,
  },
  plugins: [react(), blogLcpPreload()],
  resolve: {
    alias: {
      "~": path.resolve(__dirname, "./"),
      "@": path.resolve(__dirname, "client/src"),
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
