import Link from "next/link";
import { Linkedin, Mail } from "lucide-react";

export function ContactCTA() {
    return (
        <section className="rounded-3xl bg-zinc-900 dark:bg-zinc-900 border border-zinc-800 px-6 py-12 md:px-12 md:py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Let&apos;s talk</h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-8">
                Open to conversations on AI strategy, data leadership and building high-performing teams.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
                <Link
                    href="mailto:avinash.eee@gmail.com"
                    className="inline-flex items-center px-6 py-3 rounded-full bg-white text-zinc-900 font-medium transition-transform hover:scale-105"
                >
                    <Mail size={18} className="mr-2" /> Email me
                </Link>
                <Link
                    href="https://linkedin.com/in/avinashkanumuru"
                    target="_blank"
                    className="inline-flex items-center px-6 py-3 rounded-full border border-zinc-700 text-white font-medium transition-transform hover:scale-105 hover:bg-zinc-800"
                >
                    <Linkedin size={18} className="mr-2" /> LinkedIn
                </Link>
            </div>
        </section>
    );
}
