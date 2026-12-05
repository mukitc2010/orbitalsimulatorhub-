import { normalizePath } from "../lib/normalizePath";
import { getPostBySlug } from "./blogPosts";
import { SEO_CONFIGS, type SEOConfig } from "./seo-config";

export function blogPostSEO(cleanPath: string): SEOConfig | null {
  const path = normalizePath(cleanPath);
  const mapped = SEO_CONFIGS[path];
  if (mapped) return mapped;
  let slug = path.replace(/^\/blog\//, "");
  while (slug.endsWith("/")) slug = slug.slice(0, -1);
  const post = getPostBySlug(slug);
  if (!post) return null;
  return {
    path,
    title: `${post.title} | Space Blog – Orbital Simulator Hub`,
    description: post.excerpt,
    keywords: post.seoKeywords || post.tags.join(", ") || `space blog, space news, ${slug.replace(/-/g, ", ")}`,
    ogTitle: post.title,
    lastUpdated: `${post.date}T00:00:00Z`,
  };
}
