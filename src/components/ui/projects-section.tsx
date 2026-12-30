"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { PortfolioData, Project } from "@/types";
import { SectionHeader } from "./section-header";
import { BrowserFrame } from "./browser-frame";
import { useIsTouch } from "@/lib/use-reduced-motion";

interface ProjectsSectionProps {
    data: PortfolioData["projects"];
}

const pad = (n: number) => String(n).padStart(2, "0");

// Dark case-study section over a pinned night skyline. Desktop: a browser-framed
// screenshot is pinned on the left and swaps to the project mid-screen.
export function ProjectsSection({ data }: ProjectsSectionProps) {
    const projects = [...data].sort((a, b) => (a.priority ?? 999) - (b.priority ?? 999));
    const [active, setActive] = useState(0);
    const [expanded, setExpanded] = useState(false);
    const visible = expanded ? projects : projects.slice(0, 3);
    const current = visible[Math.min(active, visible.length - 1)];

    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
    const bgScale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);

    return (
        <section ref={sectionRef} data-nav-dark id="projects" className="scroll-mt-12 dark relative bg-background text-foreground">
            {/* Pinned night skyline behind the whole section */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden>
                <div className="sticky top-0 h-screen overflow-hidden">
                    <motion.div style={{ scale: bgScale }} className="absolute inset-0">
                        {/* SF at night (Unsplash, Alex Underwood) */}
                        <Image src="/projects-bg.jpg" alt="" fill sizes="100vw" quality={90} className="object-cover object-[50%_40%] opacity-20" />
                    </motion.div>
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_85%)]" />
                </div>
            </div>
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent pointer-events-none" aria-hidden />

            <div className="relative container px-6 mx-auto py-16">
                <SectionHeader
                    index="02 / Work"
                    title={<>Featured <em className="text-primary-400">projects</em></>}
                    aside="Explore the demos, source code, and evaluation results."
                />

                <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-16 xl:gap-24">
                    {/* Pinned screenshot (desktop) */}
                    <div className="hidden lg:block min-w-0">
                        <div className="sticky top-[16vh]">
                            <BrowserFrame url={current.demoLink ?? `glenlouis.com/projects/${current.id}`}>
                                <AnimatePresence mode="popLayout" initial={false}>
                                    <motion.div
                                        key={current.id}
                                        initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.06 }}
                                        animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                        className="absolute inset-0"
                                    >
                                        {current.image && (
                                            <Image src={current.image} alt={current.name} fill sizes="55vw" className="object-cover object-top" />
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </BrowserFrame>

                            {/* Progress: one tick per project */}
                            <div className="mt-4 sm:mt-6 flex items-center gap-4">
                                <span className="text-sm tabular-nums text-foreground/80">{pad(active + 1)}</span>
                                <div className="flex-1 flex gap-1.5">
                                    {visible.map((p, i) => (
                                        <span key={p.id} className="relative h-px flex-1 bg-foreground/15 overflow-hidden">
                                            <motion.span
                                                className="absolute inset-0 bg-foreground origin-left"
                                                animate={{ scaleX: i <= active ? 1 : 0 }}
                                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                            />
                                        </span>
                                    ))}
                                </div>
                                <span className="text-sm tabular-nums text-foreground/40">{pad(visible.length)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="min-w-0">
                        <ol id="project-list">
                            {visible.map((p, i) => (
                                <ProjectRow key={p.id} project={p} index={i} setActive={setActive} />
                            ))}
                        </ol>
                        {projects.length > 3 && (
                            <button
                                type="button"
                                aria-controls="project-list"
                                aria-expanded={expanded}
                                onClick={() => setExpanded(!expanded)}
                                className="mt-4 rounded-full border border-foreground/40 px-6 py-3 text-sm hover:bg-foreground/10"
                            >
                                {expanded ? "Show featured only" : `View all ${projects.length} projects`}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

const overviews: Record<string, { subtitle: string; metric: string; summary: string }> = {
    p1: {
        subtitle: "Automated AWS security audits",
        metric: "per scan across eight AWS services, or about $2 for 100 scans",
        summary: "Review findings in one dashboard. After you approve the fixes, Remedi applies them and checks that they worked.",
    },
    p2: {
        subtitle: "Compliance assistant",
        metric: "faithfulness score measuring how well the sources support the answers",
        summary: "AuditAI checks policies against four security frameworks. Two AI judges evaluated the answers to 32 questions.",
    },
    p14: {
        subtitle: "Financial question answering",
        metric: "accuracy on 1,147 FinQA questions, up 7 percentage points",
        summary: "I fine-tuned a model to calculate answers from financial filings, then compressed it to run on a single GPU.",
    },
};

function ProjectRow({ project, index, setActive }: { project: Project; index: number; setActive: (i: number) => void }) {
    const ref = useRef<HTMLLIElement>(null);
    // Active when the row crosses the middle band of the viewport.
    const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
    useEffect(() => {
        if (inView) setActive(index);
    }, [inView, index, setActive]);

    const [title, ...rest] = project.name.split(":");
    const overview = overviews[project.id];
    const subtitle = overview?.subtitle ?? rest.join(":").trim();
    // Lead with the most concrete number: cost, percent or before/after beats a bare count.
    const metrics = [...(project.metrics ?? [])].sort((a, b) => Number(/[$%→]/.test(b.value)) - Number(/[$%→]/.test(a.value)));
    const [lead] = metrics;
    const href = `/projects/${project.id}`;

    return (
        <li
            ref={ref}
            className={`py-7 lg:py-10 border-b border-foreground/15 flex flex-col justify-center transition-opacity duration-500 ${inView ? "" : "lg:opacity-90"}`}
        >
            {project.image && (
                <Link href={href} className="lg:hidden block mb-5">
                    <BrowserFrame url={project.demoLink ?? `glenlouis.com/projects/${project.id}`}>
                        <Image src={project.image} alt={project.name} fill sizes="100vw" className="object-cover object-top" />
                    </BrowserFrame>
                </Link>
            )}

            <div className="flex items-center gap-3 text-sm text-foreground/70">
                <span className="tabular-nums">{pad(index + 1)}</span>
                <span className="h-px w-8 bg-foreground/30" />
                <span>{project.category}</span>
            </div>

            <CursorLabel href={href}>
                <h3 className="mt-3 font-serif text-4xl md:text-6xl leading-[0.98] text-foreground">{title}</h3>
                {subtitle && <p className="mt-3 text-lg text-foreground/80">{subtitle}</p>}
            </CursorLabel>

            {lead && (
                <div className="mt-4 sm:mt-6">
                    <p className="font-serif text-4xl sm:text-5xl leading-none text-primary-300">{lead.value}</p>
                    <p className="mt-2 text-sm text-foreground/75">{overview?.metric ?? lead.label}</p>
                </div>
            )}

            <p className="mt-4 sm:mt-6 text-foreground/75 leading-relaxed max-w-xl">{overview?.summary ?? (project.summary || project.description)}</p>

            <div className="mt-4 sm:mt-6 flex flex-wrap gap-2">
                {project.skills.slice(0, 5).map((s) => (
                    <span key={s} className="text-xs text-foreground/70 px-2.5 py-1 rounded-md bg-foreground/[0.06]">{s}</span>
                ))}
            </div>

            <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-4 sm:gap-6 text-sm">
                <Link href={href} className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background font-medium">
                    Read case study <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                {project.demoLink && (
                    <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-foreground/70 hover:text-foreground transition-colors">
                        {project.demoLabel ?? "Live demo"} <ArrowUpRight size={14} />
                    </a>
                )}
                {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-foreground/70 hover:text-foreground transition-colors">
                        <Github size={14} /> Source
                    </a>
                )}
            </div>
        </li>
    );
}

// Title link with a small "View case study" pill that trails the cursor on hover.
function CursorLabel({ href, children }: { href: string; children: React.ReactNode }) {
    const touch = useIsTouch();
    const [hover, setHover] = useState(false);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 400, damping: 35 });
    const sy = useSpring(y, { stiffness: 400, damping: 35 });

    return (
        <Link
            href={href}
            className="relative block"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                x.set(e.clientX - r.left + 16);
                y.set(e.clientY - r.top + 16);
            }}
        >
            {children}
            {!touch && (
                <motion.span
                    aria-hidden
                    style={{ x: sx, y: sy }}
                    animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.6 }}
                    transition={{ duration: 0.2 }}
                    className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-full bg-foreground text-background text-xs px-3 py-1.5"
                >
                    View case study
                </motion.span>
            )}
        </Link>
    );
}
