"use client";

import { motion } from "framer-motion";
import { PortfolioData } from "@/types";

interface SkillsProps {
    data: PortfolioData["skills"];
}

export function SkillsSection({ data }: SkillsProps) {
    const { categories } = data;

    return (
        <section id="skills" className="py-32 bg-slate-950 relative overflow-hidden border-y border-white/5">
            <div className="absolute inset-0 bg-grid-white opacity-20 pointer-events-none" />

            {/* Ambient Background Glows */}
            <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-500/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] bg-accent-500/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex items-center gap-4 px-6 py-2 rounded-full glass border border-white/10 mb-6"
                    >
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-400">Technical Arsenal</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-3xl md:text-6xl font-black font-oswald text-white uppercase tracking-tighter"
                    >
                        STRATEGIC <span className="text-primary-500 italic">TOOLKIT</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-6 text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed"
                    >
                        Four specialized pillars designed for production-grade AI systems,
                        focusing on autonomous intelligence, robust infrastructure, and data integrity.
                    </motion.p>
                </div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.15,
                                delayChildren: 0.3
                            }
                        }
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {categories.map((category, idx) => (
                        <motion.div
                            key={category.name}
                            variants={{
                                hidden: { opacity: 0, y: 40, scale: 0.95 },
                                visible: { opacity: 1, y: 0, scale: 1 }
                            }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ y: -8 }}
                            className="group relative h-full"
                        >
                            <div className="h-full p-8 rounded-[2.5rem] bg-slate-900/40 backdrop-blur-xl border border-white/5 hover:border-primary-500/30 transition-all duration-500 flex flex-col shadow-2xl">
                                <div className="mb-10">
                                    <div className="w-14 h-14 rounded-3xl bg-slate-950 border border-white/10 flex items-center justify-center text-primary-500 mb-8 group-hover:bg-primary-500 group-hover:text-black transition-all duration-500 transform group-hover:-rotate-12">
                                        <span className="font-oswald font-black text-xl">0{idx + 1}</span>
                                    </div>
                                    <h3 className="text-2xl font-black font-oswald text-white uppercase tracking-tighter leading-none mb-6">
                                        {category.name.split(' & ').map((part, i) => (
                                            <span key={i} className="block">
                                                {part.trim()} {i === 0 && category.name.includes('&') && <span className="text-primary-500">&</span>}
                                            </span>
                                        ))}
                                    </h3>
                                </div>

                                <div className="flex flex-wrap gap-2.5 mt-auto">
                                    {category.items.map((skill) => (
                                        <motion.span
                                            key={skill}
                                            whileHover={{ scale: 1.05, borderColor: "rgba(59, 130, 246, 0.5)", color: "#fff" }}
                                            className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-4 py-2 rounded-xl bg-slate-950 border border-white/5 transition-all duration-300 cursor-default"
                                        >
                                            {skill}
                                        </motion.span>
                                    ))}
                                </div>

                                {/* Hover Glow Accent */}
                                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-primary-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
