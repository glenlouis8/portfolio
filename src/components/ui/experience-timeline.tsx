"use client";

import { motion } from "framer-motion";
import { PortfolioData } from "@/types";
import { BentoGrid, BentoGridItem } from "./bento-grid";
import { Briefcase, Calendar, Building2 } from "lucide-react";

interface ExperienceProps {
    data: PortfolioData["experience"];
}

const Skeleton = ({ children }: { children: React.ReactNode }) => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 border border-white/5 p-4">
        {children}
    </div>
);

export function ExperienceTimeline({ data }: ExperienceProps) {
    return (
        <section id="experience" className="py-12 relative bg-white">
            <div className="container px-4 mx-auto">
                <div className="mb-20">
                    <h2 className="text-4xl md:text-6xl font-oswald font-bold mb-6 text-slate-900 uppercase tracking-tighter">
                        Work <span className="text-[#3b82f6] bg-black px-2">Experience</span>
                    </h2>
                    <div className="h-2 w-32 bg-[#3b82f6]"></div>
                </div>

                <BentoGrid className="max-w-4xl mx-auto grid-cols-1 md:grid-cols-1">
                    {data.map((job, i) => (
                        <BentoGridItem
                            key={i}
                            title={
                                <span className="text-black font-bold text-xl uppercase tracking-tight">{job.company}</span>
                            }
                            description={
                                <div className="text-sm text-slate-700 mt-2 space-y-2">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex flex-col">
                                            <span className="text-black font-bold font-mono text-sm">{job.position}</span>
                                            <span className="text-slate-500 font-mono text-xs flex items-center gap-1 mt-1">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                                                {job.location}
                                            </span>
                                        </div>
                                        <span className="bg-[#3b82f6] px-2 py-0.5 rounded-full text-black font-bold text-xs uppercase tracking-wider whitespace-nowrap">{job.startDate} - {job.endDate}</span>
                                    </div>
                                    {job.highlights.map((h, idx) => (
                                        <p key={idx} className="leading-relaxed text-slate-700 font-medium">• {h}</p>
                                    ))}
                                </div>
                            }
                            header={
                                <div className="flex flex-1 w-full h-32 rounded-xl bg-[#FFF9C4]/30 border border-[#3b82f6]/20 p-4 flex items-end justify-between group-hover/bento:scale-105 transition-transform duration-300">
                                    <Building2 className="text-black h-10 w-10 opacity-100" />
                                    <div className="text-xs font-mono text-black self-start font-bold">0{i + 1}</div>
                                </div>
                            }
                            className="col-span-1"
                        />
                    ))}
                </BentoGrid>
            </div>
        </section>
    );
}
