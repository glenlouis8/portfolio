"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { useIsTouch, useReducedMotion } from "@/lib/use-reduced-motion";

interface HeroSectionProps {
    data: { name: string; summary: string; currentlyBuilding?: string; github?: string; linkedin?: string };
}

export function HeroSection({ data }: HeroSectionProps) {
    const ref = useRef<HTMLElement>(null);
    const reduced = useReducedMotion();
    // Phones: the hero is taller than the screen, so fading it on scroll would hide unread content.
    const touch = useIsTouch();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    // Reduced motion: freeze the scene by mapping progress to a constant.
    const progress = useTransform(scrollYProgress, (v) => (reduced ? 0 : v));

    // Photo drifts down slower than the page and slowly zooms: depth without scroll-jacking.
    const bgY = useTransform(progress, [0, 1], ["0%", "15%"]);
    const bgScale = useTransform(progress, [0, 1], [1, 1.06]);
    const contentY = useTransform(progress, (v) => (touch ? 0 : v * -80));
    const contentOpacity = useTransform(progress, (v) => (touch ? 1 : Math.max(0, 1 - v / 0.7)));

    return (
        <section ref={ref} data-nav-dark className="relative sm:min-h-[100svh] overflow-hidden flex items-center pt-24 pb-14 sm:pb-20 lg:pt-32 lg:pb-28">
            {/* Scenery: SF skyline at dusk (Unsplash, Calvin Ma) */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-x-0 -top-[15%] bottom-0">
                    <Image src="/hero-sf.jpg" alt="" fill priority quality={90} sizes="100vw" className="object-cover object-[50%_65%]" />
                </motion.div>
                <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(7,13,28,0.95)_0%,rgba(7,13,28,0.84)_45%,rgba(7,13,28,0.32)_100%)]" />
                <div className="absolute inset-0 bg-slate-950/25 lg:bg-transparent" />
                <div className="absolute inset-0 grain opacity-[0.08] mix-blend-overlay" />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
            </div>

            {/* Content */}
            <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10 container mx-auto px-6">
                <div className="grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-20 items-center">
                    <div className="text-[#eef1f5] order-2 lg:order-1">
                        <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="inline-flex items-center gap-2 text-balance text-sm text-[#eef1f5]/90 mb-4 sm:mb-6"
                        >
                            <span className="relative lg:hidden w-9 h-9 rounded-full overflow-hidden ring-1 ring-white/30 shrink-0">
                                <Image src="/photo.jpg" alt="" fill sizes="36px" className="object-cover" />
                            </span>
                            <span className="hidden lg:block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            {data.name} · Open to AI / ML engineer roles
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.03, ease: [0.16, 1, 0.3, 1] }}
                            className="font-serif text-[clamp(2.25rem,11vw,3rem)] sm:text-6xl md:text-7xl leading-[0.98] max-w-3xl"
                        >
                            AI engineer building <em className="text-primary-300">production AI systems.</em>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.08 }}
                            className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-[#eef1f5]/95 max-w-xl leading-relaxed"
                        >
                            {data.summary} {data.currentlyBuilding}
                        </motion.p>

                        <motion.ul
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.4, delay: 0.12 }}
                            className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#eef1f5]/85"
                        >
                            <li>US work authorization · OPT (STEM eligible)</li>
                            <li>Buffalo, NY · open to relocate</li>
                            <li>Future H-1B sponsorship required</li>
                        </motion.ul>

                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.18 }}
                            className="mt-5 sm:mt-7 flex flex-wrap items-center gap-2 sm:gap-3"
                        >
                            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 max-[370px]:w-full max-[370px]:justify-center rounded-full bg-[#eef1f5] text-[#0e1420] text-sm font-medium hover:bg-white transition-colors">
                                View resume <ArrowUpRight size={16} />
                            </a>
                            <Link href="#projects" className="inline-flex items-center gap-2 px-5 py-3 max-[370px]:w-full max-[370px]:justify-center rounded-full border border-[#eef1f5]/40 text-sm hover:bg-[#eef1f5]/10 transition-colors">
                                Explore projects
                            </Link>
                            {data.github && (
                                <a href={`https://${data.github}`} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-3 rounded-full border border-[#eef1f5]/40 hover:bg-[#eef1f5]/10 transition-colors">
                                    <Github size={16} />
                                </a>
                            )}
                            {data.linkedin && (
                                <a href={`https://${data.linkedin}`} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-3 rounded-full border border-[#eef1f5]/40 hover:bg-[#eef1f5]/10 transition-colors">
                                    <Linkedin size={16} />
                                </a>
                            )}
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.07, ease: [0.16, 1, 0.3, 1] }}
                        className="hidden lg:block order-1 lg:order-2 relative w-44 sm:w-60 lg:w-[340px] aspect-[4/5] rounded-2xl overflow-hidden ring-1 ring-white/20 shadow-2xl shadow-black/40"
                    >
                        <Image src="/photo.jpg" alt={data.name} fill priority sizes="340px" className="object-cover" />
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
