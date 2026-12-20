import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import type { Post } from "@/lib/blog";

interface PostCardProps {
    post: Post;
}

export function PostCard({ post }: PostCardProps) {
    return (
        <div className="group flex flex-col h-full border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow bg-white dark:bg-zinc-900">
            <div className="flex-1 p-6 flex flex-col">
                {post.date && (
                    <div className="flex items-center text-sm text-zinc-500 mb-3">
                        <Calendar size={14} className="mr-2" />
                        {new Date(post.date).toLocaleDateString(undefined, {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </div>
                )}
                <Link href={`/blog/${post.slug}`} className="block group-hover:text-blue-600 transition-colors">
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-2 line-clamp-2">
                        {post.title}
                    </h3>
                </Link>
                <p className="text-zinc-600 dark:text-zinc-400 line-clamp-3 mb-4 flex-1">
                    {post.excerpt}
                </p>
                <div className="mt-auto pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                    >
                        Read Article <ArrowRight size={14} className="ml-1" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
