import spaceNews from "./spaceNews.json";
import canonicalPosts from "./canonicalPosts.json";

export type BlogCategory =
  | "nasa-news"
  | "space-facts"
  | "satellite-tutorials"
  | "astronomy-lessons"
  | "aerodynamics"
  | "quantum-physics"
  | "space-agi"
  | "space-engineering"
  | "agi-research"
  | "robot-engineering";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  date: string; // YYYY-MM-DD
  tags: string[];
  seoKeywords?: string;
  imageUrl?: string;
}

const dailyNews = spaceNews as BlogPost[];
const newsSlugs = new Set(dailyNews.map((post) => post.slug));

/** One post per topic. Dated copies 301 via client/public/_redirects. */
export const BLOG_POSTS: BlogPost[] = [
  ...dailyNews,
  ...(canonicalPosts as BlogPost[]).filter((post) => !newsSlugs.has(post.slug)),
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getPostsByCategory(category: BlogPost["category"]): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.category === category);
}

export function getRecentPosts(limit = 10): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
}
