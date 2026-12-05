"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

// Paragraph whose words brighten one by one as it scrolls through the viewport.
export function ScrollLitText({ text, className }: { text: string; className?: string }) {
    const ref = useRef<HTMLParagraphElement>(null);
    const reduced = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
    const words = text.split(" ");

    if (reduced) return <p className={className}>{text}</p>;

    return (
        <p ref={ref} className={className}>
            {words.map((w, i) => (
                <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                    {w}
                </Word>
            ))}
        </p>
    );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
    const opacity = useTransform(progress, range, [0.18, 1]);
    return <motion.span style={{ opacity }}>{children} </motion.span>;
}
