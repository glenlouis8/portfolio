"use client";

import { PortfolioData } from "@/types";
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { MagneticButton } from "./magnetic-button";

interface ContactProps {
    data: PortfolioData["basics"];
}

export function ContactSection({ data }: ContactProps) {
    return (
        <section id="contact" className="py-24 bg-black text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0 opacity-20"
                style={{
                    backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}
            />

            <div className="container px-4 mx-auto relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl md:text-6xl font-oswald font-bold mb-12 uppercase tracking-tighter">
                        Let's <span className="text-[#3b82f6]">Connect</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Email */}
                        <a href={`mailto:${data.email}`} className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-[#3b82f6] hover:border-[#3b82f6] transition-all duration-300 flex flex-col items-center justify-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Mail size={24} />
                            </div>
                            <span className="text-lg font-bold font-oswald uppercase tracking-wider group-hover:text-black">Email</span>
                        </a>

                        {/* LinkedIn */}
                        <a href={`https://${data.linkedin}`} target="_blank" rel="noopener noreferrer" className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-[#3b82f6] hover:border-[#3b82f6] transition-all duration-300 flex flex-col items-center justify-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Linkedin size={24} />
                            </div>
                            <span className="text-lg font-bold font-oswald uppercase tracking-wider group-hover:text-black">LinkedIn</span>
                        </a>

                        {/* GitHub */}
                        <a href={`https://${data.github}`} target="_blank" rel="noopener noreferrer" className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-[#3b82f6] hover:border-[#3b82f6] transition-all duration-300 flex flex-col items-center justify-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Github size={24} />
                            </div>
                            <span className="text-lg font-bold font-oswald uppercase tracking-wider group-hover:text-black">GitHub</span>
                        </a>

                        {/* Resume */}
                        <a href="/Resume.pdf" download="Resume_Glen.pdf" target="_blank" rel="noopener noreferrer" className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-[#3b82f6] hover:border-[#3b82f6] transition-all duration-300 flex flex-col items-center justify-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>
                            </div>
                            <span className="text-lg font-bold font-oswald uppercase tracking-wider group-hover:text-black">Resume</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
