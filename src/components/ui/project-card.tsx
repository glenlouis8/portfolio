"use client";

import { motion } from "framer-motion";
import { Project } from "@/types";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
    project: Project;
    index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300"
        >
            <div className="p-8 md:p-10 flex flex-col h-full">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                    <div>
                        <h3 className="text-4xl font-oswald font-bold text-black mb-2 group-hover:text-[#F57F17] transition-colors uppercase tracking-tight">
                            {project.name}
                        </h3>
                        <p className="text-slate-700 text-lg leading-relaxed font-medium">
                            {project.description}
                        </p>
                    </div>

                    <div className="flex gap-3 shrink-0">
                        {project.demoLink && (
                            <Link
                                href={project.demoLink}
                                target="_blank"
                                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-black text-white hover:bg-[#3b82f6] hover:text-black transition-all duration-300 transform hover:rotate-12 hover:scale-110 shadow-lg"
                                title="View Demo"
                            >
                                <ExternalLink size={20} />
                            </Link>
                        )}
                        {project.githubLink && project.githubLink !== "#" && (
                            <Link
                                href={project.githubLink.startsWith('http') ? project.githubLink : `https://${project.githubLink}`}
                                target="_blank"
                                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 text-slate-900 border-2 border-black hover:bg-black hover:text-white transition-all duration-300 transform hover:-rotate-12 hover:scale-110"
                                title="View Code"
                            >
                                <Github size={20} />
                            </Link>
                        )}
                    </div>
                </div>

                <div className="w-full h-px bg-slate-100 mb-6" />

                {/* Extended Details - Light Mode */}
                <div className="mb-8">
                    <h4 className="text-sm font-bold text-black uppercase tracking-wider mb-4 flex items-center gap-2">
                        <span className="w-1 h-4 bg-[#3b82f6] rounded-full"></span>
                        {project.summary ? "Overview" : "Key Achievements"}
                    </h4>
                    {project.summary ? (
                        <p className="text-slate-700 text-base leading-relaxed font-medium">
                            {project.summary}
                        </p>
                    ) : (
                        <ul className="space-y-3">
                            {project.highlights.map((highlight, i) => (
                                <li key={i} className="flex items-start gap-3 text-slate-700 text-base leading-relaxed font-medium">
                                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                                    <span>{highlight}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Tech Stack - Full List */}
                <div className="mt-auto">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                        {project.skills.map((skill) => (
                            <span key={skill} className="px-3 py-1.5 rounded-lg bg-slate-50 text-slate-700 text-sm font-bold border border-slate-200 hover:border-black hover:bg-black hover:text-[#3b82f6] transition-colors cursor-default">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="w-full h-2 bg-black transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            <div className="absolute bottom-0 right-0 w-2 h-0 bg-[#3b82f6] group-hover:h-full transition-all duration-500 delay-100" />
        </motion.div>
    );
}
