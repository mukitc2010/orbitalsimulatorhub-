/**
 * Split canonicalPosts.json into a metadata index and one JSON file per body.
 * The client loads a body only when that post is opened.
 * Run: node scripts/split-blog-bodies.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = path.join(root, "client/src/data/canonicalPosts.json");
const indexPath = path.join(root, "client/src/data/blogIndex.json");
const bodyDir = path.join(root, "client/src/data/postBodies");

const posts = JSON.parse(fs.readFileSync(sourcePath, "utf8"));
fs.mkdirSync(bodyDir, { recursive: true });

const keep = new Set();
const index = posts.map((post) => {
  const file = `${post.slug}.json`;
  keep.add(file);
  fs.writeFileSync(path.join(bodyDir, file), `${JSON.stringify({ content: post.content ?? "" })}\n`);
  const { content, ...meta } = post;
  return meta;
});

for (const name of fs.readdirSync(bodyDir)) {
  if (!keep.has(name)) fs.unlinkSync(path.join(bodyDir, name));
}

fs.writeFileSync(indexPath, `${JSON.stringify(index, null, 2)}\n`);
console.log(`Split ${index.length} posts into blogIndex.json and postBodies/`);
