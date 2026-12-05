#!/usr/bin/env node
/**
 * Auto-deploy script - runs after blog posts are added
 * Usage: node scripts/auto-deploy-after-post.js
 * 
 * This script:
 * 1. Regenerates RSS feed
 * 2. Builds the client
 * 3. Leaves publishing to Netlify, which builds when the commit is pushed
 */

import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');

console.log('🚀 Starting auto-deploy after blog post...\n');

try {
  // Step 1: Regenerate RSS feed
  console.log('📡 Step 1: Regenerating RSS feed...');
  execSync('npm run generate:rss', {
    cwd: rootDir,
    stdio: 'inherit'
  });
  console.log('✅ RSS feed regenerated\n');

  // Step 2: Build client
  console.log('🔨 Step 2: Building client...');
  execSync('npm run build:client', {
    cwd: rootDir,
    stdio: 'inherit'
  });
  console.log('✅ Client built\n');
  console.log('ℹ️  Step 3: Push the commit to GitHub. Netlify builds the production site from that push.\n');

  console.log('✅ Auto-deploy prep completed successfully!');
  console.log('\n📝 Next steps:');
  console.log('   - Review the new blog post');
  console.log('   - Push to the connected branch so Netlify deploys\n');

} catch (error) {
  console.error('❌ Auto-deploy failed:', error.message);
  process.exit(1);
}
