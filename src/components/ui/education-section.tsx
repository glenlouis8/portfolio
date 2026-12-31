"use client";

import { SectionHeader } from "./section-header";
import { motion } from "framer-motion";
import { PortfolioData } from "@/types";
import { ShieldCheck } from "lucide-react";

interface EducationProps {
    data: PortfolioData["education"];
    certifications: PortfolioData["certifications"];
}

export function EducationSection({ data, certifications }: EducationProps) {
    return (
        <section id="education" className="py-10 sm:py-16 scroll-mt-16 sm:scroll-mt-12 relative">
            <div className="container px-6 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                    {/* Education */}
                    <div>
                        <SectionHeader index="05 / Education" title="Education" />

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
                                    <p className="text-primary-400 font-bold text-xs tracking-[0.2em] mb-3">
                                        {edu.studyType}
                                    </p>
                                    <h3 className="text-xl font-medium font-oswald text-slate-900 dark:text-white tracking-tight mb-2">
                                        {edu.institution}
                                    </h3>
                                    <p className="text-slate-600 dark:text-slate-300 font-medium tracking-wide">
                                        {edu.area}
                                    </p>
                                    <div className="mt-6 flex items-center justify-between">
                                        <span className="text-xs font-medium text-slate-500">
                                            Completed
                                        </span>
                                        <span className="text-xs font-medium text-primary-500">
                                            {edu.endDate}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications */}
                    <div>
                        <SectionHeader index="06 / Certifications" title="Certifications" />

                        <div className="grid grid-cols-1 gap-4 [overflow-wrap:anywhere]">
                            {certifications.map((cert, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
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
                                            <p className="text-accent-500/70 text-xs font-semibold mt-1">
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
