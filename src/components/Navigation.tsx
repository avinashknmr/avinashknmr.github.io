"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X, Github, Linkedin, Twitter } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MastodonIcon, BlueskyIcon, MediumIcon } from "@/components/Icons";

const navItems = [
    // { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Portfolio", path: "/portfolio" },
    // { name: "Contact", path: "/contact" },
];

export function Navigation() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link href="/" className="font-bold text-xl tracking-tight text-zinc-900 dark:text-zinc-50">
                        Avinash Kanumuru
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-6">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                href={item.path}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400",
                                    pathname === item.path
                                        ? "text-blue-600 dark:text-blue-400"
                                        : "text-zinc-600 dark:text-zinc-400"
                                )}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <div className="h-4 w-px bg-zinc-300 dark:bg-zinc-700 mx-2" />
                        <div className="flex items-center space-x-4">
                            <Link href="https://github.com/avinashknmr" target="_blank" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
                                <Github size={20} />
                            </Link>
                            <Link href="https://linkedin.com/in/avinashkanumuru" target="_blank" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
                                <Linkedin size={20} />
                            </Link>
                            <Link href="https://twitter.com/avinashknmr" target="_blank" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
                                <Twitter size={20} />
                            </Link>
                            <Link href="https://avinashknmr.medium.com" target="_blank" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
                                <MediumIcon size={20} />
                            </Link>
                            <Link href="https://hachyderm.io/@avinashknmr" target="_blank" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
                                <MastodonIcon size={20} />
                            </Link>
                            <Link href="https://bsky.app/profile/avinashknmr.bsky.social" target="_blank" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
                                <BlueskyIcon size={20} />
                            </Link>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden"
                    >
                        <div className="px-4 py-4 space-y-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        "block text-base font-medium transition-colors",
                                        pathname === item.path
                                            ? "text-blue-600 dark:text-blue-400"
                                            : "text-zinc-600 dark:text-zinc-400"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
