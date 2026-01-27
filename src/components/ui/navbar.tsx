"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { MagneticButton } from "./magnetic-button";

const navItems = [
    { name: "Home", href: "#home" },
    { name: "Work", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
];

export function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 20);
    });

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={cn(
                "fixed top-0 inset-x-0 z-50 w-full px-4 sm:px-6 lg:px-12 py-4 transition-all duration-300 pointer-events-none"
            )}
        >
            <div
                className={cn(
                    "max-w-fit mx-auto pointer-events-auto transition-all duration-300 flex items-center justify-between gap-4 md:gap-8",
                    scrolled || mobileMenuOpen
                        ? "bg-white/90 backdrop-blur-md border border-black/5 px-6 py-2 rounded-full shadow-lg"
                        : "bg-transparent px-6 py-2 border border-transparent"
                )}
            >
                <div className="hidden md:flex items-center space-x-1">
                    {navItems.map((item) => (
                        <MagneticButton key={item.name}>
                            <Link
                                href={item.href}
                                className="px-4 py-2 text-sm font-bold font-oswald tracking-widest text-slate-900 hover:text-black hover:bg-[#3b82f6] uppercase transition-colors inline-block rounded-md"
                            >
                                {item.name}
                            </Link>
                        </MagneticButton>
                    ))}

                    <MagneticButton>
                        <Link
                            href="mailto:rockyglen86@gmail.com"
                            className="ml-4 px-5 py-2.5 rounded-full bg-black text-white font-oswald font-bold text-sm tracking-wide uppercase hover:bg-[#3b82f6] hover:text-black transition-colors"
                        >
                            Let's Talk
                        </Link>
                    </MagneticButton>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden relative z-50 pointer-events-auto">
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="text-black bg-white/50 backdrop-blur-sm p-3 rounded-full border border-black/5 hover:bg-black hover:text-[#3b82f6] transition-colors focus:outline-none shadow-sm"
                    >
                        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-xl rounded-2xl border border-black/5 p-8 flex flex-col items-center space-y-6 z-40 md:hidden pointer-events-auto shadow-2xl"
                >
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="text-2xl font-oswald font-bold text-slate-900 hover:text-[#3b82f6] uppercase tracking-widest transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <div className="w-12 h-[1px] bg-slate-200 my-4"></div>
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xl font-oswald font-bold text-black flex items-center gap-2 hover:text-[#3b82f6] transition-colors"
                    >
                        Download Resume <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>
                    </a>
                </motion.div>
            )}
        </motion.nav>
    );
}
