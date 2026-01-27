"use client";

import { motion } from "framer-motion";
import { PortfolioData } from "@/types";
import { GraduationCap } from "lucide-react";

interface EducationProps {
    data: PortfolioData["education"];
    certifications: PortfolioData["certifications"];
}

export function EducationSection({ data, certifications }: EducationProps) {
    return (
        <section id="education" className="py-24 relative bg-white">
            <div className="container px-4 mx-auto">
                <div className="grid md:grid-cols-2 gap-16">
                    {/* Education */}
                    <div>
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3 text-black font-oswald uppercase tracking-wide">
                                <GraduationCap className="text-black w-8 h-8" />
                                Education
                            </h2>
                            <div className="h-2 w-20 bg-[#3b82f6]"></div>
                        </div>

                        <div className="space-y-8">
                            {data.map((edu, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="pl-6 border-l-4 border-[#3b82f6] py-1"
                                >
                                    <h3 className="text-2xl font-bold text-black font-oswald uppercase mb-1">{edu.institution}</h3>
                                    <p className="text-slate-800 font-bold mb-1">{edu.area}</p>
                                    <div className="flex justify-between text-sm text-slate-600 font-medium uppercase tracking-wider">
                                        <span>{edu.studyType}</span>
                                        <span className="bg-black text-[#3b82f6] px-2 rounded-sm">{edu.endDate}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications */}
                    <div>
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3 text-black font-oswald uppercase tracking-wide">
                                <span className="text-[#3b82f6] text-4xl shadow-black drop-shadow-sm">★</span>
                                Certifications
                            </h2>
                            <div className="h-2 w-20 bg-[#3b82f6]"></div>
                        </div>

                        <div className="space-y-4">
                            {certifications.map((cert, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="p-4 rounded-lg bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-md transition-all text-slate-700 font-medium"
                                >
                                    <p>{cert}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
