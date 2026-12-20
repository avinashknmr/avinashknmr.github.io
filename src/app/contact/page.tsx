import { Mail, Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";
import { MastodonIcon, BlueskyIcon, MediumIcon } from "@/components/Icons";

export default function ContactPage() {
    return (
        <div className="py-20 md:py-32 max-w-2xl mx-auto text-center space-y-12">
            <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50">Get in Touch</h1>
                <p className="text-xl text-zinc-600 dark:text-zinc-400">
                    I'm always open to discussing new opportunities, data science trends, or just chatting about movies and travel.
                </p>
            </div>

            <div className="flex justify-center items-center space-x-8">
                <Link href="mailto:avinash.eee@gmail.com" className="group flex flex-col items-center space-y-2">
                    <div className="p-4 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                        <Mail size={32} />
                    </div>
                    <span className="font-medium">Email</span>
                </Link>
                <Link href="https://linkedin.com/in/avinashkanumuru" target="_blank" className="group flex flex-col items-center space-y-2">
                    <div className="p-4 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 group-hover:scale-110 transition-transform">
                        <Linkedin size={32} />
                    </div>
                    <span className="font-medium">LinkedIn</span>
                </Link>
                <Link href="https://twitter.com/avinashknmr" target="_blank" className="group flex flex-col items-center space-y-2">
                    <div className="p-4 rounded-full bg-zinc-100 dark:bg-blue-900/30 text-zinc-900 dark:text-zinc-100 group-hover:scale-110 transition-transform">
                        <Twitter size={32} />
                    </div>
                    <span className="font-medium">Twitter</span>
                </Link>
                <Link href="https://avinashknmr.medium.com" target="_blank" className="group flex flex-col items-center space-y-2">
                    <div className="p-4 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-500 dark:text-blue-300 group-hover:scale-110 transition-transform">
                        <MediumIcon size={32} />
                    </div>
                    <span className="font-medium">Medium</span>
                </Link>
                <Link href="https://mastodon.social/@avinash@me.dm" target="_blank" className="group flex flex-col items-center space-y-2">
                    <div className="p-4 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 group-hover:scale-110 transition-transform">
                        <MastodonIcon size={32} />
                    </div>
                    <span className="font-medium">Mastodon</span>
                </Link>
                <Link href="https://bsky.app/profile/avinashknmr.bsky.social" target="_blank" className="group flex flex-col items-center space-y-2">
                    <div className="p-4 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-500 dark:text-blue-300 group-hover:scale-110 transition-transform">
                        <BlueskyIcon size={32} />
                    </div>
                    <span className="font-medium">Bluesky</span>
                </Link>
            </div>

            <div className="bg-zinc-50 dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                <p className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-2">Direct Contact</p>
                <p className="text-zinc-600 dark:text-zinc-400 text-2xl font-bold">+91 88846 33330</p>
            </div>
        </div>
    );
}
