"use client";

import { PortfolioData } from "@/types";
import { ProjectCard } from "./project-card";

interface ProjectsSectionProps {
    data: PortfolioData["projects"];
}

export function ProjectsSection({ data }: ProjectsSectionProps) {
    return (
        <section id="projects" className="py-12 relative">
            <div className="container px-4 mx-auto">
                <div className="mb-16">
                    <h2 className="text-3xl md:text-5xl font-oswald font-bold mb-4 text-slate-900 tracking-tight">
                        Technical Projects
                    </h2>
                    <div className="h-1 w-20 bg-primary-500 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 gap-12 max-w-4xl mx-auto">
                    {data.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
