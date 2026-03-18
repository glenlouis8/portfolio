"use client";

import { PortfolioData } from "@/types";
import { ArrowLeft, Github, Terminal, Globe } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import portfolioData from "@/data/portfolio.json";
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import { motion, useScroll, useSpring } from "framer-motion";

const typedPortfolioData = portfolioData as PortfolioData;

function renderBold(text: string) {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, i) =>
        i % 2 === 1 ? <strong key={i} className="text-white font-bold">{part}</strong> : part
    );
}

export default function ProjectPage() {
    const { id } = useParams();
    const project = typedPortfolioData.projects.find((p) => p.id === id);

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-slate-950 text-white font-inter selection:bg-primary-500/30">
            <Navbar />

            {/* Scroll Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-primary-500 origin-left z-[60] shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                style={{ scaleX }}
            />

            {/* Hero Section of Project */}
            <section className="relative pt-40 pb-20 overflow-hidden">
                {/* Background Accents */}
                <div className="absolute inset-0 bg-grid-white opacity-20 pointer-events-none" />
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary-500/10 blur-[180px] rounded-full pointer-events-none"
                />

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <Link
                            href="/#projects"
                            className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass border border-white/10 text-slate-400 hover:text-white hover:border-primary-500/30 transition-all duration-300 mb-16 group"
                        >
                            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Back to Projects</span>
                        </Link>
                    </motion.div>

                    <div className="flex flex-col lg:flex-row gap-20 items-center">
                        <div className="flex-1">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="flex flex-wrap gap-2.5 mb-8"
                            >
                                {project.skills.map((skill) => (
                                    <span key={skill} className="text-[10px] font-black uppercase tracking-widest text-primary-400 px-4 py-1.5 rounded-xl border border-primary-500/20 bg-primary-500/5">
                                        {skill}
                                    </span>
                                ))}
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 40, skewY: 2 }}
                                animate={{ opacity: 1, y: 0, skewY: 0 }}
                                transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                className="text-4xl md:text-8xl font-black font-oswald uppercase tracking-tighter mb-8 md:mb-10 leading-[0.85]"
                            >
                                {project.name.split(':').map((part, i) => (
                                    <span key={i} className="block">
                                        {part.trim()}
                                        {i === 0 && project.name.includes(':') && <span className="text-primary-500 italic">:</span>}
                                    </span>
                                ))}
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                                className="text-xl text-slate-400 font-normal leading-relaxed max-w-2xl mb-12 tracking-wide"
                            >
                                {project.description}
                            </motion.p>

                            {project.keyOutcome && (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8, delay: 0.6 }}
                                    className="mb-12 p-6 rounded-3xl bg-primary-500/5 border border-primary-500/10 relative overflow-hidden group"
                                >
                                    <div className="absolute top-0 left-0 w-1 h-full bg-primary-500" />
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-500 mb-2">Core Impact</h4>
                                    <p className="text-white font-medium text-lg leading-relaxed italic">
                                        "{project.keyOutcome}"
                                    </p>
                                </motion.div>
                            )}

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.7 }}
                                className="flex flex-col sm:flex-row flex-wrap gap-4 md:gap-6"
                            >
                                {project.githubLink && (
                                    <motion.a
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        href={project.githubLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-3 px-8 md:px-10 py-4 md:py-5 bg-white text-black font-black uppercase tracking-widest rounded-2xl hover:bg-slate-200 transition-all duration-500 relative overflow-hidden group/link"
                                    >
                                        <Github size={20} /> <span className="relative z-10 text-xs md:text-sm">Exploration Source</span>
                                        <div className="absolute inset-0 bg-primary-500 translate-y-full group-hover/link:translate-y-0 transition-transform duration-300" />
                                    </motion.a>
                                )}
                                {project.demoLink && (
                                    <motion.a
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        href={project.demoLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-3 px-8 md:px-10 py-4 md:py-5 border border-white/10 rounded-2xl font-black uppercase tracking-widest hover:bg-white/5 transition-all duration-500 group/demo"
                                    >
                                        <Globe size={20} className="text-primary-500 group-hover/demo:rotate-12 transition-transform" /> <span className="text-xs md:text-sm">Production View</span>
                                    </motion.a>
                                )}
                            </motion.div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, x: 50, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="w-full lg:w-[48%] relative aspect-[16/10] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl glass-card group"
                        >
                            {project.image && (
                                <Image
                                    src={project.image}
                                    alt={project.name}
                                    fill
                                    className="object-cover transition-transform duration-[2s] group-hover:scale-105"
                                    priority
                                />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Highlights Section */}
            <section className="py-32 relative">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-5xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-6 mb-24"
                        >
                            <div className="h-px flex-1 bg-white/10" />
                            <h2 className="text-2xl md:text-3xl font-black font-oswald uppercase tracking-[0.3em] text-slate-500">
                                Architecture <span className="text-white">Breakdown</span>
                            </h2>
                            <div className="h-px flex-1 bg-white/10" />
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: {
                                        staggerChildren: 0.2
                                    }
                                }
                            }}
                            className="grid grid-cols-1 gap-12"
                        >
                            {project.highlights.map((highlight, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={{
                                        hidden: { opacity: 0, x: -30, filter: "blur(10px)" },
                                        visible: { opacity: 1, x: 0, filter: "blur(0px)" }
                                    }}
                                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    className="flex flex-col md:flex-row gap-6 md:gap-10 group bg-slate-900/40 p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-white/5 hover:border-primary-500/20 transition-all duration-500"
                                >
                                    <div className="shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-2xl md:rounded-3xl bg-slate-950 border border-white/10 flex items-center justify-center text-primary-500 group-hover:bg-primary-500 group-hover:text-black transition-all duration-700 transform group-hover:-rotate-12 group-hover:scale-110 shadow-xl">
                                        <span className="font-black font-oswald text-xl md:text-2xl">0{idx + 1}</span>
                                    </div>
                                    <div className="flex-1 md:pt-4">
                                        <p className="text-base md:text-xl text-slate-300 leading-relaxed font-normal tracking-wide opacity-90 group-hover:text-white transition-colors duration-500">
                                            {renderBold(highlight)}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Visual Accent */}
            <section className="py-32 border-t border-white/5 bg-slate-900/10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="container mx-auto px-6 text-center"
                >
                    <Terminal size={64} className="mx-auto text-primary-500/10 mb-10 translate-y-4" />
                    <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.5em]">Systems Analysis Concluded</p>
                    <div className="mt-16 inline-block">
                        <Link
                            href="/#projects"
                            className="text-white/30 hover:text-white transition-colors text-xs font-black uppercase tracking-[0.3em] flex items-center gap-4 group"
                        >
                            <div className="h-px w-12 bg-white/10 group-hover:w-20 group-hover:bg-primary-500 transition-all duration-500" />
                            Continue Exploration
                        </Link>
                    </div>
                </motion.div>
            </section>

            <Footer data={typedPortfolioData.basics} />
        </main>
    );
}
