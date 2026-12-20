"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        role: "Associate Director of AI – Engineering & Operations",
        company: "Best Buy India",
        period: "Jun 2025 - Present",
        description: "Leading AI engineering and operations initiatives."
    },
    {
        role: "Senior Manager – Data Science & Engineering",
        company: "Niyo",
        period: "Sep 2022 - May 2025",
        description: "Led data science and engineering teams to build scalable fintech solutions."
    },
    {
        role: "Manager – Advanced Analytics AI/ML",
        company: "Standard Chartered",
        period: "Mar 2021 - Sep 2022",
        description: "Managed advanced analytics projects and AI/ML implementations."
    },
    {
        role: "Lead Manager / AVP – Business Consulting",
        company: "HSBC",
        period: "Oct 2014 - Mar 2021",
        description: "Provided business consulting and led data-driven strategies for over 7 years."
    },
    {
        role: "Research Analyst",
        company: "Schlumberger",
        period: "Oct 2013 - Mar 2014",
        description: "Conducted research and analysis in the energy sector."
    },
    {
        role: "Senior Data Engineer",
        company: "Wipro",
        period: "Jul 2009 - Jun 2012",
        description: "Developed and maintained data pipelines and infrastructure."
    }
];

export function WorkEvents() {
    return (
        <section className="py-12">
            <h2 className="text-3xl font-bold mb-8 text-zinc-900 dark:text-zinc-50">Experience</h2>
            <div className="space-y-10">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex flex-col md:flex-row md:items-start md:justify-between border-l-2 border-zinc-200 dark:border-zinc-800 pl-6 relative"
                    >
                        <div className="absolute w-3 h-3 bg-blue-600 rounded-full -left-[7px] top-1.5" />
                        <div className="mb-2 md:mb-0 md:w-1/4 pr-4">
                            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{exp.company}</h3>
                            <span className="text-sm font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase block mt-2">
                                {exp.period}
                            </span>
                        </div>
                        <div className="md:w-3/4">
                            <h4 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200">{exp.role}</h4>
                            <p className="mt-2 text-zinc-600 dark:text-zinc-400">{exp.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
