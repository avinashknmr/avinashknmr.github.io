"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Linkedin, MapPin } from "lucide-react";

export function Hero() {
    return (
        <section className="pt-12 pb-8 md:pt-20 md:pb-12">
            <div className="flex flex-col-reverse md:flex-row items-center gap-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex-1 space-y-6"
                >
                    <p className="text-sm font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400">
                        Associate Director of AI · Best Buy India
                    </p>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
                        Avinash Kanumuru
                    </h1>
                    <p className="text-2xl md:text-3xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500 dark:from-blue-400 dark:to-teal-300">
                        AI, Data Science & Engineering Leader
                    </p>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
                        I lead teams that turn data and AI into products and business outcomes. Over 14 years across
                        retail, fintech, global banking and energy, building scalable data platforms and
                        high-performing teams.
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 text-sm font-semibold">
                            <Award size={16} className="mr-1.5" />
                            40 Under 40 Data Scientist · Analytics India Mag (MLDS 2025)
                        </span>
                        <span className="inline-flex items-center text-sm text-zinc-500">
                            <MapPin size={16} className="mr-1.5" />
                            Bengaluru, India
                        </span>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-2">
                        <Link
                            href="https://linkedin.com/in/avinashkanumuru"
                            target="_blank"
                            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-medium transition-transform hover:scale-105"
                        >
                            <Linkedin size={18} className="mr-2" /> Connect on LinkedIn
                        </Link>
                        <Link
                            href="#experience"
                            className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-medium transition-transform hover:scale-105 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                        >
                            Leadership Journey <ArrowRight size={18} className="ml-2" />
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden shadow-2xl flex-shrink-0 border-4 border-white dark:border-zinc-800"
                >
                    <Image src="/avinash.jpg" alt="Avinash Kanumuru" fill className="object-cover" priority />
                </motion.div>
            </div>
        </section>
    );
}
