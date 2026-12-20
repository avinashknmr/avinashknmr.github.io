import { Compass, Database, Sparkles, Users } from "lucide-react";

const areas = [
    {
        icon: Compass,
        title: "AI Strategy & Operations",
        body: "Setting the direction for AI engineering and operations, and turning it into a roadmap that teams can ship and run reliably.",
    },
    {
        icon: Database,
        title: "Data Platforms & Engineering",
        body: "Building scalable data platforms and pipelines, grounded in hands-on data engineering that started my career.",
    },
    {
        icon: Sparkles,
        title: "Applied ML & Generative AI",
        body: "Taking machine learning and generative AI from prototype to production in regulated, high-scale businesses.",
    },
    {
        icon: Users,
        title: "Building High-Performing Teams",
        body: "Hiring, growing and leading data scientists and engineers, and pairing technical depth with business consulting experience.",
    },
];

export function FocusAreas() {
    return (
        <section>
            <div className="mb-10 max-w-2xl">
                <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-3">What I Lead</h2>
                <p className="text-lg text-zinc-600 dark:text-zinc-400">
                    Where strategy, engineering and people meet.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {areas.map(({ icon: Icon, title, body }) => (
                    <div
                        key={title}
                        className="p-6 md:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
                    >
                        <div className="inline-flex p-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
                            <Icon size={22} />
                        </div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">{title}</h3>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{body}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
