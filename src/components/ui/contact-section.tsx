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
        <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden border-t border-white/5">
            <div className="absolute inset-0 bg-grid-white opacity-20 pointer-events-none" />

            <div className="container px-6 mx-auto relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl md:text-7xl font-black font-oswald text-white uppercase tracking-tighter mb-16 px-4">
                        LET&apos;S <span className="text-primary-500 italic">TALK</span>
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Email */}
                        <a href={`mailto:${data.email}`} className="group p-8 rounded-3xl glass-card flex flex-col items-center justify-center gap-6 hover:bg-slate-900/80 transition-all duration-500">
                            <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-white/10 text-white flex items-center justify-center group-hover:bg-primary-500 group-hover:text-black group-hover:border-primary-500 transition-all duration-500 transform group-hover:-rotate-12">
                                <Mail size={24} />
                            </div>
                            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-300 group-hover:text-white transition-colors">Email</span>
                        </a>
                        {/* LinkedIn */}
                        <a href={`https://${data.linkedin}`} target="_blank" rel="noopener noreferrer" className="group p-8 rounded-3xl glass-card flex flex-col items-center justify-center gap-6 hover:bg-slate-900/80 transition-all duration-500">
                            <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-white/10 text-white flex items-center justify-center group-hover:bg-[#0077b5] group-hover:text-white group-hover:border-[#0077b5] transition-all duration-500 transform group-hover:-rotate-12">
                                <Linkedin size={24} />
                            </div>
                            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-300 group-hover:text-white transition-colors">LinkedIn</span>
                        </a>
                        {/* GitHub */}
                        <a href={`https://${data.github}`} target="_blank" rel="noopener noreferrer" className="group p-8 rounded-3xl glass-card flex flex-col items-center justify-center gap-6 hover:bg-slate-900/80 transition-all duration-500">
                            <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-white/10 text-white flex items-center justify-center group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-500 transform group-hover:-rotate-12">
                                <Github size={24} />
                            </div>
                            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-300 group-hover:text-white transition-colors">GitHub</span>
                        </a>
                        {/* Resume */}
                        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="group p-8 rounded-3xl glass-card flex flex-col items-center justify-center gap-6 hover:bg-slate-900/80 transition-all duration-500">
                            <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-white/10 text-white flex items-center justify-center group-hover:bg-accent-500 group-hover:text-black group-hover:border-accent-500 transition-all duration-500 transform group-hover:-rotate-12">
                                <ArrowUpRight size={24} />
                            </div>
                            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-300 group-hover:text-white transition-colors">Resume</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
