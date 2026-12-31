"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import { Project, PortfolioData } from "@/types";
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import { BrowserFrame } from "./browser-frame";
import { SpotlightCard } from "./spotlight-card";
import { ScrollLitText } from "./scroll-lit-text";
import { cn } from "@/lib/utils";

function renderBold(text: string) {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, i) =>
        i % 2 === 1 ? <strong key={i} className="text-foreground font-medium">{part}</strong> : part
    );
}

const EASE = [0.16, 1, 0.3, 1] as const;

interface ProjectDetailClientProps {
    project: Project;
    basics: PortfolioData["basics"];
    next?: Project;
}

export function ProjectDetailClient({ project, basics, next }: ProjectDetailClientProps) {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [title, ...rest] = project.name.split(":");
    const subtitle = rest.join(":").trim();
    const url = project.demoLink ?? `glenlouis.com/projects/${project.id}`;

    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

    const chapters = [
        project.problem && { id: "problem", label: "Problem" },
        project.approach?.length && { id: "approach", label: "Approach" },
        project.highlights.length && { id: "built", label: "What I built" },
        { id: "stack", label: "Stack" },
    ].filter(Boolean) as { id: string; label: string }[];
    const active = useActiveChapter(chapters.map((c) => c.id));

    // Esc closes the screenshot preview.
    useEffect(() => {
        if (!lightboxOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightboxOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [lightboxOpen]);

    return (
        <main className="min-h-screen text-foreground">
            <Navbar />
            <motion.div className="fixed top-0 inset-x-0 h-0.5 bg-primary-400 origin-left z-[60]" style={{ scaleX: progress }} />

            {/* Hero */}
            <section className="container mx-auto px-6 pt-24 md:pt-32 lg:pt-40 pb-12 lg:pb-16">
                <Link href="/#projects" className="group inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-foreground transition-colors">
                    <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5" /> All projects
                </Link>

                <div className="mt-6 md:mt-10 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-7 md:gap-12 lg:gap-16 items-center">
                    <div className="min-w-0">
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="text-sm text-foreground/50">
                            {project.category}
                        </motion.p>
                        <h1 className="mt-3 font-serif text-6xl md:text-8xl leading-[0.92] overflow-hidden pb-2">
                            <motion.span className="block" initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}>
                                {title}
                            </motion.span>
                        </h1>
                        {subtitle && (
                            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }} className="mt-3 text-xl text-foreground/70">
                                {subtitle}
                            </motion.p>
                        )}
                        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35 }} className="mt-5 md:mt-8 text-foreground/70 leading-relaxed max-w-xl">
                            {project.summary || project.description}
                        </motion.p>
                        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }} className="mt-6 md:mt-10 flex flex-wrap gap-3 max-[360px]:flex-col">
                            {project.demoLink && (
                                <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-full bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity">
                                    {project.demoLabel ?? "Try it live"} <ArrowUpRight size={16} />
                                </a>
                            )}
                            {project.githubLink && (
                                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-full border border-foreground/25 text-sm hover:bg-foreground/5 transition-colors">
                                    <Github size={16} /> Source code
                                </a>
                            )}
                        </motion.div>
                    </div>

                    {project.image && (
                        <motion.button
                            type="button"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.2, ease: EASE }}
                            onClick={() => setLightboxOpen(true)}
                            aria-label="Enlarge screenshot"
                            className="min-w-0 text-left cursor-zoom-in"
                        >
                            <BrowserFrame url={url}>
                                <Image src={project.image} alt={project.name} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-top" />
                            </BrowserFrame>
                        </motion.button>
                    )}
                </div>

                {/* Results */}
                {project.metrics && project.metrics.length > 0 && (
                    <div className={cn("mt-8 md:mt-16 grid grid-cols-2 gap-3 md:gap-4 [&>*:last-child:nth-child(odd)]:col-span-2 md:[&>*:last-child:nth-child(odd)]:col-span-1", project.metrics.length === 4 ? "lg:grid-cols-4" : "md:grid-cols-3")}>
                        {project.metrics.map((m, i) => (
                            <SpotlightCard key={m.label} className="p-4 md:p-5 lg:p-8" delay={0.1 + i * 0.08}>
                                <p className="font-serif text-3xl md:text-4xl lg:text-5xl leading-none text-primary-300">{m.value}</p>
                                <p className="mt-3 text-sm text-foreground/60">{m.label}</p>
                            </SpotlightCard>
                        ))}
                    </div>
                )}
            </section>

            {/* Body with sticky chapter nav */}
            <div className="container mx-auto px-6 pb-24 grid lg:grid-cols-[200px_minmax(0,1fr)] gap-12 xl:gap-20">
                <nav aria-label="Case study sections" className="hidden lg:block">
                    <ol className="sticky top-32 space-y-1">
                        {chapters.map((c, i) => (
                            <li key={c.id}>
                                <a
                                    href={`#${c.id}`}
                                    className={cn(
                                        "group flex items-center gap-3 py-1.5 text-sm transition-colors",
                                        active === c.id ? "text-foreground" : "text-foreground/40 hover:text-foreground/70"
                                    )}
                                >
                                    <span className={cn("h-px transition-all duration-300", active === c.id ? "w-8 bg-primary-400" : "w-4 bg-foreground/30")} />
                                    <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                                    {c.label}
                                </a>
                            </li>
                        ))}
                    </ol>
                </nav>

                <div className="min-w-0 max-w-3xl [overflow-wrap:anywhere]">
                    {project.problem && (
                        <Chapter id="problem" label="The problem">
                            <ScrollLitText text={project.problem} className="font-serif text-2xl md:text-4xl leading-[1.25] text-foreground" />
                        </Chapter>
                    )}

                    {project.approach && project.approach.length > 0 && (
                        <Chapter id="approach" label="The approach">
                            <ol>
                                {project.approach.map((a, i) => (
                                    <motion.li
                                        key={a.title}
                                        initial={{ opacity: 0, y: 24 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: "-60px" }}
                                        transition={{ duration: 0.6, ease: EASE }}
                                        className="grid grid-cols-[1.5rem_minmax(0,1fr)] sm:grid-cols-[2.5rem_minmax(0,1fr)] gap-2 sm:gap-4 border-t border-foreground/15 py-8"
                                    >
                                        <span className="text-sm tabular-nums text-foreground/40 pt-1.5">{String(i + 1).padStart(2, "0")}</span>
                                        <div>
                                            <h3 className="font-serif text-2xl md:text-3xl text-foreground">{a.title}</h3>
                                            <p className="mt-3 text-foreground/70 leading-relaxed">{a.body}</p>
                                        </div>
                                    </motion.li>
                                ))}
                            </ol>
                        </Chapter>
                    )}

                    {project.highlights.length > 0 && (
                        <Chapter id="built" label="What I built">
                            <ul className="space-y-4">
                                {project.highlights.map((h, i) => (
                                    <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -12 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, margin: "-40px" }}
                                        transition={{ duration: 0.5, delay: (i % 3) * 0.05, ease: EASE }}
                                        className="flex gap-4 text-foreground/70 leading-relaxed"
                                    >
                                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-400" />
                                        <span>{renderBold(h)}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </Chapter>
                    )}

                    <Chapter id="stack" label="Stack">
                        <ul className="flex flex-wrap gap-2">
                            {project.skills.map((s) => (
                                <li key={s} className="rounded-full border border-foreground/15 bg-foreground/[0.03] px-3 py-1.5 text-sm text-foreground/80">
                                    {s}
                                </li>
                            ))}
                        </ul>
                    </Chapter>
                </div>
            </div>

            {/* Next project */}
            {next && (
                <section className="container mx-auto px-6 pb-24">
                    <Link href={`/projects/${next.id}`} className="group block">
                        <SpotlightCard delay={0} className="grid md:grid-cols-[minmax(0,1fr)_320px] gap-8 items-center">
                            <div>
                                <p className="text-sm text-foreground/50">Next project</p>
                                <p className="mt-3 font-serif text-4xl md:text-6xl text-foreground">{next.name.split(":")[0]}</p>
                                <p className="mt-2 text-foreground/60">{next.name.split(":").slice(1).join(":").trim()}</p>
                                <span className="mt-6 inline-flex items-center gap-2 text-sm text-foreground">
                                    Read case study <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                                </span>
                            </div>
                            {next.image && (
                                <div className="relative aspect-[16/10] rounded-lg overflow-hidden ring-1 ring-foreground/10">
                                    <Image src={next.image} alt="" fill sizes="320px" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                                </div>
                            )}
                        </SpotlightCard>
                    </Link>
                </section>
            )}

            <Footer data={basics} />

            {/* Screenshot preview */}
            <AnimatePresence>
                {lightboxOpen && project.image && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-[1000] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
                        onClick={() => setLightboxOpen(false)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${title} screenshot`}
                    >
                        <motion.div
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.92, opacity: 0 }}
                            transition={{ duration: 0.35, ease: EASE }}
                            className="relative max-w-6xl max-h-[85dvh] w-full aspect-[16/10]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image src={project.image} alt={project.name} fill sizes="100vw" className="object-contain" />
                        </motion.div>
                        <button
                            onClick={() => setLightboxOpen(false)}
                            aria-label="Close screenshot preview"
                            className="absolute top-6 right-6 p-3 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
                        >
                            <X size={22} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}

function Chapter({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
    return (
        <section id={id} className="scroll-mt-24 lg:scroll-mt-28 py-7 md:py-12 first:pt-0">
            <motion.h2
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className="mb-8 flex items-center gap-4 text-sm text-foreground/50"
            >
                {label}
                <span className="h-px flex-1 bg-foreground/15" />
            </motion.h2>
            {children}
        </section>
    );
}

// Id of the chapter crossing the upper third of the viewport.
function useActiveChapter(ids: string[]) {
    const [active, setActive] = useState(ids[0]);
    const key = ids.join(",");
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
                if (hit) setActive(hit.target.id);
            },
            { rootMargin: "-30% 0px -60% 0px" }
        );
        key.split(",").forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [key]);
    return active;
}
