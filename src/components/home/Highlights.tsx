const stats = [
    { value: "14+", label: "Years in data, AI & analytics" },
    { value: "4", label: "Industries: retail, fintech, banking, energy" },
    { value: "40U40", label: "Data Scientist, Analytics India Mag 2025" },
    { value: "MBA", label: "MDI Gurgaon & ESCP Business School, Paris" },
];

const companies = ["Best Buy", "Niyo", "Standard Chartered", "HSBC", "Schlumberger", "Wipro"];

export function Highlights() {
    return (
        <section className="space-y-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-200 dark:bg-zinc-800">
                {stats.map((s) => (
                    <div key={s.label} className="bg-white dark:bg-zinc-900 p-6 md:p-8">
                        <div className="text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
                            {s.value}
                        </div>
                        <div className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{s.label}</div>
                    </div>
                ))}
            </div>

            <div className="text-center">
                <p className="text-xs font-semibold tracking-widest uppercase text-zinc-500 mb-4">
                    Where I&apos;ve led and built
                </p>
                <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
                    {companies.map((c) => (
                        <span key={c} className="text-lg md:text-xl font-bold text-zinc-400 dark:text-zinc-500">
                            {c}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
