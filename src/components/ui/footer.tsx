"use client";

import { PortfolioData } from "@/types";

interface FooterProps {
    data: PortfolioData["basics"];
}

export function Footer({ data }: FooterProps) {
    return (
        <footer className="py-8 border-t border-foreground/10">
            <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-foreground/50">
                <p>© {new Date().getFullYear()} {data.name}</p>
                <p>Built with Next.js and Framer Motion</p>
            </div>
        </footer>
    );
}
