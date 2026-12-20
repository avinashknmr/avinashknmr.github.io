import { WorkEvents } from "@/components/WorkEvents";
import { Mail, MapPin, Download } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="py-12 space-y-16">

            {/* Intro Section */}
            <section className="space-y-6">
                <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50">About Me</h1>
                <div className="prose prose-zinc dark:prose-invert max-w-none text-lg leading-relaxed">
                    <p>
                        I am a Data Science & Engineering Leader with over 14 years of experience.
                        Recently recognized as a <strong>40 Under 40 Data Scientist</strong> by Analytics India Mag at MLDS 2025.
                    </p>
                    <p>
                        Born and raised in Nellore, Andhra Pradesh, I moved to Hyderabad for my Bachelor's in Electrical and Electronics.
                        My career began at Wipro, but a global recession gave me time to pause and learn about life.
                        Seeking more, I pursued an MBA from MDI Gurgaon and a Master’s in European Business from ESCP Europe in Paris.
                        This international exposure was pivotal.
                    </p>
                    <p>
                        I've journeyed through roles at Schlumberger, HSBC, Standard Chartered, Niyo, and now Best Buy India.
                        Along the way, I'm married to Ramya and have a daughter named Ruthika.
                    </p>
                </div>
            </section>

            {/* Details Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-zinc-50 dark:bg-zinc-900 p-8 rounded-2xl">
                <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center">
                        <MapPin className="mr-2" /> Location
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-400">Bengaluru, India 🇮🇳</p>
                    <p className="text-sm text-zinc-500 mt-1">Native: Nellore, Andhra Pradesh</p>
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center">
                        <Mail className="mr-2" /> Contact
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-400">
                        <a href="mailto:avinash.eee@gmail.com" className="hover:text-blue-600 transition-colors">avinash.eee@gmail.com</a>
                    </p>
                    <p className="text-zinc-600 dark:text-zinc-400 mt-1">
                        +91 88846 33330
                    </p>
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-4">Education</h3>
                    <ul className="list-disc list-inside text-zinc-600 dark:text-zinc-400 space-y-1">
                        <li>MBA - MDI Gurgaon & ESCP Business School (Paris)</li>
                        <li>B.E. Electrical & Electronics - Vasavi College of Engineering</li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-4">Interests</h3>
                    <p className="text-zinc-600 dark:text-zinc-400">
                        Travel Enthusiast, Movie Buff, Digital Artist.
                    </p>
                </div>
            </section>

            {/* Work Timeline */}
            <WorkEvents />

        </div>
    );
}
