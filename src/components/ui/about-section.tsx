"use client";

import { motion } from "framer-motion";
import { PortfolioData } from "@/types";
import { Sparkles } from "lucide-react";

interface AboutProps {
    data: PortfolioData["basics"];
}

export function AboutSection({ data }: AboutProps) {
    const about = data.about;
    if (!about) return null;

    return (
        <section id="about" className="py-24 md:py-32 relative bg-white dark:bg-slate-950 border-y border-slate-900/5 dark:border-white/5 overflow-hidden">
            <div className="absolute inset-0 bg-grid-white opacity-20 pointer-events-none" />
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[400px] bg-primary-500/5 blur-[80px] rounded-full pointer-events-none" style={{ transform: "translate(0, -50%) translateZ(0)" }} />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto">
                    {/* Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="mb-12"
                    >
                        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-primary-500 mb-4">
                            {about.headline}
                        </p>
                        <div className="h-1.5 w-20 bg-primary-500 rounded-full" />
                    </motion.div>

                    {/* Through-line paragraph */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="text-2xl md:text-4xl font-black font-oswald text-slate-900 dark:text-white leading-[1.15] tracking-tight mb-14"
                    >
                        {about.body}
                    </motion.p>

                    {/* Differentiator chips */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: { opacity: 0 },
                            visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
                        }}
                        className="flex flex-wrap gap-3 mb-12"
                    >
                        {about.differentiators.map((item) => (
                            <motion.div
                                key={item}
                                variants={{
                                    hidden: { opacity: 0, y: 12 },
                                    visible: { opacity: 1, y: 0 },
                                }}
                                className="flex items-center gap-2.5 px-5 py-3 rounded-2xl glass-card border border-slate-900/5 dark:border-white/5 hover:border-primary-500/20 transition-colors duration-300"
                            >
                                <Sparkles size={14} className="text-primary-500 shrink-0" />
                                <span className="text-sm font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">{item}</span>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Status line */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="flex items-start gap-4 p-6 rounded-3xl bg-primary-500/5 border border-primary-500/10"
                    >
                        <span className="relative flex h-2.5 w-2.5 mt-1.5 shrink-0">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                        </span>
                        <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 font-medium leading-relaxed tracking-wide">
                            {about.status}
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
