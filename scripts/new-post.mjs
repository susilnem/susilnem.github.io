#!/usr/bin/env node
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';

const title = process.argv.slice(2).join(' ').trim();

if (!title) {
  console.error('Usage: pnpm new-post "My Post Title"');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const dir = path.join('src', 'content', 'blog', slug);
const file = path.join(dir, 'index.mdx');

try {
  await access(file);
  console.error(`Post already exists: ${file}`);
  process.exit(1);
} catch {
  // doesn't exist yet, continue
}

const date = new Date().toISOString().slice(0, 10);
const frontmatter = `---
title: "${title.replace(/"/g, '\\"')}"
description: ""
date: ${date}
tags: []
---

Write your post here.
`;

await mkdir(dir, { recursive: true });
await writeFile(file, frontmatter);

console.log(`Created ${file}`);
