"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LINES = [
    "> INITIALIZING PORTFOLIO_v2.0...",
    "> LOADING AI INFERENCE SYSTEMS...",
    "> CONNECTING TO CLOUD INFRASTRUCTURE...",
    "> ALL SYSTEMS NOMINAL.",
];

interface PreloaderProps {
    onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
    const [lines, setLines] = useState<number[]>([]);
    const [progress, setProgress] = useState(0);
    const [showName, setShowName] = useState(false);
    const [exiting, setExiting] = useState(false);

    useEffect(() => {
        // Show boot lines sequentially
        BOOT_LINES.forEach((_, i) => {
            setTimeout(() => setLines((p) => [...p, i]), i * 380);
        });

        // Fill progress bar over ~1.9s
        let p = 0;
        const interval = setInterval(() => {
            p = Math.min(p + 1.5, 100);
            setProgress(p);
            if (p >= 100) clearInterval(interval);
        }, 28);

        // Reveal name at 1.5s
        setTimeout(() => setShowName(true), 1500);

        // Begin exit at 2.4s
        setTimeout(() => {
            setExiting(true);
            setTimeout(onComplete, 750);
        }, 2400);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <motion.div
            initial={{ clipPath: "inset(0% 0 0% 0)" }}
            animate={exiting ? { clipPath: "inset(0% 0 100% 0)" } : {}}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[10000] bg-white dark:bg-slate-950 flex items-center justify-center overflow-hidden"
        >
            <div className="scanline absolute inset-0 pointer-events-none" />
            <div className="absolute inset-0 bg-grid-white opacity-10 pointer-events-none" />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-500/5 blur-[80px] rounded-full pointer-events-none" />

            <div className="w-full max-w-md px-8 relative z-10">
                {/* Terminal boot lines */}
                <div className="space-y-2 mb-8 h-24">
                    {BOOT_LINES.map((line, i) =>
                        lines.includes(i) ? (
                            <motion.p
                                key={i}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.25 }}
                                className="text-[11px] font-mono text-primary-500/60 tracking-widest"
                            >
                                {line}
                            </motion.p>
                        ) : null
                    )}
                </div>

                {/* Progress bar */}
                <div className="relative mb-10">
                    <div className="h-px w-full bg-slate-900/5 dark:bg-white/5 overflow-hidden">
                        <motion.div
                            className="h-full bg-primary-500 origin-left"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    {/* Glow under progress bar */}
                    <div className="absolute -top-[1px] left-0 h-[3px] bg-primary-500/30 blur-sm" style={{ width: `${progress}%` }} />
                </div>

                {/* Name reveal */}
                <AnimatePresence>
                    {showName && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <h1 className="text-5xl md:text-7xl font-black font-oswald uppercase tracking-tighter text-slate-900 dark:text-white leading-[0.85]">
                                MARIAN{" "}
                                <span className="text-primary-500">GLEN</span>
                                <br />
                                LOUIS
                            </h1>
                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 mt-4">
                                Software Engineer &amp; AI Systems
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
