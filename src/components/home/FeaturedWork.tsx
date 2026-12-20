import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export function FeaturedWork() {
    return (
        <section>
            <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div className="max-w-2xl">
                    <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-3">Still Building</h2>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400">
                        I stay hands-on. A few products I&apos;ve designed, built and shipped myself.
                    </p>
                </div>
                <Link
                    href="/portfolio"
                    className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                    View full portfolio <ArrowRight size={16} className="ml-1" />
                </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {projects.slice(0, 3).map((p) => (
                    <ProjectCard key={p.url} project={p} />
                ))}
            </div>
        </section>
    );
}
