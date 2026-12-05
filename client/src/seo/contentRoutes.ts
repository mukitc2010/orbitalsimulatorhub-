import { BLOG_POSTS, type BlogCategory } from "../data/blogPosts";
import { ALL_ASTRONAUTS } from "../data/astronauts";
import { ALL_MISSIONS } from "../data/missions";
import { ALL_PLANETS } from "../data/planets";
import { TOPIC_PATHS } from "../data/topicArticles";
import { blogPostSEO } from "../data/blogSeo";
import { DEAD_SITEMAP_PATH_SET } from "./deadUrls";
import { getRouteMeta, normalizePath, type RouteMeta } from "./routeMeta";

/** Static routes that render a real page. Home is served by dist/index.html and is not copied. */
export const STATIC_CONTENT_PATHS = [
  "/games/space-math",
  "/play",
  "/simulator",
  "/simulator/mission-control",
  "/asi-mission-control",
  "/simulator/swarm",
  "/simulator/ai-astronaut-robot",
  "/simulator/spacecraft",
  "/simulator/euler-lab",
  "/quantum-space-agi",
  "/quantum-space-agi/scenario",
  "/quantum-space-agi/sim",
  "/quantum-space-agi/compare",
  "/simulator/quantum-space-agi",
  "/learn/newton",
  "/learn/formulas",
  "/guide",
  "/astrobot",
  "/research",
  "/research/autonomous-space-robots",
  "/research/neuro-space",
  "/research/future-civilization",
  "/research/next-100-years",
  "/research/space-agi-doctrine",
  "/research/space-agi-lab",
  "/research/space-agi-roadmap",
  "/research/space-agi-math",
  "/research/math-history",
  "/research/space-agi-explanation",
  "/research/agi-asi-framework",
  "/research/pmp-nmpc-autonomous-control",
  "/research/asi-astronaut-mathematics",
  "/marketing-ai-agent",
  "/welcome",
  "/privacy-policy",
  "/learn/aerospace",
  "/formulas-library",
  "/satellites",
  "/learn/orbital-mechanics",
  "/learn/space-questions",
  "/calculators",
  "/blog",
  "/recommended-books",
  "/space-shop",
  "/learn/experiments",
  "/learn/how-gps-works",
  "/learn/how-nasa-launches-satellite",
  "/learn/how-spacex-lands-rockets",
  "/learn/how-mars-rovers-work",
  "/learn/how-starlink-works",
  "/learn/how-iss-works",
  "/compare/orbits",
  "/missions",
  "/missions/timeline",
  "/artifacts",
  "/quiz/orbital-mechanics",
  "/learn/how-solar-system-works",
  "/learn/what-is-moon",
  "/learn/lunar-geology",
  "/learn/astrophysics",
  "/learn/quantum-physics",
  "/learn/quantum-physics-nasa",
  "/learn/aerodynamics",
  "/learn/quantum-space",
  "/ai-in-aerospace",
  "/ai-in-space",
  "/careers",
  "/learn/nasa-study-guide",
  "/learn/how-satellites-work",
  "/learn/astronomy-for-kids",
  "/learn/nasa-for-students",
  "/space-news",
  "/learn/nasa-for-kids",
  "/learn/satellite-tutorial",
  "/space-quiz",
  "/platform-blueprint",
  "/astronauts",
  "/planets",
] as const;

const BLOG_CATEGORIES: BlogCategory[] = [
  "nasa-news",
  "space-facts",
  "satellite-tutorials",
  "astronomy-lessons",
  "aerodynamics",
  "quantum-physics",
  "space-agi",
  "space-engineering",
  "agi-research",
  "robot-engineering",
];

export function contentPaths(): string[] {
  const paths = new Set<string>(STATIC_CONTENT_PATHS);
  for (const path of TOPIC_PATHS) paths.add(path);
  for (const category of BLOG_CATEGORIES) paths.add(`/blog/category/${category}`);
  for (const post of BLOG_POSTS) {
    const path = `/blog/${post.slug}`;
    if (!DEAD_SITEMAP_PATH_SET.has(path)) paths.add(path);
  }
  for (const astronaut of ALL_ASTRONAUTS) paths.add(`/astronauts/${astronaut.slug}`);
  for (const planet of ALL_PLANETS) paths.add(`/planets/${planet.slug}`);
  for (const mission of ALL_MISSIONS) paths.add(`/missions/${mission.slug}`);
  return [...paths].map(normalizePath).filter((path) => path !== "/" && !DEAD_SITEMAP_PATH_SET.has(path));
}

/** Route meta for the prerender, including blog posts that are not in the static SEO map. */
export function getContentMeta(path: string): RouteMeta | null {
  const clean = normalizePath(path);
  const base = getRouteMeta(clean);
  if (base) return base;
  if (clean.startsWith("/blog/") && !clean.startsWith("/blog/category/")) {
    const blog = blogPostSEO(clean);
    if (!blog) return null;
    const h1 = (blog.ogTitle || blog.title).split(/\s[|–—-]\s/)[0].trim();
    return { path: clean, title: blog.title, description: blog.description, h1 };
  }
  return null;
}
