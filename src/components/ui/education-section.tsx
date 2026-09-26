"use client";

import { motion } from "framer-motion";
import { PortfolioData } from "@/types";
import { GraduationCap, ShieldCheck } from "lucide-react";

interface EducationProps {
    data: PortfolioData["education"];
    certifications: PortfolioData["certifications"];
}

export function EducationSection({ data, certifications }: EducationProps) {
    return (
        <section id="education" className="py-24 relative bg-white dark:bg-slate-950">
            <div className="container px-6 mx-auto">
                <div className="grid md:grid-cols-2 gap-16 md:gap-20">
                    {/* Education */}
                    <div>
                        <div className="mb-8 md:mb-12">
                            <h2 className="text-3xl md:text-5xl font-black font-oswald text-slate-900 dark:text-white uppercase tracking-tighter mb-4">
                                Education
                            </h2>
                            <div className="h-1.5 w-16 md:w-20 bg-primary-500 rounded-full"></div>
                        </div>

                        <div className="space-y-10">
                            {data.map((edu, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="relative pl-8 border-l-2 border-primary-500/30"
                                >
                                    <p className="text-primary-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-3">
                                        {edu.studyType}
                                    </p>
                                    <h3 className="text-xl font-black font-oswald text-slate-900 dark:text-white uppercase tracking-tight mb-2">
                                        {edu.institution}
                                    </h3>
                                    <p className="text-slate-600 dark:text-slate-300 font-medium tracking-wide">
                                        {edu.area}
                                    </p>
                                    <div className="mt-6 flex items-center justify-between">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                                            Completed
                                        </span>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-primary-500">
                                            {edu.endDate}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications */}
                    <div>
                        <div className="mb-8 md:mb-12">
                            <h2 className="text-3xl md:text-5xl font-black font-oswald text-slate-900 dark:text-white uppercase tracking-tighter mb-4">
                                Certifications
                            </h2>
                            <div className="h-1.5 w-16 md:w-20 bg-accent-500 rounded-full"></div>
                        </div>

                        <div className="grid gap-4">
                            {certifications.map((cert, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="p-6 rounded-2xl glass-card group hover:bg-slate-100 dark:hover:bg-slate-900/60 transition-all duration-300"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 shrink-0 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-500 group-hover:bg-accent-500 group-hover:text-black transition-colors">
                                            <ShieldCheck size={20} />
                                        </div>
                                        <div>
                                            <p className="text-slate-600 dark:text-slate-300 font-bold text-sm tracking-wide group-hover:text-slate-900 dark:group-hover:text-white transition-colors leading-snug">
                                                {cert.name}
                                            </p>
                                            <p className="text-accent-500/70 text-xs font-semibold uppercase tracking-widest mt-1">
                                                {cert.issuer}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
