# Managing Blog Posts

This website automatically discovers and renders Markdown (`.md`) files placed inside the `src/posts/` directory, except this README.

## Adding a New Post

Create a new `.md` file in `src/posts/` (e.g., `src/posts/my-new-article.md`).

### Frontmatter Format

At the top of your markdown file, include YAML frontmatter block enclosed between `---`:

```markdown
---
title: "My New Article Title"
date: "2026-10-24"
description: "A short summary describing what this article covers."
tags: ["Automation", "Python", "DevOps"]
---

# My New Article Title

Write your article in standard Markdown here.

## Subheadings

Code snippets with syntax formatting:

```python
def hello_world():
    print("Automating workflows!")
```

- Lists
- Links
- Blockquotes
- Images & tables
```

### Features Supported

- **Markdown & GFM:** Headers, tables, task lists, links, bold/italic, code blocks.
- **Dynamic Tag Filtering:** Posts can be filtered by tag in the blog index.
- **Search:** Real-time search across titles, descriptions, and tags.
- **Reading Time Estimation:** Computed automatically based on word count.
- **Slug Routing:** Navigable directly via URLs like `#blog/my-new-article` or `#blog`.
