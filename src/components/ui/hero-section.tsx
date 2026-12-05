"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { useIsTouch, useReducedMotion } from "@/lib/use-reduced-motion";

interface HeroSectionProps {
    data: { name: string; summary: string; currentlyBuilding?: string; github?: string; linkedin?: string };
    /** Current role, e.g. "Volunteer Research Assistant, University at Buffalo" */
    current?: string;
    /** Flagship live demo shown as a primary button */
    demo?: { name: string; url: string };
}

// Plain-English proof a recruiter can read in a glance.
const STATS = [
    { value: "3+ yrs", label: "Industry experience" },
    { value: "$0.02", label: "Per full AWS security scan" },
    { value: "97.8%", label: "Answers grounded in sources" },
    { value: "52 → 59%", label: "Accuracy after fine-tuning a 7B LLM" },
];

export function HeroSection({ data, current, demo }: HeroSectionProps) {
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
        <section ref={ref} data-nav-dark className="relative min-h-screen min-h-[100dvh] overflow-hidden flex items-center pt-28 pb-44">
            {/* Scenery: SF skyline at dusk (Unsplash, Calvin Ma) */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-x-0 -top-[15%] bottom-0">
                    <Image src="/hero-sf.jpg" alt="" fill priority quality={90} sizes="100vw" className="object-cover object-[50%_65%]" />
                </motion.div>
                <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(7,13,28,0.88)_0%,rgba(7,13,28,0.65)_45%,rgba(7,13,28,0.25)_100%)]" />
                <div className="absolute inset-0 grain opacity-[0.12] mix-blend-overlay" />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
            </div>

            {/* Content */}
            <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10 container mx-auto px-6">
                <div className="grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-20 items-center">
                    <div className="text-[#eef1f5] order-2 lg:order-1">
                        <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#eef1f5]/70 mb-6"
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
                            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[0.98] max-w-3xl"
                        >
                            AI engineer who ships agents <em className="text-primary-300">and measures them.</em>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.25 }}
                            className="mt-6 text-lg md:text-xl text-[#eef1f5]/80 max-w-xl leading-relaxed"
                        >
                            {data.summary}
                        </motion.p>

                        <motion.ul
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.7, delay: 0.35 }}
                            className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#eef1f5]/65"
                        >
                            <li>✓ Authorized to work in the US (OPT, STEM)</li>
                            <li>Buffalo, NY · open to relocate</li>
                            {current && <li>Now: {current}</li>}
                        </motion.ul>

                        <motion.dl
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl border-t border-[#eef1f5]/20 pt-6"
                        >
                            {STATS.map((s) => (
                                <div key={s.label} className="flex flex-col-reverse">
                                    <dt className="mt-1 text-[11px] uppercase tracking-[0.15em] text-[#eef1f5]/55">{s.label}</dt>
                                    <dd className="font-serif text-3xl md:text-4xl">{s.value}</dd>
                                </div>
                            ))}
                        </motion.dl>

                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.55 }}
                            className="mt-10 flex flex-wrap items-center gap-3"
                        >
                            {demo && (
                                <a href={demo.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#eef1f5] text-[#0e1420] text-sm font-medium hover:bg-white transition-colors">
                                    Try {demo.name} live <ArrowRight size={16} />
                                </a>
                            )}
                            <Link href="#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#eef1f5]/40 text-sm hover:bg-[#eef1f5]/10 transition-colors">
                                See projects
                            </Link>
                            <Link href="/resume.pdf" target="_blank" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#eef1f5]/40 text-sm hover:bg-[#eef1f5]/10 transition-colors">
                                <Download size={16} /> Resume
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
                        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="hidden lg:block order-1 lg:order-2 relative w-44 sm:w-60 lg:w-[340px] aspect-[4/5] rounded-2xl overflow-hidden ring-1 ring-white/20 shadow-2xl shadow-black/40"
                    >
                        <Image src="/photo.jpg" alt={data.name} fill priority sizes="340px" className="object-cover" />
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
