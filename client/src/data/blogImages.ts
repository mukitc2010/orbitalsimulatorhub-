/**
 * Blog heroes are local WebP files, resized from Unsplash photos.
 * Unsplash's license allows these images to be stored and served here.
 */

export const BLOG_HERO_WIDTH = 800;
export const BLOG_HERO_HEIGHT = 450;

export const BLOG_IMAGES_BY_CATEGORY: Record<string, string> = {
  "nasa-news": "/blog-heroes/nasa-news.webp",
  "space-facts": "/blog-heroes/space-facts.webp",
  "satellite-tutorials": "/blog-heroes/satellite-tutorials.webp",
  "astronomy-lessons": "/blog-heroes/astronomy-lessons.webp",
  aerodynamics: "/blog-heroes/aerodynamics.webp",
  "quantum-physics": "/blog-heroes/quantum-physics.webp",
  "space-agi": "/blog-heroes/space-agi.webp",
  "space-engineering": "/blog-heroes/space-engineering.webp",
  "agi-research": "/blog-heroes/agi-research.webp",
  "robot-engineering": "/blog-heroes/robot-engineering.webp",
};

const FALLBACK_GRADIENT = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%230f172a'/%3E%3Cstop offset='50%25' stop-color='%231e293b'/%3E%3Cstop offset='100%25' stop-color='%230ea5e9'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='450' fill='url(%23g)'/%3E%3Ctext x='400' y='225' text-anchor='middle' fill='%2394a3b8' font-family='system-ui' font-size='24'%3EOrbital Simulator Hub%3C/text%3E%3C/svg%3E";

export function getBlogImage(post: { category: string; imageUrl?: string }): string {
  if (post.imageUrl && !post.imageUrl.includes("images.unsplash.com")) return post.imageUrl;
  return BLOG_IMAGES_BY_CATEGORY[post.category] || BLOG_IMAGES_BY_CATEGORY["space-facts"];
}

export function blogHeroSrcSet(src: string): string {
  if (!src.endsWith(".webp")) return "";
  return `${src.replace(/\.webp$/, "-480.webp")} 480w, ${src} 800w`;
}

export function handleImageError(e: React.SyntheticEvent<HTMLImageElement>): void {
  const img = e.currentTarget;
  if (img.src !== FALLBACK_GRADIENT) {
    img.src = FALLBACK_GRADIENT;
  }
}
