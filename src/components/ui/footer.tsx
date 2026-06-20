"use client";

import { PortfolioData } from "@/types";

interface FooterProps {
    data: PortfolioData["basics"];
}

export function Footer({ data }: FooterProps) {
    return (
        <footer className="py-8 md:py-12 bg-slate-950 border-t border-white/5 text-center">
            <div className="container mx-auto px-6">
                <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">
                    © {new Date().getFullYear()} · {data.name}
                </p>
                <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.3em]">
                    Engineered with Next.js, Tailwind v4 &amp; Framer Motion
                </p>
                <p className="text-slate-800 text-[10px] font-mono tracking-widest mt-3 hover:text-slate-600 transition-colors">
                    Press / for terminal
                </p>
            </div>
        </footer>
    );
}
