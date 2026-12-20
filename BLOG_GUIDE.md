# Blog Management Guide

This blog uses a **markdown-based system** instead of Ghost CMS. Blog posts are stored as markdown files in the `content/posts` directory.

## Adding a New Blog Post

1. Create a new `.md` file in `content/posts/` directory
2. Use the following frontmatter format:

```markdown
---
title: "Your Post Title"
date: "YYYY-MM-DD"
excerpt: "A brief summary of your post"
coverImage: "/path/to/image.jpg" # Optional
tags: ["tag1", "tag2", "tag3"] # Optional
---

# Your Post Content

Write your content here using markdown...
```

## Example Post

See `content/posts/watching-wandering-wondering.md` for a complete example.

## Frontmatter Fields

- **title** (required): The title of your blog post
- **date** (required): Publication date in YYYY-MM-DD format
- **excerpt** (required): A short summary shown on the blog listing page
- **coverImage** (optional): Path to a cover image
- **tags** (optional): Array of tags for categorization

## Markdown Features

You can use all standard markdown features:
- Headers (`#`, `##`, `###`)
- **Bold** and *italic* text
- Lists (ordered and unordered)
- Links `[text](url)`
- Images `![alt](url)`
- Code blocks with syntax highlighting
- Blockquotes
- And more!

## File Naming

- Use lowercase letters
- Use hyphens instead of spaces
- Example: `my-awesome-post.md`
- The filename becomes the URL slug: `/blog/my-awesome-post`

## Reading Time

Reading time is automatically calculated based on word count (200 words per minute average).

## Deployment

When you push changes to your repository, the blog posts will be automatically built and deployed as static pages.

## Benefits of This Approach

✅ **Version Control**: All posts are in Git  
✅ **No Database**: Static markdown files  
✅ **Fast**: Pre-rendered at build time  
✅ **Simple**: Just write markdown  
✅ **Portable**: Easy to migrate or backup  
✅ **No External Dependencies**: No Ghost server needed  

## Migrating from WordPress

To migrate your existing WordPress posts:
1. Export your WordPress content
2. Convert HTML to Markdown (tools like `turndown` can help)
3. Add proper frontmatter
4. Save as `.md` files in `content/posts/`
