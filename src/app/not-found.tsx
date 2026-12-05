import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <main className="min-h-screen flex items-center text-foreground">
            <div className="container mx-auto px-6">
                <p className="text-sm text-foreground/50">404</p>
                <h1 className="mt-3 font-serif text-6xl md:text-8xl leading-[0.95]">
                    This page <em className="text-primary-400">doesn&apos;t exist.</em>
                </h1>
                <p className="mt-6 text-lg text-foreground/70 max-w-md">
                    The link might be old or mistyped. Everything else is on the home page.
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                    <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity">
                        <ArrowLeft size={16} /> Back home
                    </Link>
                    <Link href="/#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-foreground/25 text-sm hover:bg-foreground/5 transition-colors">
                        See projects
                    </Link>
                </div>
            </div>
        </main>
    );
}
