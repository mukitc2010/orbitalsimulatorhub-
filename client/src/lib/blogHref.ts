/** Blog slugs that Netlify 301s to another page. Client-side links must use the target. */
const BLOG_REDIRECTS: Record<string, string> = {
  "leo-vs-meo-vs-geo-complete-comparison-chart": "/compare/orbits",
};

export function blogPostHref(slug: string): string {
  return BLOG_REDIRECTS[slug] ?? `/blog/${slug}`;
}
