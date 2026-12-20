import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter for that clean, professional look
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Avinash Kanumuru | AI, Data Science & Engineering Leader",
  description: "Avinash Kanumuru, Associate Director of AI at Best Buy India. 14+ years leading data science, AI and data engineering across retail, fintech and banking.",
  icons: {
    icon: "/avinash.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className={cn(inter.className, "min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100")}>
        <Navigation />
        <main className="pt-24 pb-16 min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
