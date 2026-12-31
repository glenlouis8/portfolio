"use client";

import { SectionHeader } from "./section-header";
import { motion, useScroll } from "framer-motion";
import { ChevronDown, Github } from "lucide-react";
import { useId, useRef, useState } from "react";
import Image from "next/image";
import { PortfolioData } from "@/types";

function renderBold(text: string) {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, i) =>
        i % 2 === 1 ? <strong key={i} className="text-slate-900 dark:text-white font-bold">{part}</strong> : part
    );
}

interface ExperienceProps {
    data: PortfolioData["experience"];
}

export function ExperienceTimeline({ data }: ExperienceProps) {
    // Accent line fills down the timeline as it scrolls past mid-screen.
    const listRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });

    return (
        <section id="experience" className="py-10 sm:py-16 scroll-mt-16 sm:scroll-mt-12 relative">
            <div className="container px-6 mx-auto">
                <SectionHeader index="01 / Experience" title={<>Where I&apos;ve <em className="text-primary-500">worked</em></>} />

                <div ref={listRef} className="relative max-w-4xl mx-auto flex flex-col gap-8">
                    <motion.div
                        aria-hidden
                        style={{ scaleY: scrollYProgress }}
                        className="absolute left-0 top-0 bottom-0 w-px bg-primary-500 origin-top z-10"
                    />
                    {data.map((job, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                            viewport={{ once: true }}
                            className="group relative pl-5 md:pl-12 border-l border-slate-900/10 dark:border-white/10 pb-2 last:pb-0"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-[-4px] top-2 w-[7px] h-[7px] rounded-full bg-foreground" />

                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-1 md:gap-4 mb-3">
                                <div className="flex items-center gap-4">
                                    {job.logo && (
                                        <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-md bg-white border border-slate-900/10 dark:border-white/10 p-2 flex items-center justify-center overflow-hidden shrink-0 group-hover:border-primary-500/30 transition-colors duration-500">
                                            <div className="relative w-full h-full"><Image src={job.logo} alt={job.company} fill sizes="64px" className="object-contain" /></div>
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="font-serif text-2xl sm:text-3xl text-foreground mb-1">
                                            {job.company}
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                            <p className="text-foreground/70 text-sm">
                                                {job.position}
                                            </p>
                                            {job.employmentType && (
                                                <span className="text-[11px] text-foreground/70 italic">
                                                    {job.employmentType}
                                                </span>
                                            )}
                                            <span className="text-xs text-foreground/70 flex items-center gap-1.5">
                                                <span className="w-1 h-1 rounded-full bg-slate-400 dark:bg-slate-700" />
                                                {job.location}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <span className="text-xs tracking-wide text-foreground/70 whitespace-nowrap md:pt-2">
                                    {job.startDate} – {job.endDate}
                                </span>
                            </div>

                            <Highlights items={job.highlights} company={job.company} />
                            {job.githubLink && (
                                <a href={job.githubLink} target="_blank" rel="noopener noreferrer" className="flex w-fit min-h-11 items-center gap-1.5 text-sm text-foreground/70 hover:text-foreground transition-colors">
                                    <Github aria-hidden size={14} /> {job.githubLabel ?? "Source"}
                                    <span className="sr-only"> for {job.company}</span>
                                </a>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Highlights({ items, company }: { items: string[]; company: string }) {
    const [expanded, setExpanded] = useState(false);
    const listId = useId();

    return (
        <>
            <ul id={listId} className="list-disc pl-5 space-y-2 text-foreground/80 leading-relaxed marker:text-primary-400">
                {items.slice(0, expanded ? items.length : 2).map((item) => (
                    <li key={item} className="text-pretty">{renderBold(item)}</li>
                ))}
            </ul>
            {items.length > 2 && (
                <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={listId}
                    onClick={() => setExpanded(!expanded)}
                    className="mt-1 inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-medium text-primary-600 dark:text-primary-300 hover:underline underline-offset-4"
                >
                    {expanded ? "Show less" : "Show more"}
                    <span className="sr-only"> about {company}</span>
                    <ChevronDown aria-hidden size={16} className={expanded ? "rotate-180" : ""} />
                </button>
            )}
        </>
    );
}
