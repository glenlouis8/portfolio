"use client";

import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { Project } from "@/types";
import { Github, ExternalLink, ChevronRight, Binary } from "lucide-react";
import { useState, useRef, useEffect } from "react";


import { cn } from "@/lib/utils";
import Image from "next/image";

import Link from "next/link";

interface ProjectCardProps {
    project: Project;
    index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

    // 3D Tilt Logic
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        x.set(0);
        y.set(0);
    };

    return (
        <div className="relative">
            {/* Animated gradient border for featured cards */}
            {project.isMain && (
                <div aria-hidden className="absolute -inset-[1px] rounded-[2.5rem] overflow-hidden pointer-events-none">
                    <div
                        className="absolute inset-[-60%] origin-center spin-border"
                        style={{
                            background:
                                "conic-gradient(from 0deg, transparent 0%, rgba(139,92,246,0.5) 15%, rgba(139,92,246,0.15) 25%, transparent 40%, rgba(34,211,238,0.3) 60%, transparent 75%)",
                        }}
                    />
                </div>
            )}
        <motion.div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, y: 60, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: "100px" }}
            className={cn(
                "group relative flex flex-col md:flex-row bg-slate-900/60 backdrop-blur-xl rounded-[2.5rem] overflow-hidden border transition-colors duration-500",
                project.isMain ? "border-primary-500/10 featured-card-glow" : "border-white/5",
                isHovered ? "border-primary-500/30 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.7)]" : ""
            )}
        >
            {/* Luminous Trail / Glow Effect */}
            <motion.div
                animate={{
                    opacity: isHovered ? 1 : 0,
                    scale: isHovered ? 1.2 : 1,
                }}
                className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-accent-500/10 pointer-events-none transition-all duration-700"
            />

            {/* Project Image Content */}
            <Link href={`/projects/${project.id}`} data-cursor="project" className="relative w-full md:w-[40%] aspect-[16/10] md:aspect-auto overflow-hidden block">
                {project.image ? (
                    <motion.div
                        className="relative w-full h-full bg-slate-950"
                        style={{ y: yParallax }}
                    >
                        <Image
                            src={project.image}
                            alt={project.name}
                            fill
                            className="object-contain scale-[1.2] transition-transform duration-[1.5s] ease-out group-hover:scale-[1.25]"
                            priority={project.isMain}
                        />
                    </motion.div>
                ) : (
                    <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                        <Binary size={48} className="text-slate-600" />
                    </div>
                )}

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/10 to-slate-950/40 hidden md:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent md:hidden" />

                {/* Featured Tag */}
                {project.isMain && (
                    <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        className="absolute top-8 left-8 px-5 py-2 bg-primary-500 text-black font-black text-[10px] uppercase tracking-[0.2em] rounded-full shadow-[0_0_30px_rgba(139,92,246,0.6)] z-20"
                    >
                        Featured Project
                    </motion.div>
                )}
            </Link>

            {/* Project Info Content */}
            <div className="flex-1 p-6 md:p-10 md:px-12 lg:p-14 flex flex-col relative z-20">
                <div className="flex flex-wrap gap-2 mb-6 md:mb-8">
                    {project.skills.slice(0, 3).map((skill) => (
                        <span key={skill} className="text-[10px] font-black uppercase tracking-widest text-primary-400 px-3 md:px-4 py-1.5 rounded-full border border-primary-500/20 bg-primary-500/5">
                            {skill}
                        </span>
                    ))}
                    {project.skills.length > 3 && (
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-3 md:px-4 py-1.5 bg-white/5 rounded-full">
                            +{project.skills.length - 3}
                        </span>
                    )}
                </div>

                <Link href={`/projects/${project.id}`} className="group/title block">
                    <h3 className="text-2xl md:text-5xl font-black font-oswald text-white uppercase tracking-tighter mb-4 md:mb-6 leading-[0.9] group-hover/title:text-primary-500 transition-colors">
                        {project.name}
                    </h3>
                </Link>
                <div className="flex-1">
                    <p className="text-slate-400 font-normal leading-relaxed mb-8 md:mb-12 text-sm md:text-xl md:max-w-[90%] tracking-wide">
                        {project.summary || project.description}
                    </p>

                    {project.keyOutcome && (
                        <div className="mb-8 p-5 rounded-2xl bg-white/5 border-l-2 border-primary-500 max-w-[90%] md:max-w-md">
                            <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-primary-500 mb-1">Key Impact</h4>
                            <p className="text-white text-xs md:text-sm font-medium italic opacity-90 leading-relaxed">
                                "{project.keyOutcome}"
                            </p>
                        </div>
                    )}
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-4 md:gap-8">
                    <div className="flex items-center gap-6 md:gap-8">
                        {project.githubLink && (
                            <a
                                href={project.githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-white/50 font-black text-[10px] md:text-xs uppercase tracking-[0.2em] hover:text-white transition-all duration-300"
                            >
                                <Github size={16} className="text-primary-500 md:w-[18px] md:h-[18px]" /> Source
                            </a>
                        )}
                        {project.demoLink && (
                            <a
                                href={project.demoLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-white/50 font-black text-[10px] md:text-xs uppercase tracking-[0.2em] hover:text-white transition-all duration-300"
                            >
                                <ExternalLink size={16} className="text-primary-500 md:w-[18px] md:h-[18px]" /> Visit
                            </a>
                        )}
                    </div>

                    <Link
                        href={`/projects/${project.id}`}
                        className="ml-auto flex items-center gap-2 md:gap-3 text-white font-black text-[10px] md:text-xs uppercase tracking-[0.3em] group/btn"
                    >
                        Learn More
                        <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-white/10 group-hover/btn:bg-white group-hover/btn:text-black transition-all duration-500">
                            <ChevronRight size={18} className="md:w-[20px] md:h-[20px]" />
                        </div>
                    </Link>
                </div>
            </div>

            {/* Corner Decorative Accent */}
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="w-12 h-12 border-t-2 border-r-2 border-primary-500/40 rounded-tr-3xl" />
            </div>
        </motion.div>
        </div>
    );
}
