import heroMap from "../data/blogHeroMap.json";
import { BLOG_HERO_HEIGHT, BLOG_HERO_WIDTH, BLOG_IMAGES_BY_CATEGORY, blogHeroSrcSet } from "../data/blogImages";

const heroes = heroMap as Record<string, string>;

/** Renders from the entry chunk so the article image does not wait on the post body. */
export function BlogHero({ slug }: { slug: string }) {
  const category = heroes[slug];
  const src = (category && BLOG_IMAGES_BY_CATEGORY[category]) || BLOG_IMAGES_BY_CATEGORY["space-facts"];
  return (
    <div className="blog-hero" style={{ aspectRatio: "16 / 9", width: "100%", maxWidth: "56rem", margin: "0 auto 1.5rem", background: "#0f172a" }}>
      <img
        src={src}
        srcSet={blogHeroSrcSet(src)}
        sizes="(max-width: 800px) 100vw, 800px"
        width={BLOG_HERO_WIDTH}
        height={BLOG_HERO_HEIGHT}
        alt=""
        fetchPriority="high"
        decoding="async"
        style={{ width: "100%", height: "auto", aspectRatio: "16 / 9", objectFit: "cover", display: "block" }}
      />
    </div>
  );
}
