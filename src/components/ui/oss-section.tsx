"use client";

import { motion } from "framer-motion";
import { OSSContribution } from "@/types";
import { GitPullRequest, GitBranch, ExternalLink, GitMerge } from "lucide-react";

function renderBold(text: string) {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, i) =>
        i % 2 === 1 ? <strong key={i} className="text-slate-900 dark:text-white font-bold">{part}</strong> : part
    );
}

function statusBadge(status: string) {
    const s = status.toLowerCase();
    if (s === "merged") {
        return (
            <span className="px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-[10px] font-black uppercase tracking-widest text-violet-400">
                PR Merged
            </span>
        );
    }
    if (s === "open") {
        return (
            <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] font-black uppercase tracking-widest text-amber-400">
                Open
            </span>
        );
    }
    if (s === "closed") {
        return (
            <span className="px-3 py-1 rounded-full glass border border-slate-900/10 dark:border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Closed
            </span>
        );
    }
    return (
        <span className="px-3 py-1 rounded-full glass border border-slate-900/10 dark:border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
            {status}
        </span>
    );
}

interface OSSProps {
    data: OSSContribution[];
}

export function OSSSection({ data }: OSSProps) {
    if (!data || data.length === 0) return null;

    return (
        <section id="oss" className="py-24 relative bg-white dark:bg-black">
            <div className="container px-6 mx-auto">
                <div className="mb-20">
                    <h2 className="text-4xl md:text-6xl font-black font-oswald text-slate-900 dark:text-white uppercase tracking-tighter mb-4">
                        Open Source <span className="text-primary-500 italic">Contributions</span>
                    </h2>
                    <div className="h-1.5 w-24 bg-primary-500 rounded-full" />
                </div>

                <div className="max-w-4xl mx-auto flex flex-col gap-10">
                    {data.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="group glass-card rounded-2xl border border-slate-900/10 dark:border-white/10 p-5 sm:p-8 hover:border-primary-500/30 transition-colors duration-500"
                        >
                            {/* Header */}
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center shrink-0 mt-1">
                                        <GitBranch className="w-5 h-5 text-primary-400" />
                                    </div>
                                    <div>
                                        <a
                                            href={item.repoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm font-bold text-primary-400 uppercase tracking-widest hover:text-primary-300 transition-colors flex items-center gap-1.5 mb-1"
                                        >
                                            {item.repo}
                                            <ExternalLink className="w-3 h-3" />
                                        </a>
                                        <h3 className="text-xl font-black font-oswald text-slate-900 dark:text-white uppercase tracking-tight group-hover:text-primary-400 transition-colors">
                                            {item.title}
                                        </h3>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    <span className="px-3 py-1 rounded-full glass border border-slate-900/10 dark:border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
                                        {item.date}
                                    </span>
                                    {statusBadge(item.status)}
                                </div>
                            </div>

                            {/* PR / Issue links */}
                            <div className="flex items-center gap-4 mb-6">
                                {item.issue && item.issueUrl && (
                                    <a
                                        href={item.issueUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                                    >
                                        <GitBranch className="w-3.5 h-3.5" />
                                        Issue #{item.issue}
                                    </a>
                                )}
                                {item.pr && item.prUrl && (
                                    <a
                                        href={item.prUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                                    >
                                        {item.status.toLowerCase() === "merged" ? (
                                            <GitMerge className="w-3.5 h-3.5" />
                                        ) : (
                                            <GitPullRequest className="w-3.5 h-3.5" />
                                        )}
                                        PR #{item.pr}
                                    </a>
                                )}
                            </div>

                            {/* Description */}
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                                {item.description}
                            </p>

                            {/* Highlights */}
                            <div className="space-y-4">
                                {item.highlights.map((h, idx) => (
                                    <div key={idx} className="flex gap-3">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 shrink-0" />
                                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                                            {renderBold(h)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
