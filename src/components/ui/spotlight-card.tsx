"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Glass panel whose border and surface pick up a soft light under the cursor.
export function SpotlightCard({ className, delay, children }: { className?: string; delay: number; children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--cx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--cy", `${e.clientY - r.top}px`);
            }}
            className={cn("spotlight-card group relative rounded-2xl p-6 md:p-8", className)}
        >
            {children}
        </motion.div>
    );
}
