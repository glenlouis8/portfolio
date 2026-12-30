"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PortfolioData } from "@/types";
import { SectionHeader } from "./section-header";
import { SpotlightCard } from "./spotlight-card";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

interface SkillsProps {
    data: PortfolioData["skills"];
    projects: PortfolioData["projects"];
}

// Cards are keyword-matched so new skills in portfolio.json land somewhere sensible.
// span = bento size on large screens (12-col grid).
const GROUPS: { title: string; blurb: string; match: RegExp; span: string }[] = [
    { title: "Agents & LLMs", blurb: "Orchestration, retrieval, evals", match: /lang|rag|mcp|gemini|anthropic|claude|openai|llm|pipecat|deepgram|elevenlabs|webrtc/i, span: "lg:col-span-7" },
    { title: "Models", blurb: "Training, fine-tuning, vision", match: /torch|yolo|opencv|hugging|lightgbm|scikit|trl|qlora|dpo|vllm|awq/i, span: "lg:col-span-5" },
    { title: "Data & Backend", blurb: "Pipelines, storage, APIs", match: /python|pandas|sql|fastapi|streamlit|supabase|snowflake|qdrant|pytest|typescript|celery|redis|twilio|square|calendar/i, span: "lg:col-span-5" },
    { title: "MLOps & Cloud", blurb: "Shipping, monitoring, infra", match: /docker|terraform|aws|cloudformation|github|mlflow|pandera|prefect|hopsworks|evidently|prometheus|grafana/i, span: "lg:col-span-7" },
    { title: "Frontend", blurb: "The part people click", match: /react|next|tailwind/i, span: "lg:col-span-4" },
];

const SHORT: Record<string, string> = {
    "Pandas (PyArrow)": "Pandas",
    "Model Context Protocol (MCP)": "MCP",
    "GitHub Actions (CI/CD)": "GitHub Actions",
    "Qdrant Cloud": "Qdrant",
    "Anthropic API": "Anthropic",
    "OpenAI API": "OpenAI",
    "LLM-as-judge evals": "LLM-as-judge",
};
const short = (s: string) => SHORT[s] ?? s.replace(/\s*\(.*\)$/, "");

const ICONS: Record<string, string> = {
    python: "python", pandas: "pandas", sql: "postgresql", langchain: "langchain", openai: "openai",
    "google gemini": "googlegemini", pytorch: "pytorch", opencv: "opencv", "hugging face": "huggingface",
    fastapi: "fastapi", streamlit: "streamlit", docker: "docker", aws: "aws", terraform: "terraform",
    "github actions": "githubactions", qdrant: "qdrant", supabase: "supabase", prefect: "prefect",
    hopsworks: "hopsworks", snowflake: "snowflake", "scikit-learn": "scikitlearn", anthropic: "anthropic",
    "claude code": "anthropic", react: "react", "next.js": "nextdotjs", tailwindcss: "tailwindcss",
};

// Project ids that list this tool. Word-boundary match so "SQL" doesn't hit "SQLite".
const ALIASES: Record<string, string[]> = { "hugging face": ["huggingface"] };
function projectIdsUsing(label: string, projects: PortfolioData["projects"]) {
    const keys = [label.toLowerCase(), ...(ALIASES[label.toLowerCase()] ?? [])];
    const esc = (k: string) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(^|[^a-z0-9])(${keys.map(esc).join("|")})([^a-z0-9]|$)`, "i");
    return new Set(projects.filter((p) => p.skills.some((s) => re.test(s))).map((p) => p.id));
}

type Tool = { raw: string; label: string; icon?: string; usedBy: Set<string> };

export function SkillsSection({ data, projects }: SkillsProps) {
    const reduced = useReducedMotion();
    const featured = useMemo(
        () => [...projects].filter((p) => p.isMain).sort((a, b) => (a.priority ?? 999) - (b.priority ?? 999)),
        [projects]
    );

    const cards = useMemo(() => {
        const placed = new Set<string>();
        const toTool = (s: string): Tool => {
            const label = short(s);
            return { raw: s, label, icon: ICONS[label.toLowerCase()], usedBy: projectIdsUsing(label, projects) };
        };
        const out = GROUPS.map((g) => {
            const skills = data.technical.filter((s) => !placed.has(s) && g.match.test(s));
            skills.forEach((s) => placed.add(s));
            return { ...g, tools: skills.map(toTool) };
        });
        const rest = data.technical.filter((s) => !placed.has(s));
        if (rest.length) out.push({ title: "Also", blurb: "Rest of the toolbox", match: /$^/, span: "lg:col-span-8", tools: rest.map(toTool) });
        return out.filter((c) => c.tools.length);
    }, [data.technical, projects]);

    // Selected project lights up its tools. Auto-cycles while in view until the user picks one.
    const [selected, setSelected] = useState<string | null>(null);
    const [userPicked, setUserPicked] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const inView = useInView(sectionRef, { margin: "-30% 0px -30% 0px" });

    useEffect(() => {
        if (reduced || userPicked || !inView || !featured.length) return;
        let i = selected ? featured.findIndex((p) => p.id === selected) : -1;
        const t = setInterval(() => {
            i = (i + 1) % featured.length;
            setSelected(featured[i].id);
        }, 2600);
        return () => clearInterval(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [reduced, userPicked, inView, featured]);

    const pick = (id: string | null) => {
        setUserPicked(true);
        setSelected(id);
    };
    const selectedProject = featured.find((p) => p.id === selected);
    // Same rule as the projects section: lead with cost, percent or before/after.
    const leadMetric = selectedProject?.metrics?.find((m) => /[$%→]/.test(m.value)) ?? selectedProject?.metrics?.[0];
    const litCount = selected ? cards.reduce((n, c) => n + c.tools.filter((t) => t.usedBy.has(selected)).length, 0) : 0;

    return (
        <section ref={sectionRef} id="skills" className="py-10 sm:py-16 scroll-mt-16 sm:scroll-mt-12 relative">
            <div className="container mx-auto px-6">
                <SectionHeader
                    index="03 / Skills"
                    title={<>Skills &amp; <em className="text-primary-400">stack</em></>}
                    aside={`${data.technical.length} tools. Pick a project to see what it was built with.`}
                />

                {/* Project picker */}
                <div className="mb-10 flex flex-wrap items-center gap-2">
                    <span className="mr-2 text-sm text-foreground/50">Stack behind</span>
                    <PickerPill active={!selected} onClick={() => pick(null)}>Everything</PickerPill>
                    {featured.map((p) => (
                        <PickerPill key={p.id} active={selected === p.id} onClick={() => pick(p.id)}>
                            {p.name.split(":")[0]}
                        </PickerPill>
                    ))}
                </div>

                {/* Bento */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
                    {cards.map((card, ci) => (
                        <SpotlightCard key={card.title} className={card.span} delay={ci * 0.08}>
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <h3 className="font-serif text-3xl md:text-4xl text-foreground">{card.title}</h3>
                                    <p className="mt-1 text-sm text-foreground/50">{card.blurb}</p>
                                </div>
                                <span className="font-serif text-4xl tabular-nums text-foreground/20">{String(card.tools.length).padStart(2, "0")}</span>
                            </div>
                            <ul className="mt-6 flex flex-wrap gap-2">
                                {card.tools.map((t) => {
                                    const lit = selected ? t.usedBy.has(selected) : true;
                                    return (
                                        <motion.li
                                            key={t.raw}
                                            layout="position"
                                            animate={{ opacity: lit ? 1 : 0.22, scale: selected && lit ? 1.04 : 1 }}
                                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                            title={t.usedBy.size ? `Used in ${projects.filter((p) => t.usedBy.has(p.id)).map((p) => p.name.split(":")[0]).join(", ")}` : undefined}
                                            className={cn(
                                                "flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors duration-300",
                                                selected && lit
                                                    ? "border-primary-400/70 bg-primary-500/15 text-foreground shadow-[0_0_24px_-6px_rgba(91,139,208,0.6)]"
                                                    : "border-foreground/12 bg-foreground/[0.03] text-foreground/80"
                                            )}
                                        >
                                            {t.icon && (
                                                // Monochrome icon: the SVG is a mask filled with the text colour.
                                                <span
                                                    aria-hidden
                                                    className="w-4 h-4 bg-current shrink-0"
                                                    style={{
                                                        mask: `url(/icons/${t.icon}.svg) center / contain no-repeat`,
                                                        WebkitMask: `url(/icons/${t.icon}.svg) center / contain no-repeat`,
                                                    }}
                                                />
                                            )}
                                            {t.label}
                                        </motion.li>
                                    );
                                })}
                            </ul>
                        </SpotlightCard>
                    ))}

                    {/* Live card synced to the picker */}
                    <SpotlightCard className="lg:col-span-8 md:col-span-2" delay={cards.length * 0.08}>
                        <AnimatePresence mode="wait">
                            {selectedProject ? (
                                <motion.div
                                    key={selectedProject.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex h-full flex-col md:flex-row md:items-end justify-between gap-6"
                                >
                                    <div className="max-w-md">
                                        <p className="text-sm text-foreground/50">Now showing · {litCount} tools lit</p>
                                        <h3 className="mt-2 font-serif text-3xl md:text-4xl text-foreground">{selectedProject.name.split(":")[0]}</h3>
                                        <p className="mt-2 text-sm text-foreground/60 line-clamp-2">{selectedProject.name.split(":").slice(1).join(":").trim()}</p>
                                        <Link href={`/projects/${selectedProject.id}`} className="mt-4 inline-flex items-center gap-1.5 text-sm text-foreground border-b border-foreground/30 hover:border-foreground pb-0.5">
                                            Read case study <ArrowUpRight size={14} />
                                        </Link>
                                    </div>
                                    {leadMetric && (
                                        <div className="md:text-right">
                                            <p className="font-serif text-5xl md:text-6xl leading-none text-primary-300">{leadMetric.value}</p>
                                            <p className="mt-2 text-sm text-foreground/50 max-w-[16rem] md:ml-auto">{leadMetric.label}</p>
                                        </div>
                                    )}
                                </motion.div>
                            ) : (
                                <motion.div key="all" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-full flex-col justify-end">
                                    <p className="text-sm text-foreground/50">Everything</p>
                                    <h3 className="mt-2 font-serif text-3xl md:text-4xl text-foreground">{data.technical.length} tools across {featured.length} shipped projects</h3>
                                    <p className="mt-2 text-sm text-foreground/60">Pick a project above to see exactly what it was built with.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </SpotlightCard>
                </div>
            </div>
        </section>
    );
}

function PickerPill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "relative rounded-full px-4 py-1.5 text-sm transition-colors",
                active ? "text-background" : "text-foreground/70 hover:text-foreground"
            )}
        >
            {active && (
                <motion.span
                    layoutId="stack-pill"
                    className="absolute inset-0 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
            )}
            <span className="relative">{children}</span>
        </button>
    );
}
