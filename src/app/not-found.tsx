"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
    return (
        <main className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white opacity-20 pointer-events-none" />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-500/5 blur-[90px] rounded-full pointer-events-none" style={{ transform: "translate(-50%, 0) translateZ(0)" }} />

            <div className="container mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <Terminal size={48} className="mx-auto text-primary-500/30 mb-10" />

                    <h1 className="text-7xl sm:text-9xl md:text-[16rem] font-black font-oswald text-slate-900/5 dark:text-white/5 leading-none tracking-tighter select-none">
                        404
                    </h1>

                    <div className="-mt-6 sm:-mt-16 md:-mt-24 mb-10">
                        <h2 className="text-3xl md:text-5xl font-black font-oswald uppercase tracking-tighter text-slate-900 dark:text-white mb-4">
                            Page <span className="text-primary-500 italic">Not Found</span>
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 text-lg max-w-md mx-auto">
                            This route doesn&apos;t exist. Head back to explore the portfolio.
                        </p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        <Link
                            href="/"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-primary-500 text-black font-black uppercase tracking-widest rounded-2xl hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-black transition-all duration-300 transform hover:scale-105 shadow-[0_0_30px_rgba(139,92,246,0.4)]"
                        >
                            <ArrowLeft size={18} />
                            Back to Home
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </main>
    );
}
