import { getPost, getAllPostSlugs } from "@/lib/blog";
import Link from "next/link";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { notFound } from "next/navigation";

// Generate static params for all posts
export async function generateStaticParams() {
    const slugs = await getAllPostSlugs();
    return slugs.map((slug) => ({
        slug,
    }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await getPost(slug);

    if (!post) {
        return notFound();
    }

    return (
        <article className="py-12 max-w-3xl mx-auto">
            <Link
                href="/blog"
                className="inline-flex items-center text-sm text-zinc-500 hover:text-blue-600 mb-8 transition-colors"
            >
                <ArrowLeft size={16} className="mr-2" /> Back to Blog
            </Link>

            <header className="mb-10">
                <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-6 leading-tight">
                    {post.title}
                </h1>

                <div className="flex flex-wrap items-center gap-6 text-zinc-500 text-sm">
                    {post.date && (
                        <div className="flex items-center">
                            <Calendar size={16} className="mr-2" />
                            {new Date(post.date).toLocaleDateString(undefined, {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </div>
                    )}
                    {post.reading_time && (
                        <div>{post.reading_time} min read</div>
                    )}
                    {post.tags && post.tags.length > 0 && (
                        <div className="flex items-center gap-2">
                            <Tag size={16} />
                            {post.tags.map(tag => (
                                <span key={tag} className="bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded text-xs">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </header>

            {post.coverImage && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-auto rounded-2xl mb-10 shadow-lg"
                />
            )}

            <div
                className="prose prose-zinc dark:prose-invert max-w-none prose-lg prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-600"
                dangerouslySetInnerHTML={{ __html: post.html || '' }}
            />
        </article>
    );
}
