import { useLayoutEffect, useRef } from "react";
import { useLocation } from "wouter";
import { getSEOConfig, NOINDEX_PATHS } from "../data/seo-config";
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
const SITE_NAME = "Orbital Simulator Hub";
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

function setJsonLd(id: string, data: object) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.id = id;
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export function SEOHead() {
  const [path] = useLocation();
  const cleanPath = normalizePath(path);
  const prevTitle = useRef(document.title);

  useLayoutEffect(() => {
    let cancel = false;

    const apply = (config: ReturnType<typeof getSEOConfig>) => {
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
      const noindex = !known || NOINDEX_PATHS.has(cleanPath);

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

      setJsonLd("seo-website", {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        url: SITE_URL,
        description: "Free orbital mechanics simulator, space blog, astronaut database, planet explorer. NASA, ISS, Starlink, Mars missions.",
        publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: OG_IMAGE } },
        inLanguage: "en-US",
      });

      const breadcrumbItems: { name: string; item: string }[] = [
        { name: "Home", item: SITE_URL + "/" },
      ];
      const segments = cleanPath.split("/").filter(Boolean);
      let accumulated = "";
      for (const seg of segments) {
        accumulated += "/" + seg;
        const label = seg.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
        breadcrumbItems.push({ name: label, item: SITE_URL + accumulated });
      }
      if (breadcrumbItems.length > 1) {
        setJsonLd("seo-breadcrumb", {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbItems.map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: b.name,
            item: b.item,
          })),
        });
      }
    };

    apply(getSEOConfig(cleanPath));
    if (cleanPath.startsWith("/blog/") && !cleanPath.startsWith("/blog/category/")) {
      void import("../data/blogSeo").then(({ blogPostSEO }) => {
        const blog = blogPostSEO(cleanPath);
        if (blog) apply(blog);
      });
    }

    return () => {
      cancel = true;
      document.title = prevTitle.current;
    };
  }, [cleanPath]);

  return null;
}
