"use client";

import { motion } from "framer-motion";
import { PortfolioData } from "@/types";
import { Briefcase, Calendar, Building2 } from "lucide-react";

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
    return (
        <section id="experience" className="py-24 relative bg-white dark:bg-slate-950">
            <div className="container px-6 mx-auto">
                <div className="mb-20">
                    <h2 className="text-4xl md:text-6xl font-black font-oswald text-slate-900 dark:text-white uppercase tracking-tighter mb-4">
                        Professional <span className="text-primary-500 italic">Timeline</span>
                    </h2>
                    <div className="h-1.5 w-24 bg-primary-500 rounded-full"></div>
                </div>

                <div className="max-w-4xl mx-auto flex flex-col gap-12">
                    {data.map((job, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative pl-8 md:pl-12 border-l border-slate-900/10 dark:border-white/10 pb-12 last:pb-0"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-[-5px] top-0 w-[11px] h-[11px] rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-primary-500 group-hover:scale-150 transition-transform duration-300" />

                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                                <div className="flex items-center gap-4">
                                    {job.logo && (
                                        <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-white border border-slate-900/10 dark:border-white/10 p-2 flex items-center justify-center overflow-hidden shrink-0 group-hover:border-primary-500/30 transition-colors duration-500">
                                            <img src={job.logo} alt={job.company} className="w-full h-full object-contain" />
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="text-2xl font-black font-oswald text-slate-900 dark:text-white uppercase tracking-tight mb-1 group-hover:text-primary-400 transition-colors">
                                            {job.company}
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-3 mb-2">
                                            <p className="text-primary-500 font-black text-sm uppercase tracking-[0.2em]">
                                                {job.position}
                                            </p>
                                            {job.employmentType && (
                                                <span className="px-2 py-0.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-[9px] font-black uppercase tracking-widest text-primary-400">
                                                    {job.employmentType}
                                                </span>
                                            )}
                                            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1.5 opacity-60">
                                                <span className="w-1 h-1 rounded-full bg-slate-400 dark:bg-slate-700" />
                                                {job.location}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <span className="px-4 py-1.5 rounded-full glass border border-slate-900/10 dark:border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">
                                    {job.startDate} – {job.endDate}
                                </span>
                            </div>

                            <div className="space-y-6">
                                {job.highlights.map((h, idx) => (
                                    <p key={idx} className="text-slate-600 dark:text-slate-300 leading-relaxed font-normal tracking-wide opacity-90">
                                        {renderBold(h)}
                                    </p>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
