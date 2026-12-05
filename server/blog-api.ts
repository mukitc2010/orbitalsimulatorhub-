/**
 * Blog API endpoints for adding posts to the canonical JSON file.
 * REST API endpoints to add blog posts programmatically
 */
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { z } from "zod";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const blogPostSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  excerpt: z.string().min(1),
  content: z.string().min(100),
  category: z.enum(["nasa-news", "space-facts", "satellite-tutorials", "astronomy-lessons"]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  tags: z.array(z.string()).min(1),
  seoKeywords: z.string().optional(),
});

const BLOG_POSTS_FILE = path.join(__dirname, "../client/src/data/canonicalPosts.json");

function topicKey(slug: string): string {
  return slug.replace(/-\d{8}$/, "");
}

function readStoredPosts(): any[] {
  return JSON.parse(fs.readFileSync(BLOG_POSTS_FILE, "utf-8"));
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

function readBlogPosts(): any[] {
  try {
    return readStoredPosts();
  } catch (error) {
    console.error("Error reading blog posts:", error);
    return [];
  }
}

function addBlogPost(post: z.infer<typeof blogPostSchema>): { success: boolean; message: string } {
  try {
    const posts = readStoredPosts();
    if (posts.some((item) => topicKey(item.slug) === topicKey(post.slug))) {
      return { success: false, message: `Topic already exists (${topicKey(post.slug)}). Skipped.` };
    }
    posts.push(post);
    fs.writeFileSync(BLOG_POSTS_FILE, `${JSON.stringify(posts, null, 2)}\n`, "utf-8");
    return { success: true, message: "Blog post added successfully" };
  } catch (error: any) {
    return { success: false, message: `Error adding post: ${error.message}` };
  }
}

export function createBlogRouter() {
  const router = express.Router();

  // Health check
  router.get("/health", (req, res) => {
    res.json({ status: "ok", service: "blog-api" });
  });

  // Add blog post
  router.post("/posts", (req, res) => {
    try {
      const validated = blogPostSchema.parse(req.body);
      
      // Auto-generate slug if not provided
      if (!validated.slug || validated.slug === "auto") {
        validated.slug = slugify(validated.title);
      }

      // Auto-set date if not provided
      if (!validated.date) {
        validated.date = new Date().toISOString().split("T")[0];
      }

      const result = addBlogPost(validated);
      
      if (result.success) {
        res.json({ success: true, message: result.message, post: validated });
      } else {
        res.status(400).json({ success: false, message: result.message });
      }
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ success: false, message: "Validation error", errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: error.message });
      }
    }
  });

  // Update blog post by slug
  router.put("/posts/:slug", (req, res) => {
    try {
      const { slug } = req.params;
      const updates = blogPostSchema.partial().parse(req.body);
      
      const posts = readStoredPosts();
      const index = posts.findIndex((item) => item.slug === slug);
      if (index === -1) {
        return res.status(404).json({ success: false, message: `Post with slug "${slug}" not found` });
      }
      posts[index] = { ...posts[index], ...updates, slug };
      fs.writeFileSync(BLOG_POSTS_FILE, `${JSON.stringify(posts, null, 2)}\n`, "utf-8");
      res.json({ success: true, message: `Post "${slug}" updated.`, slug, post: posts[index] });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ success: false, message: "Validation error", errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: error.message });
      }
    }
  });

  // Get all posts (for verification)
  router.get("/posts", (req, res) => {
    try {
      const posts = readBlogPosts();
      res.json({ success: true, count: posts.length, posts });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  });

  // Get post by slug
  router.get("/posts/:slug", (req, res) => {
    try {
      const { slug } = req.params;
      const post = readStoredPosts().find((item) => item.slug === slug);
      if (!post) {
        return res.status(404).json({ success: false, message: `Post with slug "${slug}" not found` });
      }
      res.json({ success: true, post });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  });

  return router;
}
