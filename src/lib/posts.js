import parseFrontMatter from './frontmatter.js';
import { marked } from 'marked';

// Configure marked options
marked.setOptions({
  gfm: true,
  breaks: true,
});

// Automatically load all markdown files in the posts directory
const postFiles = import.meta.glob('../posts/*.md', { query: '?raw', import: 'default', eager: true });

function calculateReadingTime(text) {
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return String(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function getAllPosts() {
  const posts = [];

  for (const path in postFiles) {
    if (path.endsWith('/README.md')) continue;
    const rawContent = postFiles[path];
    const parsed = parseFrontMatter(rawContent);
    const attributes = parsed.attributes || {};
    
    // Derive slug from file name: e.g. ../posts/hello-world.md -> hello-world
    const filename = path.split('/').pop()?.replace(/\.md$/, '') || '';
    const slug = attributes.slug || filename;
    const body = parsed.body || '';
    const html = marked.parse(body);

    posts.push({
      slug,
      title: attributes.title || slug,
      date: attributes.date ? String(attributes.date) : '',
      formattedDate: formatDate(attributes.date ? String(attributes.date) : ''),
      description: attributes.description || attributes.summary || '',
      tags: Array.isArray(attributes.tags) ? attributes.tags : (attributes.tags ? [attributes.tags] : []),
      readingTime: calculateReadingTime(body),
      body,
      html
    });
  }

  // Sort descending by date
  return posts.sort((a, b) => {
    if (!a.date) return 1;
    if (!b.date) return -1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

export function getPostBySlug(slug) {
  const posts = getAllPosts();
  return posts.find((p) => p.slug === slug);
}
