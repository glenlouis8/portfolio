"use client";

import { useState } from "react";
import { PortfolioData } from "@/types";
import { ProjectCard } from "./project-card";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProjectsSectionProps {
    data: PortfolioData["projects"];
}

export function ProjectsSection({ data }: ProjectsSectionProps) {
    const categoryOrder = ["Agentic AI & RAG", "MLOps & Infrastructure", "Computer Vision & Deep Learning"];
    const categories = Array.from(new Set(data.map((p) => p.category))).sort((a, b) => {
        return categoryOrder.indexOf(a) - categoryOrder.indexOf(b);
    });

    const [activeFilter, setActiveFilter] = useState<string>("All");
    const filters = ["All", ...categories];

    const filteredProjects = activeFilter === "All"
        ? data
        : data.filter((p) => p.category === activeFilter);

    // Group filtered projects by category for display
    const visibleCategories = activeFilter === "All" ? categories : [activeFilter];
    const groupedProjects = visibleCategories.reduce((acc, category) => {
        acc[category] = filteredProjects
            .filter((p) => p.category === category)
            .sort((a, b) => {
                const pa = a.priority ?? 999;
                const pb = b.priority ?? 999;
                if (pa !== pb) return pa - pb;
                if (a.isMain && !b.isMain) return -1;
                if (!a.isMain && b.isMain) return 1;
                return 0;
            });
        return acc;
    }, {} as Record<string, PortfolioData["projects"]>);

    return (
        <section id="projects" className="py-24 relative">
            <div className="container px-6 mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-black font-oswald text-slate-900 dark:text-white uppercase tracking-tighter mb-4">
                            Technical <span className="text-primary-500 italic">Work</span>
                        </h2>
                        <div className="h-1.5 w-24 bg-primary-500 rounded-full"></div>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 max-w-md font-medium">
                        A curated selection of my latest projects in AI Engineering, Data Science, and MLOps.
                    </p>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap gap-3 mb-16">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={cn(
                                "px-5 py-2 rounded-full text-xs font-semibold tracking-wide border transition-all duration-300",
                                activeFilter === filter
                                    ? "bg-primary-500 text-black border-primary-500 shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                                    : "border-slate-900/10 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-900/20 dark:hover:border-white/20 glass"
                            )}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                <div className="flex flex-col gap-16 md:gap-24 max-w-7xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeFilter}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="flex flex-col gap-16 md:gap-24"
                        >
                            {visibleCategories.map((category) => (
                                groupedProjects[category]?.length > 0 && (
                                    <div key={category} className="flex flex-col gap-12">
                                        <div className="flex items-center gap-4">
                                            <h3 className="text-2xl md:text-3xl font-black font-oswald text-slate-900/40 dark:text-white/40 uppercase tracking-[0.2em]">
                                                {category}
                                            </h3>
                                            <div className="h-px flex-1 bg-slate-900/5 dark:bg-white/5"></div>
                                        </div>
                                        <div className="grid grid-cols-1 gap-10 md:gap-16">
                                            {groupedProjects[category].map((project, index) => (
                                                <ProjectCard key={project.id} project={project} index={index} />
                                            ))}
                                        </div>
                                    </div>
                                )
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
