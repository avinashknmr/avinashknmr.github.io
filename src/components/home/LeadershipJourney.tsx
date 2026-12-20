import Link from "next/link";
import { ArrowRight } from "lucide-react";

const roles = [
    {
        period: "2025 – Present",
        role: "Associate Director of AI – Engineering & Operations",
        company: "Best Buy India",
        industry: "Retail",
        current: true,
    },
    {
        period: "2022 – 2025",
        role: "Senior Manager – Data Science & Engineering",
        company: "Niyo",
        industry: "Fintech",
    },
    {
        period: "2021 – 2022",
        role: "Manager – Advanced Analytics AI/ML",
        company: "Standard Chartered",
        industry: "Banking",
    },
    {
        period: "2014 – 2021",
        role: "Lead Manager / AVP – Business Consulting",
        company: "HSBC",
        industry: "Banking",
    },
];

export function LeadershipJourney() {
    return (
        <section id="experience" className="scroll-mt-24">
            <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div className="max-w-2xl">
                    <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-3">Leadership Journey</h2>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400">
                        From data engineer to leading AI engineering and operations.
                    </p>
                </div>
                <Link
                    href="/about"
                    className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                    Full career & background <ArrowRight size={16} className="ml-1" />
                </Link>
            </div>

            <ol className="relative border-l-2 border-zinc-200 dark:border-zinc-800 space-y-10 ml-1.5">
                {roles.map((r) => (
                    <li key={r.company + r.period} className="pl-8 relative">
                        <span
                            className={
                                "absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-zinc-50 dark:border-zinc-950 " +
                                (r.current ? "bg-blue-600 ring-4 ring-blue-600/20" : "bg-zinc-400 dark:bg-zinc-600")
                            }
                        />
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                            <span className="text-sm font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400">
                                {r.period}
                            </span>
                            <span className="text-xs px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                                {r.industry}
                            </span>
                        </div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{r.role}</h3>
                        <p className="text-zinc-600 dark:text-zinc-400">{r.company}</p>
                    </li>
                ))}
                <li className="pl-8 relative">
                    <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-zinc-50 dark:border-zinc-950 bg-zinc-300 dark:bg-zinc-700" />
                    <p className="text-zinc-500">
                        Earlier: Research Analyst at Schlumberger · Senior Data Engineer at Wipro
                    </p>
                </li>
            </ol>
        </section>
    );
}
