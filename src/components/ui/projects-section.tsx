"use client";

import { PortfolioData } from "@/types";
import { ProjectCard } from "./project-card";

interface ProjectsSectionProps {
    data: PortfolioData["projects"];
}

export function ProjectsSection({ data }: ProjectsSectionProps) {
    const categoryOrder = ["Agentic AI & RAG", "MLOps & Infrastructure", "Computer Vision & Deep Learning"];
    const categories = Array.from(new Set(data.map((p) => p.category))).sort((a, b) => {
        return categoryOrder.indexOf(a) - categoryOrder.indexOf(b);
    });

    const groupedProjects = categories.reduce((acc, category) => {
        acc[category] = data
            .filter((p) => p.category === category)
            .sort((a, b) => {
                if (a.isMain && !b.isMain) return -1;
                if (!a.isMain && b.isMain) return 1;
                return 0;
            });
        return acc;
    }, {} as Record<string, PortfolioData["projects"]>);

    return (
        <section id="projects" className="py-24 relative">
            <div className="container px-6 mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-black font-oswald text-white uppercase tracking-tighter mb-4">
                            Technical <span className="text-primary-500 italic">Work</span>
                        </h2>
                        <div className="h-1.5 w-24 bg-primary-500 rounded-full"></div>
                    </div>
                    <p className="text-slate-400 max-w-md font-medium">
                        A curated selection of my latest projects in AI Engineering, Data Science, and MLOps.
                    </p>
                </div>

                <div className="flex flex-col gap-24 max-w-7xl mx-auto">
                    {categories.map((category) => (
                        <div key={category} className="flex flex-col gap-12">
                            <div className="flex items-center gap-4">
                                <h3 className="text-2xl md:text-3xl font-black font-oswald text-white/40 uppercase tracking-[0.2em]">
                                    {category}
                                </h3>
                                <div className="h-px flex-1 bg-white/5"></div>
                            </div>
                            <div className="grid grid-cols-1 gap-16">
                                {groupedProjects[category].map((project, index) => (
                                    <ProjectCard key={project.id} project={project} index={index} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
