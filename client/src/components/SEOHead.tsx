import { useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { normalizePath } from "../lib/normalizePath";

const DEFAULT_TITLE = "Orbital Mechanics Simulator — Free 3D Satellite Orbit Simulator | NASA & Space Study";
const DEFAULT_DESCRIPTION = "Free orbital mechanics simulator: 3D satellite orbits, AI swarm collision avoidance, 110+ space articles, 500+ astronaut profiles, planet explorer, NASA missions, Space AGI research. ISS 7.66 km/s, Starlink, Mars. No signup.";
const OFF_HOME_DESCRIPTION = "Space study page on Orbital Simulator Hub.";
const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

function titleFromPath(cleanPath: string): string {
  const last = cleanPath.split("/").filter(Boolean).pop() ?? "Page";
  const label = last.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return `${label} | Orbital Simulator Hub`;
}
const SITE_URL = "https://www.orbitalsimulatorhub.com";
const OG_IMAGE = `${SITE_URL}/og-image.png`;

function setMeta(name: string, content: string, isProperty = false) {
  const attr = isProperty ? "property" : "name";
  let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.content = content;
}

function setLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.href = href;
}

export function SEOHead() {
  const [path] = useLocation();
  const cleanPath = normalizePath(path);
  const prevTitle = useRef(document.title);

  useEffect(() => {
    let cancel = false;

    const apply = (config: { title?: string; description?: string; keywords?: string; ogTitle?: string; ogDescription?: string } | null, noindexPaths: Set<string>) => {
      if (cancel) return;
      const isHome = cleanPath === "/";
      const title = config?.title ?? (isHome ? DEFAULT_TITLE : titleFromPath(cleanPath));
      const description = config?.description ?? (isHome ? DEFAULT_DESCRIPTION : OFF_HOME_DESCRIPTION);
      const keywords = config?.keywords ?? "";
      const ogTitle = config?.ogTitle ?? config?.title ?? title;
      const ogDescription = config?.ogDescription ?? config?.description ?? description;
      const fullUrl = cleanPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${cleanPath}`;

      document.title = title;
      prevTitle.current = title;

      const known = Boolean(config);
      const noindex = !known || noindexPaths.has(cleanPath);

      setMeta("description", description);
      setMeta("keywords", keywords);
      setMeta("robots", noindex ? "noindex" : ROBOTS);

      setMeta("og:title", ogTitle, true);
      setMeta("og:description", ogDescription, true);
      setMeta("og:url", fullUrl, true);
      setMeta("og:type", "website", true);
      setMeta("og:image", OG_IMAGE, true);
      setMeta("og:site_name", "Orbital Simulator Hub", true);
      setMeta("og:locale", "en_US", true);

      setMeta("twitter:card", "summary_large_image");
      setMeta("twitter:title", ogTitle);
      setMeta("twitter:description", ogDescription);
      setMeta("twitter:image", OG_IMAGE);

      if (known) setLink("canonical", fullUrl);
      else document.querySelector('link[rel="canonical"]')?.remove();
    };

    const run = () => {
    void import("../data/seo-config").then(({ getSEOConfig, NOINDEX_PATHS }) => {
      if (cancel) return;
      apply(getSEOConfig(cleanPath), NOINDEX_PATHS);
      if (cleanPath.startsWith("/blog/") && !cleanPath.startsWith("/blog/category/")) {
        void import("../data/blogSeo").then(({ blogPostSEO }) => {
          const blog = blogPostSEO(cleanPath);
          if (blog && !cancel) apply(blog, NOINDEX_PATHS);
        });
      }
    });
    };
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(run, { timeout: 1500 });
      return () => {
        cancel = true;
        cancelIdleCallback(id);
        document.title = prevTitle.current;
      };
    }
    run();

    return () => {
      cancel = true;
      document.title = prevTitle.current;
    };
  }, [cleanPath]);

  return null;
}
