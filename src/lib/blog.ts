import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const postsDirectory = path.join(process.cwd(), 'content/posts');

export interface Post {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    coverImage?: string;
    tags?: string[];
    content?: string;
    html?: string;
    reading_time?: number;
}

// Calculate reading time (average 200 words per minute)
function calculateReadingTime(content: string): number {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    return Math.ceil(wordCount / wordsPerMinute);
}

export async function getPosts(): Promise<Post[]> {
    try {
        // Ensure directory exists
        if (!fs.existsSync(postsDirectory)) {
            console.warn('Posts directory does not exist');
            return [];
        }

        const fileNames = fs.readdirSync(postsDirectory);
        const allPostsData = fileNames
            .filter(fileName => fileName.endsWith('.md'))
            .map(fileName => {
                const slug = fileName.replace(/\.md$/, '');
                const fullPath = path.join(postsDirectory, fileName);
                const fileContents = fs.readFileSync(fullPath, 'utf8');
                const { data, content } = matter(fileContents);

                return {
                    slug,
                    title: data.title || 'Untitled',
                    date: data.date || new Date().toISOString(),
                    excerpt: data.excerpt || '',
                    coverImage: data.coverImage || null,
                    tags: data.tags || [],
                    reading_time: calculateReadingTime(content),
                } as Post;
            });

        // Sort posts by date (newest first)
        return allPostsData.sort((a, b) => {
            return new Date(b.date).getTime() - new Date(a.date).getTime();
        });
    } catch (error) {
        console.error('Error fetching posts:', error);
        return [];
    }
}

export async function getPost(slug: string): Promise<Post | null> {
    try {
        const fullPath = path.join(postsDirectory, `${slug}.md`);

        if (!fs.existsSync(fullPath)) {
            return null;
        }

        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const { data, content } = matter(fileContents);

        // Convert markdown to HTML
        const processedContent = await remark()
            .use(html, { sanitize: false })
            .process(content);
        const contentHtml = processedContent.toString();

        return {
            slug,
            title: data.title || 'Untitled',
            date: data.date || new Date().toISOString(),
            excerpt: data.excerpt || '',
            coverImage: data.coverImage || null,
            tags: data.tags || [],
            content,
            html: contentHtml,
            reading_time: calculateReadingTime(content),
        };
    } catch (error) {
        console.error(`Error fetching post ${slug}:`, error);
        return null;
    }
}

export async function getAllPostSlugs(): Promise<string[]> {
    try {
        if (!fs.existsSync(postsDirectory)) {
            return [];
        }

        const fileNames = fs.readdirSync(postsDirectory);
        return fileNames
            .filter(fileName => fileName.endsWith('.md'))
            .map(fileName => fileName.replace(/\.md$/, ''));
    } catch (error) {
        console.error('Error getting post slugs:', error);
        return [];
    }
}
