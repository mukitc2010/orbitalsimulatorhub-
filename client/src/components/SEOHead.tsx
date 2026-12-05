import { useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { getSEOConfig } from "../data/seo-config";
import { canonicalUrl, getRouteMeta } from "../seo/routeMeta";

const DEFAULT_TITLE = "Orbital Mechanics Simulator — Free 3D Satellite Orbit Simulator | NASA & Space Study";
const DEFAULT_DESCRIPTION = "Free orbital mechanics simulator: 3D satellite orbits, AI swarm collision avoidance, 110+ space articles, 500+ astronaut profiles, planet explorer, NASA missions, Space AGI research. ISS 7.66 km/s, Starlink, Mars. No signup.";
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
  const cleanPath = path.split("?")[0].split("#")[0];
  const prevTitle = useRef(document.title);

  useEffect(() => {
    let cancel = false;

    void (async () => {
      let routeMeta = getRouteMeta(cleanPath);
      if (!routeMeta && cleanPath.startsWith("/blog/") && !cleanPath.startsWith("/blog/category/")) {
        const { blogPostSEO } = await import("../data/blogSeo");
        const blog = blogPostSEO(cleanPath);
        if (blog) {
          routeMeta = {
            path: cleanPath,
            title: blog.title,
            description: blog.description,
            h1: (blog.ogTitle || blog.title).split(/\s[|–—-]\s/)[0].trim(),
          };
        }
      }
      const config = getSEOConfig(cleanPath);
      if (cancel) return;

      const isHome = cleanPath === "/";
      const title = routeMeta?.title ?? (isHome ? DEFAULT_TITLE : "Page not found | Orbit Bench");
      const description = routeMeta?.description ?? (isHome ? DEFAULT_DESCRIPTION : "This address is not a lesson on Orbital Simulator Hub.");
      const keywords = isHome || config ? (config?.keywords ?? "") : "";
      const ogTitle = routeMeta?.title ?? title;
      const ogDescription = routeMeta?.description ?? description;
      const fullUrl = canonicalUrl(cleanPath);

      document.title = title;
      prevTitle.current = title;

      setMeta("description", description);
      setMeta("keywords", keywords);
      setMeta("robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");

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

      setLink("canonical", fullUrl);
      document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => {
        (node as HTMLLinkElement).href = fullUrl;
      });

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
    })();

    return () => {
      cancel = true;
      document.title = prevTitle.current;
    };
  }, [cleanPath]);

  return null;
}
