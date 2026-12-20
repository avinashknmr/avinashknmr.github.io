import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
    const host = new URL(project.url).hostname.replace(/^www\./, "");

    return (
        <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col h-full border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 hover:shadow-lg hover:-translate-y-1 transition-all"
        >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800">
                <Image
                    src={project.image}
                    alt={`Screenshot of ${project.name}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
            </div>
            <div className="flex-1 p-6 flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-1">
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {project.name}
                    </h3>
                    <ArrowUpRight
                        size={20}
                        className="flex-shrink-0 text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                    />
                </div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-3">{project.tagline}</p>
                <p className="text-zinc-600 dark:text-zinc-400 mb-4 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-2 py-1 rounded text-xs"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 text-sm font-medium text-blue-600 dark:text-blue-400">
                    {host}
                </div>
            </div>
        </a>
    );
}
