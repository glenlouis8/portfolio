"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import Magnetic from "./magnetic";


const navLinks = [
    { name: "Projects", href: "/#projects" },
    { name: "Experience", href: "/#experience" },
    { name: "Skills", href: "/#skills" },
    { name: "Education", href: "/#education" },
    { name: "Contact", href: "/#contact" },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 px-6",
                isScrolled ? "bg-slate-950/80 backdrop-blur-xl border-b border-white/5 py-4" : "py-6"
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
                {/* Logo */}
                <Magnetic>
                    <Link
                        href="/"
                        className="relative group shrink-0"
                    >
                        <span className="text-lg md:text-2xl font-black font-oswald tracking-tighter text-white group-hover:text-primary-400 transition-colors uppercase whitespace-nowrap">
                            MARIAN <span className="text-primary-500">GLEN</span> LOUIS
                        </span>
                        <motion.div
                            className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-500 group-hover:w-full transition-all duration-300"
                        />
                    </Link>
                </Magnetic>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-1 p-1 rounded-full glass border border-white/10 relative overflow-hidden">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="relative px-6 py-2 rounded-full text-sm font-bold text-slate-300 hover:text-white transition-all duration-300 group/nav"
                        >
                            <span className="relative z-10">{link.name}</span>
                            <motion.div
                                className="absolute inset-0 bg-white/10 rounded-full opacity-0 group-hover/nav:opacity-100 transition-opacity"
                                layoutId="nav-bg"
                            />
                        </Link>
                    ))}
                </div>

                {/* Social Icons */}
                <div className="hidden md:flex items-center gap-4">
                    <Magnetic>
                        <Link
                            href="https://github.com/rockyglen"
                            target="_blank"
                            className="p-2 text-slate-400 hover:text-white transition-colors"
                        >
                            <Github size={20} />
                        </Link>
                    </Magnetic>
                    <Magnetic>
                        <Link
                            href="https://linkedin.com/in/marian-glen-louis"
                            target="_blank"
                            className="p-2 text-slate-400 hover:text-white transition-colors"
                        >
                            <Linkedin size={20} />
                        </Link>
                    </Magnetic>
                    <Magnetic>
                        <Link
                            href="#contact"
                            className="px-6 py-2 rounded-full bg-primary-500 text-black font-black text-sm uppercase tracking-wider hover:bg-white transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                        >
                            Let&apos;s Talk
                        </Link>
                    </Magnetic>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 glass mt-4 mx-6 p-6 rounded-3xl border border-white/10"
                    >
                        <div className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-xl font-bold text-slate-300 hover:text-white py-2 border-b border-white/5"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="flex gap-6 mt-4">
                                <Link href="https://github.com/rockyglen" target="_blank" className="text-slate-400 hover:text-white"><Github size={24} /></Link>
                                <Link href="https://linkedin.com/in/marian-glen-louis" target="_blank" className="text-slate-400 hover:text-white"><Linkedin size={24} /></Link>
                                <Link href="mailto:glen.louis08@gmail.com" className="text-slate-400 hover:text-white"><Mail size={24} /></Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
