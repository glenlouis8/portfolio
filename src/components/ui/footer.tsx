"use client";

import { PortfolioData } from "@/types";

interface FooterProps {
    data: PortfolioData["basics"];
}

export function Footer({ data }: FooterProps) {
    return (
        <footer className="py-8 md:py-12 bg-white dark:bg-slate-950 border-t border-slate-900/5 dark:border-white/5 text-center">
            <div className="container mx-auto px-6">
                <p className="text-slate-600 dark:text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">
                    © {new Date().getFullYear()} · {data.name}
                </p>
                <p className="text-slate-400 dark:text-slate-600 text-[10px] font-black uppercase tracking-[0.3em]">
                    Engineered with Next.js, Tailwind v4 &amp; Framer Motion
                </p>
            </div>
        </footer>
    );
}
