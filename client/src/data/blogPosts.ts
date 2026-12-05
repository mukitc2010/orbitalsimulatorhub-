import spaceNews from "./spaceNews.json";
import blogIndex from "./blogIndex.json";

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

const bodyModules = import.meta.glob<{ default: { content?: string } }>("./postBodies/*.json");

const dailyNews = spaceNews as BlogPost[];
const newsSlugs = new Set(dailyNews.map((post) => post.slug));

/** Metadata for every canonical post. Bodies load one file at a time. */
export const BLOG_POSTS: BlogPost[] = [
  ...dailyNews,
  ...(blogIndex as Omit<BlogPost, "content">[])
    .filter((post) => !newsSlugs.has(post.slug))
    .map((post) => ({ ...post, content: "" })),
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function loadPostBody(slug: string): Promise<string> {
  const news = dailyNews.find((post) => post.slug === slug);
  if (news?.content) return Promise.resolve(news.content);
  const loader = bodyModules[`./postBodies/${slug}.json`];
  if (!loader) return Promise.resolve("");
  return loader().then((mod) => mod.default.content ?? "");
}

export function getPostsByCategory(category: BlogPost["category"]): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.category === category);
}

export function getRecentPosts(limit = 10): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
}
