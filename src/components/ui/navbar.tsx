"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Magnetic from "./magnetic";
import { ThemeToggle } from "./theme-toggle";


const navLinks = [
    { name: "Experience", href: "/#experience", id: "experience" },
    { name: "Projects", href: "/#projects", id: "projects" },
    { name: "Skills", href: "/#skills", id: "skills" },
    { name: "Contact", href: "/#contact", id: "contact" },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    // True while the nav overlaps a section marked data-nav-dark (dark photo backgrounds).
    const [overDark, setOverDark] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);
    const [activeSection, setActiveSection] = useState<string | null>(null);
    const pathname = usePathname();

    const isHomePage = pathname === "/";

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
            const probe = 40; // roughly the nav's vertical centre
            setOverDark(
                [...document.querySelectorAll("[data-nav-dark]")].some((el) => {
                    const r = el.getBoundingClientRect();
                    return r.top <= probe && r.bottom >= probe;
                })
            );
        };
        // First check waits a frame so page sections below the nav are laid out.
        const frame = requestAnimationFrame(handleScroll);
        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, [pathname]);

    // Active section detection via IntersectionObserver (home page only)
    useEffect(() => {
        if (!isHomePage) {
            const id = setTimeout(() => setActiveSection(null), 0);
            return () => clearTimeout(id);
        }

        const sectionIds = navLinks.map((l) => l.id);
        const observers: IntersectionObserver[] = [];

        // Track intersection ratios for each section
        const ratios: Record<string, number> = {};

        const pickMostVisible = () => {
            let best: string | null = null;
            let bestRatio = 0;
            for (const id of sectionIds) {
                if ((ratios[id] ?? 0) > bestRatio) {
                    bestRatio = ratios[id];
                    best = id;
                }
            }
            setActiveSection(bestRatio > 0 ? best : null);
        };

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;

            const observer = new IntersectionObserver(
                ([entry]) => {
                    ratios[id] = entry.intersectionRatio;
                    pickMostVisible();
                },
                { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1.0], rootMargin: "-10% 0px -10% 0px" }
            );
            observer.observe(el);
            observers.push(observer);
        });

        return () => observers.forEach((o) => o.disconnect());
    }, [isHomePage]);

    useEffect(() => {
        if (!mobileMenuOpen) return;
        const desktop = window.matchMedia("(min-width: 64rem)");
        const closeOnResize = () => {
            if (desktop.matches) setMobileMenuOpen(false);
        };
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setMobileMenuOpen(false);
        };
        const root = document.documentElement;
        const overflow = root.style.overflow;
        root.style.overflow = "hidden";
        desktop.addEventListener("change", closeOnResize);
        window.addEventListener("keydown", closeOnEscape);
        return () => {
            root.style.overflow = overflow;
            desktop.removeEventListener("change", closeOnResize);
            window.removeEventListener("keydown", closeOnEscape);
        };
    }, [mobileMenuOpen]);

    return (
        <>
            <motion.nav
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                    "fixed top-0 left-0 right-0 z-[900] transition-all duration-500 px-4 sm:px-6",
                    isScrolled
                        ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-900/5 dark:border-white/5 py-4"
                        : "py-3 lg:py-6",
                    overDark && !mobileMenuOpen && "dark"
                )}
            >
                <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
                    {/* Logo */}
                    <Magnetic>
                        <Link href="/" className="relative group shrink-0">
                            <span className="font-serif text-2xl md:text-[28px] leading-none text-slate-900 dark:text-white group-hover:text-primary-400 transition-colors whitespace-nowrap">
                                Glen Louis
                            </span>
                            <motion.div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-500 group-hover:w-full transition-all duration-300" />
                        </Link>
                    </Magnetic>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1 p-1 rounded-full glass border border-slate-900/10 dark:border-white/10 relative overflow-hidden">
                        {navLinks.map((link) => {
                            const isActive = isHomePage && activeSection === link.id;
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={cn(
                                        "relative px-6 py-2 rounded-full text-sm font-bold transition-colors duration-300",
                                        isActive ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                                    )}
                                    onMouseEnter={() => setHoveredLink(link.name)}
                                    onMouseLeave={() => setHoveredLink(null)}
                                >
                                    <span className="relative z-10">{link.name}</span>

                                    {/* Persistent active indicator */}
                                    {isActive && (
                                        <motion.div
                                            className="absolute inset-0 bg-primary-500/20 border border-primary-500/40 rounded-full"
                                            layoutId="nav-active"
                                            transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                        />
                                    )}

                                    {/* Hover indicator (only when not active) */}
                                    {!isActive && hoveredLink === link.name && (
                                        <motion.div
                                            className="absolute inset-0 bg-slate-900/10 dark:bg-white/10 rounded-full"
                                            layoutId="nav-bg"
                                            transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Social Icons */}
                    <div className="hidden lg:flex items-center gap-4">
                        <ThemeToggle />
                        <Magnetic>
                            <Link
                                href="https://github.com/glenlouis8"
                                target="_blank"
                                aria-label="GitHub profile"
                                className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                            >
                                <Github size={20} />
                            </Link>
                        </Magnetic>
                        <Magnetic>
                            <Link
                                href="https://linkedin.com/in/marian-glen-louis"
                                target="_blank"
                                aria-label="LinkedIn profile"
                                className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                            >
                                <Linkedin size={20} />
                            </Link>
                        </Magnetic>
                    </div>
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto lg:ml-0 px-4 py-2 rounded-full bg-foreground text-background text-sm font-medium hover:bg-primary-400 transition-colors whitespace-nowrap"
                    >
                        Resume ↗
                    </a>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden grid size-11 place-items-center text-slate-900 dark:text-white z-[60] relative"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-expanded={mobileMenuOpen}
                        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            {mobileMenuOpen ? (
                                <motion.span
                                    key="close"
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <X size={28} />
                                </motion.span>
                            ) : (
                                <motion.span
                                    key="open"
                                    initial={{ rotate: 90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: -90, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <Menu size={28} />
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Full-Screen Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", stiffness: 300, damping: 35 }}
                        data-lenis-prevent
                        className="fixed inset-0 z-[890] pt-20 overflow-y-auto overscroll-contain bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl flex flex-col lg:hidden"
                    >


                        {/* Nav Links */}
                        <nav className="flex-1 flex flex-col justify-center px-6 sm:px-8 [@media(max-height:540px)]:flex-none">
                            <div className="grid gap-2 [@media(max-height:540px)_and_(min-width:560px)]:grid-cols-2 [@media(max-height:540px)]:gap-x-8">
                                {navLinks.map((link, index) => {
                                    const isActive = isHomePage && activeSection === link.id;
                                    const num = String(index + 1).padStart(2, "0");
                                    return (
                                        <motion.div
                                            key={link.name}
                                            initial={{ opacity: 0, x: 40 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 40 }}
                                            transition={{
                                                delay: index * 0.07,
                                                duration: 0.4,
                                                ease: [0.22, 1, 0.36, 1],
                                            }}
                                        >
                                            <Link
                                                href={link.href}
                                                className={cn(
                                                    "flex items-center gap-4 py-4 [@media(max-height:540px)]:py-2 border-b border-slate-900/5 dark:border-white/5 group",
                                                    isActive ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"
                                                )}
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                <span className="text-xs font-bold font-oswald text-primary-500 w-6 shrink-0">
                                                    {num}
                                                </span>
                                                <span
                                                    className={cn(
                                                        "text-3xl font-medium font-oswald tracking-tight group-hover:text-slate-900 dark:group-hover:text-white transition-colors",
                                                        isActive && "text-slate-900 dark:text-white"
                                                    )}
                                                >
                                                    {link.name}
                                                </span>
                                                {isActive && (
                                                    <span className="ml-auto w-2 h-2 rounded-full bg-primary-500 shrink-0" />
                                                )}
                                            </Link>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </nav>

                        {/* Bottom: Social Icons + CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ delay: 0.35, duration: 0.4 }}
                            className="px-8 pt-4 pb-10 flex flex-col gap-6 [@media(max-height:540px)]:pb-5 [@media(max-height:540px)]:gap-3"
                        >
                            <Link
                                href="/#contact"
                                className="w-full text-center px-6 py-4 rounded-full bg-foreground text-background text-sm hover:bg-primary-500 transition-all duration-300"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Let&apos;s Talk
                            </Link>
                            <div className="flex gap-6 justify-center items-center">
                                <Link
                                    href="https://github.com/glenlouis8"
                                    target="_blank"
                                    aria-label="GitHub profile"
                                    className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                                >
                                    <Github size={24} />
                                </Link>
                                <Link
                                    href="https://linkedin.com/in/marian-glen-louis"
                                    target="_blank"
                                    aria-label="LinkedIn profile"
                                    className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                                >
                                    <Linkedin size={24} />
                                </Link>
                                <Link
                                    href="mailto:glen.louis08@gmail.com"
                                    aria-label="Send email"
                                    className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                                >
                                    <Mail size={24} />
                                </Link>
                                <ThemeToggle />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
