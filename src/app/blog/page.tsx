import { getPosts } from "@/lib/blog";
import { PostCard } from "@/components/PostCard";

// Revalidate every hour
export const revalidate = 3600;

export default async function BlogPage() {
    const posts = await getPosts();

    return (
        <div className="py-12">
            <div className="mb-12">
                <h1 className="text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-4">Blog</h1>
                <p className="text-xl text-zinc-600 dark:text-zinc-400">
                    Thoughts on technology, movies, travel, and more.
                </p>
            </div>

            {posts.length === 0 ? (
                <p className="text-zinc-600 dark:text-zinc-400">No posts yet. Check back soon!</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {posts.map((post) => (
                        <PostCard key={post.slug} post={post} />
                    ))}
                </div>
            )}
        </div>
    );
}
