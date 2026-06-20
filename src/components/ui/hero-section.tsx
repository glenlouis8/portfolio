"use client";

import { motion, useMotionValue, useInView, animate, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Download, Terminal } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Magnetic from "./magnetic";
import { RevealText } from "./reveal-text";
import { useEffect, useRef, useState } from "react";

// Animated counter for stats
function AnimatedCounter({ to, suffix = "" }: { to: number; suffix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const motionVal = useMotionValue(0);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;
        const controls = animate(motionVal, to, {
            duration: 2,
            ease: "easeOut",
            onUpdate(v) {
                if (ref.current) ref.current.textContent = Math.round(v) + suffix;
            },
        });
        return controls.stop;
    }, [isInView, motionVal, to, suffix]);

    return <span ref={ref}>0{suffix}</span>;
}

// Text scramble effect
function ScrambleText({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
    const [display, setDisplay] = useState(text);
    const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

    useEffect(() => {
        let iter = 0;
        let animFrame: number;

        const start = () => {
            const animate = () => {
                iter += 0.6;
                setDisplay(
                    text
                        .split("")
                        .map((char, i) => {
                            if (char === " ") return " ";
                            if (i < iter) return text[i];
                            return CHARS[Math.floor(Math.random() * CHARS.length)];
                        })
                        .join("")
                );
                if (iter < text.length) {
                    animFrame = requestAnimationFrame(animate);
                } else {
                    setDisplay(text);
                }
            };
            animFrame = requestAnimationFrame(animate);
        };

        const timer = setTimeout(start, delay * 1000);
        return () => {
            clearTimeout(timer);
            cancelAnimationFrame(animFrame);
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [text, delay]);

    return <span className={className}>{display}</span>;
}

interface HeroSectionProps {
    data: { name: string; summary: string };
}

export function HeroSection({ data }: HeroSectionProps) {
    // Mouse spotlight in hero section
    const sectionRef = useRef<HTMLElement>(null);
    const spotX = useMotionValue(0.5);
    const spotY = useMotionValue(0.5);
    const smoothX = useSpring(spotX, { stiffness: 60, damping: 20 });
    const smoothY = useSpring(spotY, { stiffness: 60, damping: 20 });
    const [spotEnabled, setSpotEnabled] = useState(false);

    const spotBg = useTransform(
        [smoothX, smoothY],
        ([x, y]: number[]) =>
            `radial-gradient(700px circle at ${x * 100}% ${y * 100}%, rgba(139,92,246,0.07), transparent 70%)`
    );

    useEffect(() => {
        const hasPointer = window.matchMedia("(hover: hover)").matches;
        if (!hasPointer) return;

        const el = sectionRef.current;
        if (!el) return;

        const onMove = (e: MouseEvent) => {
            const rect = el.getBoundingClientRect();
            spotX.set((e.clientX - rect.left) / rect.width);
            spotY.set((e.clientY - rect.top) / rect.height);
            if (!spotEnabled) setSpotEnabled(true);
        };

        el.addEventListener("mousemove", onMove);
        return () => el.removeEventListener("mousemove", onMove);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <section ref={sectionRef} className="relative min-h-[90vh] min-h-[90dvh] flex items-center justify-center overflow-hidden pt-20">
            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 bg-grid-white pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/80 to-slate-950 pointer-events-none" />
            <div className="scanline" />

            {/* Animated Glow Blobs */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-500/10 rounded-full blur-[120px] animate-pulse-slow" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-500/10 rounded-full blur-[120px] animate-pulse-slow delay-1000" />

            {/* Mouse spotlight */}
            {spotEnabled && (
                <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: spotBg }}
                />
            )}

            <div className="container px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-24">
                    {/* Left Side: Content */}
                    <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
                        {/* Availability Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">Available for Work</span>
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
                                },
                            }}
                        >
                            <motion.h1
                                variants={{
                                    hidden: { opacity: 0, y: 40, skewY: 4 },
                                    visible: { opacity: 1, y: 0, skewY: 0 },
                                }}
                                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                className="text-4xl sm:text-7xl md:text-9xl font-black font-oswald text-white leading-[0.85] uppercase tracking-tighter mb-6 md:mb-8"
                            >
                                <span className="block text-primary-500">
                                    <ScrambleText text="MARIAN" delay={0.6} />
                                </span>
                                <span className="block">
                                    <ScrambleText text="GLEN LOUIS" delay={0.9} />
                                </span>
                            </motion.h1>

                            <motion.div
                                variants={{
                                    hidden: { opacity: 0, x: -20 },
                                    visible: { opacity: 1, x: 0 },
                                }}
                                className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10"
                            >
                                <span className="text-xs font-black uppercase tracking-[0.4em] text-slate-400">Architecting</span>
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: 32 }}
                                    transition={{ duration: 1, delay: 1 }}
                                    className="h-px bg-primary-500"
                                />
                                <span className="text-xs font-black uppercase tracking-[0.4em] text-white">Agentic Intelligence</span>
                            </motion.div>

                            <RevealText
                                text={data.summary}
                                className="text-lg md:text-xl text-slate-300 max-w-xl mb-12 font-normal leading-relaxed tracking-wide mx-auto lg:mx-0"
                            />
                        </motion.div>

                        {/* Action Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.8 }}
                            className="flex flex-col sm:flex-row gap-6 items-center justify-center lg:justify-start"
                        >
                            <Magnetic>
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Link
                                        href="#projects"
                                        className="group relative px-10 py-5 bg-white text-black font-black uppercase tracking-widest rounded-2xl overflow-hidden transition-all duration-300 block"
                                        data-cursor="hover"
                                    >
                                        <span className="relative z-10 flex items-center gap-2">
                                            View Work <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                                        </span>
                                        <div className="absolute inset-0 bg-primary-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                    </Link>
                                </motion.div>
                            </Magnetic>

                            <Magnetic>
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Link
                                        href="/resume.pdf"
                                        target="_blank"
                                        className="group px-10 py-5 border border-white/10 rounded-2xl flex items-center gap-2 text-white font-bold tracking-widest uppercase hover:bg-white/5 transition-all duration-300"
                                        data-cursor="hover"
                                    >
                                        <Download size={20} className="text-primary-500" /> Resume
                                    </Link>
                                </motion.div>
                            </Magnetic>
                        </motion.div>
                    </div>

                    {/* Right Side: Photo */}
                    <motion.div
                        initial={{ opacity: 0, x: 40, rotate: 10 }}
                        animate={{ opacity: 1, x: 0, rotate: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                        className="relative w-full max-w-[min(400px,62vw)] aspect-square order-1 lg:order-2 flex items-center justify-center"
                    >
                        <motion.div
                            animate={{ rotate: [6, 8, 6], scale: [0.95, 0.98, 0.95] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute inset-0 border border-white/5 rounded-[3rem]"
                        />
                        <motion.div
                            animate={{ rotate: [-3, -5, -3], scale: [1, 1.02, 1] }}
                            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute inset-0 border border-primary-500/20 rounded-[3rem]"
                        />

                        <div className="relative w-full h-full glass-card rounded-[3rem] overflow-hidden border border-white/10 group shadow-[0_0_50px_rgba(0,0,0,0.5)] z-10">
                            <div className="absolute inset-0 bg-slate-900 group-hover:bg-slate-800 transition-colors duration-700 flex items-center justify-center">
                                <Terminal size={80} className="text-slate-800 group-hover:text-primary-500/20 transition-colors duration-700 animate-pulse absolute z-10" />
                                <Image
                                    src="/photo.jpg"
                                    alt="Marian Glen Louis"
                                    fill
                                    className="object-cover z-20"
                                    priority
                                />
                                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(8,8,20,0.8)_100%)] z-30 pointer-events-none" />
                            </div>
                            <div className="absolute -inset-[2px] bg-gradient-to-tr from-primary-500/40 via-transparent to-accent-500/40 opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
                        </div>

                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-4 -right-4 px-6 py-2 glass border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-primary-400 z-20"
                        >
                            Agentic AI
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                            className="absolute -bottom-4 -left-4 px-6 py-2 glass border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-white/50 z-20"
                        >
                            MLOps
                        </motion.div>
                    </motion.div>
                </div>

                {/* Stats Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.0 }}
                    className="mt-10 md:mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-x-10 justify-items-center lg:justify-items-start"
                >
                    {[
                        { value: 6, suffix: "", label: "Projects" },
                        { value: 3, suffix: "+", label: "Years Experience" },
                        { value: 100, suffix: "%", label: "RAGAS Faithfulness" },
                        { value: 85, suffix: "%", label: "Latency Reduction" },
                    ].map((stat) => (
                        <div key={stat.label} className="flex flex-col items-center lg:items-start gap-1">
                            <span className="text-2xl md:text-3xl font-black font-oswald text-white">
                                <AnimatedCounter to={stat.value} suffix={stat.suffix} />
                            </span>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">{stat.label}</span>
                        </div>
                    ))}
                </motion.div>

                {/* Tech Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="mt-8 md:mt-12 flex flex-wrap justify-center lg:justify-start gap-x-6 sm:gap-x-10 lg:gap-x-12 gap-y-3 sm:gap-y-6 transition-all duration-500 relative z-30"
                >
                    {["LangGraph", "PyTorch", "Terraform", "Snowflake", "AWS", "Next.js"].map((tech, idx) => (
                        <motion.span
                            key={tech}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5 + idx * 0.1 }}
                            className="text-xs font-bold uppercase tracking-[0.2em] font-oswald text-slate-100/90 hover:text-primary-400 transition-colors duration-300 pointer-events-auto"
                        >
                            {tech}
                        </motion.span>
                    ))}
                </motion.div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent z-20" />
        </section>
    );
}
