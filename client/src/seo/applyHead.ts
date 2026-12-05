import { canonicalUrl, getRouteMeta, normalizePath, type RouteMeta } from "./routeMeta";

const HREFLANGS = ["en", "en-US", "en-GB", "en-ZA", "en-NG", "en-KE", "x-default"];

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function crumbsFor(path: string, title: string): Array<[string, string]> {
  const parts = normalizePath(path).split("/").filter(Boolean);
  const crumbs: Array<[string, string]> = [["Home", "/"]];
  let built = "";
  parts.forEach((part, index) => {
    built += `/${part}`;
    const label = index === parts.length - 1 ? title : part.replace(/-/g, " ");
    crumbs.push([label, `${built}/`]);
  });
  return crumbs;
}

/** Replace homepage head tags in a built index.html with one route's meta. */
export function applyRouteHead(template: string, meta: RouteMeta): string {
  const url = canonicalUrl(meta.path);
  const title = esc(meta.title);
  const description = esc(meta.description);
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  html = html.replace(/<meta name="title" content="[^"]*"/, `<meta name="title" content="${title}"`);
  html = html.replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${description}"`);
  html = html.replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${title}"`);
  html = html.replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${description}"`);
  html = html.replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${title}"`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*"/, `<meta name="twitter:description" content="${description}"`);
  html = html.replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`);
  html = html.replace(/(<link rel="alternate" hreflang="[^"]*" href=")[^"]*(")/g, `$1${url}$2`);
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, "");
  const crumbs = crumbsFor(meta.path, meta.h1);
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: meta.title,
      description: meta.description,
      url,
      isPartOf: { "@type": "WebSite", name: "Orbital Simulator Hub", url: `${canonicalUrl("/")}` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, item], index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: item.startsWith("http") ? item : `https://www.orbitalsimulatorhub.com${item}`,
      })),
    },
  ].map((block) => `<script type="application/ld+json">${JSON.stringify(block)}</script>`).join("\n    ");
  html = html.replace("</head>", `    ${ld}\n  </head>`);
  return html;
}

export function applyRouteBody(html: string, meta: RouteMeta, bodyHtml: string): string {
  const block = `<div id="seo-static" data-prerender-path="${esc(meta.path)}">${bodyHtml}</div><!-- /seo-static -->\n    `;
  const replaced = html.replace(/<div id="seo-static"[\s\S]*?<\/div>\s*(?=<div id="root">)/, block);
  const noscript = `<noscript><div style="padding:1.5rem;font-family:system-ui;max-width:48rem;margin:0 auto;"><p>${esc(meta.description)}</p><p>The lesson text above is in the page without JavaScript. Orbit animations, the 3D views, and AstroBot start when JavaScript is available.</p></div></noscript>`;
  return replaced.replace(/<noscript>[\s\S]*?<\/noscript>/, noscript);
}

export function hreflangCount(): number {
  return HREFLANGS.length;
}

export function pageHasOwnHead(html: string, meta: RouteMeta): boolean {
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1] ?? "";
  return title === meta.title && canonical === canonicalUrl(meta.path) && !html.includes("Orbital Simulator — Free 3D Orbit Sandbox");
}
