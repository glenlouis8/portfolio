"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;
const VIEW = { once: true, margin: "-80px" } as const;

// Shared section opener: index label, hairline that draws in, serif title that
// rises out of a clipping mask.
export function SectionHeader({ index, title, aside }: { index: string; title: ReactNode; aside?: ReactNode }) {
    return (
        <header className="mb-8 md:mb-10">
            <div className="flex items-center gap-4 text-sm text-foreground/50 mb-6">
                <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={VIEW} transition={{ duration: 0.35 }}>
                    {index}
                </motion.span>
                <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={VIEW}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="h-px flex-1 bg-foreground/15 origin-left"
                />
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <h2 className="font-serif text-[clamp(2.5rem,12vw,3rem)] md:text-6xl lg:text-7xl leading-[0.95] text-foreground overflow-hidden pb-2">
                    <motion.span
                        className="block"
                        initial={{ y: "110%" }}
                        whileInView={{ y: "0%" }}
                        viewport={VIEW}
                        transition={{ duration: 0.35, ease: EASE, delay: 0.1 }}
                    >
                        {title}
                    </motion.span>
                </h2>
                {aside && (
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEW}
                        transition={{ duration: 0.35, delay: 0.1 }}
                        className="text-foreground/60 max-w-sm"
                    >
                        {aside}
                    </motion.div>
                )}
            </div>
        </header>
    );
}
