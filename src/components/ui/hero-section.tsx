"use client";

import { motion } from "framer-motion";
import { PortfolioData } from "@/types";
import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { MagneticButton } from "./magnetic-button";

interface HeroProps {
    data: PortfolioData["basics"];
}

export function HeroSection({ data }: HeroProps) {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black text-white pt-20">

            {/* Dynamic Background Grid */}
            <div className="absolute inset-0 z-0 opacity-20"
                style={{
                    backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}
            />

            {/* Vignette/Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] z-0 pointer-events-none" />

            <div className="container px-4 mx-auto relative z-10 text-center flex flex-col items-center">

                {/* Floating Sticker 1 */}
                <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-24 left-[10%] md:left-[20%] z-20 hidden md:block"
                >
                    <div className="bg-[#3b82f6] text-black font-bold font-oswald uppercase tracking-wider px-4 py-2 rounded-full transform -rotate-12 shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">
                        AI Engineer
                    </div>
                </motion.div>

                {/* Floating Sticker 2 */}
                <motion.div
                    animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-32 right-[10%] md:right-[20%] z-20 hidden md:block"
                >
                    <div className="bg-white text-black font-bold font-oswald uppercase tracking-wider px-4 py-2 rounded-full transform rotate-12 shadow-[4px_4px_0px_0px_#3b82f6]">
                        Builder
                    </div>
                </motion.div>

                {/* Main Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative"
                >
                    <h2 className="text-xl md:text-2xl font-mono text-gray-400 mb-6 tracking-widest uppercase">
                        Hello, I'm {data.name}
                    </h2>

                    <h1 className="text-8xl md:text-[12rem] font-oswald font-bold leading-[0.85] tracking-tighter uppercase mb-6 mix-blend-screen relative">
                        <span className="block text-white">Marian Glen</span>
                        <span className="block text-[#3b82f6]">Louis</span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-xl md:text-2xl text-gray-300 font-light mb-12 leading-relaxed">
                        Engineering <span className="text-white border-b-2 border-[#3b82f6] font-medium">Intelligence</span>. An <span className="text-white font-medium">AI Engineer</span> building autonomous agents & scalable MLOps infrastructure.
                    </p>

                    <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                        <MagneticButton>
                            <Link href="#projects" className="bg-[#3b82f6] text-black font-oswald font-bold text-lg uppercase px-10 py-4 rounded-full tracking-wider hover:bg-white transition-colors duration-300 shadow-[0_0_20px_rgba(255,230,0,0.4)]">
                                View Work
                            </Link>
                        </MagneticButton>

                        <MagneticButton>
                            <Link href="#contact" className="text-white border border-white/20 font-oswald font-bold text-lg uppercase px-10 py-4 rounded-full tracking-wider hover:bg-white hover:text-black transition-all duration-300">
                                Contact Me
                            </Link>
                        </MagneticButton>
                    </div>
                </motion.div>

            </div>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer z-20"
            >
                <ArrowDown className="text-white/50 w-8 h-8" />
            </motion.div>
        </section>
    );
}
