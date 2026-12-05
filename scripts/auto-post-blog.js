#!/usr/bin/env node
/**
 * Automated Blog Posting Script
 * Run manually. Skips a topic that already has a canonical post.
 * 
 * Usage:
 *   node scripts/auto-post-blog.js --category nasa-news --title "Your Title"
 *   node scripts/auto-post-blog.js --auto (generates random post)
 */

import { spawnSync } from 'node:child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BLOG_POSTS_FILE = path.join(__dirname, '../client/src/data/canonicalPosts.json');
const NEWS_FILE = path.join(__dirname, '../client/src/data/spaceNews.json');

function topicKey(slug) {
  return slug.replace(/-\d{8}$/, '');
}

function existingTopicKeys() {
  const posts = JSON.parse(fs.readFileSync(BLOG_POSTS_FILE, 'utf8'));
  const news = JSON.parse(fs.readFileSync(NEWS_FILE, 'utf8').replace(/^\uFEFF/, ''));
  return new Set([...posts, ...news].map((post) => topicKey(post.slug)));
}

const CATEGORIES = ['nasa-news', 'space-facts', 'satellite-tutorials', 'astronomy-lessons'];

const TOPICS = {
  'nasa-news': [
    'NASA Perseverance Rover discovers new evidence of ancient water on Mars',
    'James Webb Telescope reveals stunning images of distant galaxies',
    'SpaceX launches Falcon Heavy with 50 Starlink satellites',
    'ISS astronauts conduct groundbreaking space experiments',
    'NASA announces plans for Artemis Moon mission',
  ],
  'space-facts': [
    'The ISS orbits Earth 16 times per day',
    'There are over 5,000 active satellites in orbit',
    'Satellites travel at speeds up to 17,000 mph',
    'GPS satellites orbit at 20,200 km altitude',
    'Geostationary satellites stay fixed above one point',
  ],
  'satellite-tutorials': [
    'How GPS satellites calculate your exact location',
    'Why weather satellites orbit at 36,000 km',
    'How Starlink creates global internet coverage',
    'Understanding Low Earth Orbit (LEO) satellites',
    'How geostationary satellites stay in place',
  ],
  'astronomy-lessons': [
    'How stars are born from gas clouds',
    'What happens when a star dies: supernovas explained',
    'Why black holes have event horizons',
    'How planets form around young stars',
    'Understanding the life cycle of stars',
  ],
};

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

function generateContent(title, category) {
  const excerpt = `Learn about ${title.toLowerCase()} and how it relates to orbital mechanics and space physics.`;

  const content = `${title} is a fascinating topic in space science and orbital mechanics.

**Key Points**

- This topic relates directly to how satellites and spacecraft operate
- Understanding this helps explain orbital mechanics
- Real-world applications include satellite communication and space exploration

**How It Works**

The physics behind ${title.toLowerCase()} involves fundamental principles of orbital mechanics, including:

- Gravity and its effects on orbital motion
- Velocity requirements for different orbits
- The relationship between altitude and orbital period

**Try It Yourself**

Use our [orbit simulator](/simulator) to see these concepts in action. Learn more about [orbital mechanics](/learn/orbital-mechanics) and [space formulas](/formulas-library).

**Conclusion**

${title.toLowerCase()} demonstrates the incredible complexity and beauty of space physics. Understanding these concepts helps us appreciate how satellites and spacecraft navigate through space.`;

  return { excerpt, content };
}

function addBlogPost(post) {
  try {
    const posts = JSON.parse(fs.readFileSync(BLOG_POSTS_FILE, 'utf-8'));
    if (posts.some((item) => topicKey(item.slug) === topicKey(post.slug))) {
      return { success: false, skipped: true, message: `Topic already exists (${topicKey(post.slug)}). Skipped.` };
    }
    posts.push(post);
    fs.writeFileSync(BLOG_POSTS_FILE, `${JSON.stringify(posts, null, 2)}\n`, 'utf-8');
    spawnSync(process.execPath, [path.join(__dirname, 'split-blog-bodies.mjs')], { stdio: 'inherit' });
    return { success: true, message: 'Blog post added successfully' };
  } catch (error) {
    return { success: false, message: `Error adding post: ${error.message}` };
  }
}

function main() {
  const args = process.argv.slice(2);
  let category, title;

  if (args.includes('--auto')) {
    // Auto-generate random post
    category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    const topicList = TOPICS[category];
    title = topicList[Math.floor(Math.random() * topicList.length)];
  } else {
    // Parse arguments
    const categoryIndex = args.indexOf('--category');
    const titleIndex = args.indexOf('--title');

    if (categoryIndex === -1 || titleIndex === -1) {
      console.error('Usage: node scripts/auto-post-blog.js --category <category> --title "<title>"');
      console.error('   or: node scripts/auto-post-blog.js --auto');
      process.exit(1);
    }

    category = args[categoryIndex + 1];
    title = args[titleIndex + 1];

    if (!CATEGORIES.includes(category)) {
      console.error(`Invalid category. Must be one of: ${CATEGORIES.join(', ')}`);
      process.exit(1);
    }
  }

  const slug = slugify(title);
  const { excerpt, content } = generateContent(title, category);
  const today = new Date().toISOString().split('T')[0];

  const tagMap = {
    'nasa-news': ['NASA', 'space exploration', 'missions'],
    'space-facts': ['space facts', 'orbital mechanics', 'satellites'],
    'satellite-tutorials': ['satellites', 'tutorial', 'orbital mechanics'],
    'astronomy-lessons': ['astronomy', 'stars', 'space science'],
  };

  const tags = tagMap[category] || ['space', 'orbital mechanics'];
  const seoKeywords = tags.join(', ');

  const post = {
    slug,
    title,
    excerpt,
    content,
    category,
    date: today,
    tags,
    seoKeywords,
  };

  if (existingTopicKeys().has(topicKey(slug))) {
    console.log(`Skipped. A post already exists for topic "${topicKey(slug)}".`);
    process.exit(0);
  }

  const result = addBlogPost(post);

  if (result.skipped) {
    console.log(`Skipped. ${result.message}`);
    process.exit(0);
  }

  if (result.success) {
    console.log('✅ Blog post added successfully!');
    console.log(`   Title: ${title}`);
    console.log(`   Slug: ${slug}`);
    console.log(`   Category: ${category}`);
    console.log(`   Date: ${today}`);
  } else {
    console.error('❌ Error:', result.message);
    process.exit(1);
  }
}

main();
