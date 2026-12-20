import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = {
    title: "Portfolio | Avinash Kanumuru",
    description: "Products and websites I've designed, built and shipped.",
};

export default function PortfolioPage() {
    return (
        <div className="py-12">
            <div className="mb-12">
                <h1 className="text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-4">Portfolio</h1>
                <p className="text-xl text-zinc-600 dark:text-zinc-400">
                    Products and websites I&apos;ve designed, built and shipped.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                    <ProjectCard key={project.url} project={project} />
                ))}
            </div>
        </div>
    );
}
