"use client";

import { PortfolioData } from "@/types";

interface FooterProps {
    data: PortfolioData["basics"];
}

export function Footer({ data }: FooterProps) {
    return (
        <footer className="py-8 border-t border-slate-100 bg-white text-center">
            <div className="container mx-auto px-4">
                <p className="text-slate-500 text-sm font-medium">
                    © {new Date().getFullYear()} {data.name}. All rights reserved.
                </p>
                <p className="text-slate-400 text-xs mt-2">
                    Built with Next.js, Tailwind CSS & Framer Motion
                </p>
            </div>
        </footer>
    );
}
