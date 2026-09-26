"use client";

import { motion } from "framer-motion";
import { PortfolioData } from "@/types";
import { useState } from "react";

interface SkillsProps {
    data: PortfolioData["skills"];
}

// Map skill names to local icon paths + display labels
const SKILL_META: Record<string, { localIcon?: string; color?: string; label?: string; initials?: string }> = {
    "Python":                         { localIcon: "/icons/python.svg",        color: "#3776AB", label: "Python" },
    "Pandas (PyArrow)":               { localIcon: "/icons/pandas.svg",        color: "#150458", label: "Pandas" },
    "SQL":                            { localIcon: "/icons/postgresql.svg",    color: "#4169E1", label: "SQL" },
    "LangGraph":                      { initials: "LG",                        color: "#1C3A5E", label: "LangGraph" },
    "LangChain":                      { localIcon: "/icons/langchain.svg",     color: "#1C3A5E", label: "LangChain" },
    "Agentic RAG":                    { initials: "RAG",                       color: "#7c3aed", label: "Agentic RAG" },
    "Model Context Protocol (MCP)":   { initials: "MCP",                       color: "#0891b2", label: "MCP" },
    "OpenAI GPT-4o":                  { localIcon: "/icons/openai.svg",        color: "#10a37f", label: "GPT-4o" },
    "Google Gemini":                  { localIcon: "/icons/googlegemini.svg",  color: "#4285F4", label: "Gemini" },
    "PyTorch":                        { localIcon: "/icons/pytorch.svg",       color: "#EE4C2C", label: "PyTorch" },
    "YOLOv8":                         { initials: "YOLOv8",                    color: "#00FFBE", label: "YOLOv8" },
    "OpenCV":                         { localIcon: "/icons/opencv.svg",        color: "#5C3EE8", label: "OpenCV" },
    "Hugging Face":                   { localIcon: "/icons/huggingface.svg",   color: "#FFD21E", label: "Hugging Face" },
    "LightGBM":                       { initials: "LGBM",                      color: "#2ecc71", label: "LightGBM" },
    "FastAPI":                        { localIcon: "/icons/fastapi.svg",       color: "#009688", label: "FastAPI" },
    "Streamlit":                      { localIcon: "/icons/streamlit.svg",     color: "#FF4B4B", label: "Streamlit" },
    "Docker":                         { localIcon: "/icons/docker.svg",        color: "#2496ED", label: "Docker" },
    "AWS (S3, EC2, IAM, VPC, RDS, Lambda, CloudTrail)": { localIcon: "/icons/aws.svg", color: "#FF9900", label: "AWS" },
    "CloudFormation":                 { initials: "CF",                        color: "#FF4F8B", label: "CloudFormation" },
    "Terraform":                      { localIcon: "/icons/terraform.svg",     color: "#844FBA", label: "Terraform" },
    "GitHub Actions (CI/CD)":         { localIcon: "/icons/githubactions.svg", color: "#2088FF", label: "GitHub Actions" },
    "Qdrant Cloud":                   { localIcon: "/icons/qdrant.svg",        color: "#DC244C", label: "Qdrant" },
    "Supabase":                       { localIcon: "/icons/supabase.svg",      color: "#3ECF8E", label: "Supabase" },
    "MLflow":                         { initials: "MLf",                       color: "#0194E2", label: "MLflow" },
    "Pandera":                        { initials: "Pan",                       color: "#e5b228", label: "Pandera" },
    "Prefect":                        { localIcon: "/icons/prefect.svg",       color: "#024DFD", label: "Prefect" },
    "Hopsworks":                      { localIcon: "/icons/hopsworks.svg",     color: "#40B581", label: "Hopsworks" },
    "Evidently AI":                   { initials: "Evd",                       color: "#a855f7", label: "Evidently AI" },
    "Snowflake":                      { localIcon: "/icons/snowflake.svg",     color: "#29B5E8", label: "Snowflake" },
    "Scikit-learn":                   { localIcon: "/icons/scikitlearn.svg",   color: "#F7931E", label: "Scikit-learn" },
    "Anthropic API":                  { localIcon: "/icons/anthropic.svg",     color: "#D4A98A", label: "Anthropic" },
    "Claude Code":                    { localIcon: "/icons/anthropic.svg",     color: "#D4A98A", label: "Claude" },
    "LangSmith":                      { initials: "LS",                        color: "#1C3A5E", label: "LangSmith" },
    "Langfuse":                       { initials: "Lf",                        color: "#0A60B5", label: "Langfuse" },
    "OpenAI API":                     { localIcon: "/icons/openai.svg",        color: "#10a37f", label: "OpenAI" },
    "React":                          { localIcon: "/icons/react.svg",         color: "#61DAFB", label: "React" },
    "Next.js":                        { localIcon: "/icons/nextdotjs.svg",     color: "#ffffff", label: "Next.js" },
    "TailwindCSS":                    { localIcon: "/icons/tailwindcss.svg",   color: "#06B6D4", label: "Tailwind" },
};

// Category groupings for label display
const CATEGORY_GROUPS = [
    {
        label: "AI / Agents",
        skills: ["Python", "LangGraph", "LangChain", "LangSmith", "Langfuse", "Agentic RAG", "Model Context Protocol (MCP)", "OpenAI GPT-4o", "Google Gemini", "Anthropic API", "Claude Code", "OpenAI API"],
    },
    {
        label: "ML / Deep Learning",
        skills: ["PyTorch", "YOLOv8", "OpenCV", "Hugging Face", "LightGBM", "Scikit-learn"],
    },
    {
        label: "Data & Backend",
        skills: ["Pandas (PyArrow)", "SQL", "FastAPI", "Streamlit", "Supabase", "Snowflake", "Qdrant Cloud"],
    },
    {
        label: "MLOps / Infra",
        skills: ["Docker", "Terraform", "AWS (S3, EC2, IAM, VPC, RDS, Lambda, CloudTrail)", "CloudFormation", "GitHub Actions (CI/CD)", "MLflow", "Pandera", "Prefect", "Hopsworks", "Evidently AI"],
    },
    {
        label: "Frontend",
        skills: ["React", "Next.js", "TailwindCSS"],
    },
];

function SkillIcon({ skillName }: { skillName: string }) {
    const meta = SKILL_META[skillName];

    if (meta?.localIcon) {
        return (
            <div
                className="w-8 h-8 rounded-lg bg-slate-800 flex-shrink-0 flex items-center justify-center"
                style={{ border: `1px solid ${meta?.color ?? "#334155"}55` }}
            >
                <img
                    src={meta.localIcon}
                    alt={meta.label ?? skillName}
                    width={18}
                    height={18}
                    className="w-[18px] h-[18px] object-contain"
                />
            </div>
        );
    }

    // Fallback: initials circle
    const initials = meta?.initials ?? skillName.slice(0, 2).toUpperCase();
    return (
        <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black font-mono text-slate-900 dark:text-white"
            style={{ background: `${meta?.color ?? "#334155"}33`, border: `1px solid ${meta?.color ?? "#334155"}55` }}
        >
            {initials}
        </div>
    );
}

function SkillBadge({ skillName }: { skillName: string }) {
    const meta = SKILL_META[skillName] ?? {};
    const displayLabel = meta.label ?? skillName;

    return (
        <motion.div
            whileHover={{ y: -2, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-900/5 dark:border-white/5 hover:border-slate-900/15 dark:hover:border-white/15 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all duration-300 cursor-default"
            title={skillName}
        >
            <SkillIcon skillName={skillName} />
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors whitespace-nowrap">
                {displayLabel}
            </span>
        </motion.div>
    );
}

export function SkillsSection({ data }: SkillsProps) {
    const [activeGroup, setActiveGroup] = useState<string>("All");

    const filteredGroups = activeGroup === "All"
        ? CATEGORY_GROUPS
        : CATEGORY_GROUPS.filter(g => g.label === activeGroup);

    const skillsInView = filteredGroups.flatMap(g =>
        g.skills.filter(s => data.technical.includes(s))
    );

    return (
        <section id="skills" className="py-20 md:py-28 bg-white dark:bg-slate-950 relative overflow-hidden border-y border-slate-900/5 dark:border-white/5">
            {/* Subtle grid */}
            <div className="absolute inset-0 bg-grid-white opacity-20 pointer-events-none" />

            {/* Ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary-500/5 blur-[80px] rounded-full pointer-events-none" style={{ transform: "translate(-50%, -50%) translateZ(0)" }} />

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
                    <div>
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-[11px] font-black uppercase tracking-[0.3em] text-primary-500 mb-3"
                        >
                            Technical Arsenal
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-black font-oswald text-slate-900 dark:text-white uppercase tracking-tighter"
                        >
                            Skills &amp; <span className="text-primary-500 italic">Stack</span>
                        </motion.h2>
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: 96 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="h-1.5 bg-primary-500 rounded-full mt-4"
                        />
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-slate-600 dark:text-slate-400 max-w-xs text-sm leading-relaxed"
                    >
                        {data.technical.length} tools and frameworks used in production AI systems.
                    </motion.p>
                </div>

                {/* Filter tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap gap-2 mb-10"
                >
                    {["All", ...CATEGORY_GROUPS.map(g => g.label)].map((group) => (
                        <button
                            key={group}
                            onClick={() => setActiveGroup(group)}
                            className={`px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-wide border transition-all duration-300 ${
                                activeGroup === group
                                    ? "bg-primary-500 text-black border-primary-500 shadow-[0_0_15px_rgba(139,92,246,0.35)]"
                                    : "border-slate-900/10 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-900/20 dark:hover:border-white/20 glass"
                            }`}
                        >
                            {group}
                        </button>
                    ))}
                </motion.div>

                {/* Skills grid */}
                {activeGroup === "All" ? (
                    <div className="flex flex-col gap-10">
                        {CATEGORY_GROUPS.map((group, gi) => {
                            const groupSkills = group.skills.filter(s => data.technical.includes(s));
                            if (!groupSkills.length) return null;
                            return (
                                <motion.div
                                    key={group.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-60px" }}
                                    transition={{ delay: gi * 0.07 }}
                                >
                                    {/* Category label */}
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="text-[11px] font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                                            {group.label}
                                        </span>
                                        <div className="h-px flex-1 bg-slate-900/5 dark:bg-white/5" />
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {groupSkills.map((skill) => (
                                            <SkillBadge key={skill} skillName={skill} />
                                        ))}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                ) : (
                    <motion.div
                        key={activeGroup}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-wrap gap-2"
                    >
                        {skillsInView.map((skill) => (
                            <SkillBadge key={skill} skillName={skill} />
                        ))}
                    </motion.div>
                )}

                {/* Total count strip */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="mt-14 pt-8 border-t border-slate-900/5 dark:border-white/5 flex items-center justify-between"
                >
                    <p className="text-xs text-slate-400 dark:text-slate-600 font-mono">
                        {`// ${data.technical.length} skills · ${CATEGORY_GROUPS.length} categories`}
                    </p>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                            Production Ready
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
