"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export function Hero() {
    return (
        <section className="py-20 md:py-32">
            <div className="flex flex-col-reverse md:flex-row items-center md:items-center gap-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex-1 space-y-6"
                >
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-2">
                        Hi, I'm
                    </h1>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500 dark:from-blue-400 dark:to-teal-300">
                        Avinash Kanumuru
                    </h1>
                    <p className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 font-medium">
                        AI, Data Science & Engineering Leader
                    </p>
                    <div className="inline-block px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 text-sm font-semibold mb-2">
                        🏆 40 Under 40 Data Scientist - Analytics India Mag (MLDS 2025)
                    </div>
                    <div className="flex items-center text-zinc-500 dark:text-zinc-500 mt-2">
                        <MapPin size={18} className="mr-2" />
                        <span>Bengaluru, India 🇮🇳</span>
                    </div>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
                        Over 14 years of experience building scalable data platforms and leading high-performing teams.
                        Passionate about Travel, Movies, and Digital Art.
                        Currently Associate Director of AI at Best Buy India.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <Link
                            href="/about"
                            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-medium transition-transform hover:scale-105"
                        >
                            More About Me <ArrowRight size={18} className="ml-2" />
                        </Link>
                        <Link
                            href="/portfolio"
                            className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-medium transition-transform hover:scale-105 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                        >
                            View My Work
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden shadow-2xl flex-shrink-0 border-4 border-white dark:border-zinc-800"
                >
                    <Image
                        src="/avinash.jpg"
                        alt="Avinash Kanumuru"
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>
            </div>
        </section>
    );
}
