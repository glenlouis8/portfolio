"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

type CursorState = "default" | "hover" | "project";

export function CustomCursor() {
    const [state, setState] = useState<CursorState>("default");
    const [visible, setVisible] = useState(false);
    const [enabled, setEnabled] = useState(false);

    const mx = useMotionValue(-200);
    const my = useMotionValue(-200);

    // Fast ring cursor
    const rx = useSpring(mx, { stiffness: 400, damping: 40 });
    const ry = useSpring(my, { stiffness: 400, damping: 40 });

    // Slower trailing dot
    const tx = useSpring(mx, { stiffness: 120, damping: 18 });
    const ty = useSpring(my, { stiffness: 120, damping: 18 });

    useEffect(() => {
        // Only enable on pointer devices
        if (window.matchMedia("(hover: none)").matches) return;
        setEnabled(true);
        document.documentElement.setAttribute("data-cursor-active", "true");

        const onMove = (e: MouseEvent) => {
            mx.set(e.clientX);
            my.set(e.clientY);
            if (!visible) setVisible(true);
        };

        const onOver = (e: MouseEvent) => {
            const t = e.target as HTMLElement;
            if (t.closest("[data-cursor='project']")) {
                setState("project");
            } else if (t.closest("a, button, [data-cursor='hover'], label, input, textarea")) {
                setState("hover");
            } else {
                setState("default");
            }
        };

        const onLeave = () => setVisible(false);
        const onEnter = () => setVisible(true);

        document.addEventListener("mousemove", onMove);
        document.addEventListener("mouseover", onOver);
        document.addEventListener("mouseleave", onLeave);
        document.addEventListener("mouseenter", onEnter);

        return () => {
            document.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseover", onOver);
            document.removeEventListener("mouseleave", onLeave);
            document.removeEventListener("mouseenter", onEnter);
            document.documentElement.removeAttribute("data-cursor-active");
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (!enabled) return null;

    const ringSize = state === "project" ? 80 : state === "hover" ? 44 : 32;

    return (
        <>
            {/* Ring cursor - mix-blend-difference makes it always visible */}
            <motion.div
                className="fixed pointer-events-none z-[9999] rounded-full border border-white mix-blend-difference flex items-center justify-center"
                style={{
                    x: rx,
                    y: ry,
                    translateX: "-50%",
                    translateY: "-50%",
                    top: 0,
                    left: 0,
                }}
                animate={{
                    width: ringSize,
                    height: ringSize,
                    opacity: visible ? 1 : 0,
                }}
                transition={{
                    width: { type: "spring", stiffness: 300, damping: 28 },
                    height: { type: "spring", stiffness: 300, damping: 28 },
                    opacity: { duration: 0.2 },
                }}
            >
                <AnimatePresence>
                    {state === "project" && (
                        <motion.span
                            key="view"
                            initial={{ opacity: 0, scale: 0.4 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.4 }}
                            transition={{ duration: 0.2 }}
                            className="text-[9px] font-black uppercase tracking-[0.25em] text-white select-none"
                        >
                            VIEW
                        </motion.span>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Trailing dot */}
            <motion.div
                className="fixed pointer-events-none z-[9998] w-1.5 h-1.5 rounded-full bg-primary-500"
                style={{
                    x: tx,
                    y: ty,
                    translateX: "-50%",
                    translateY: "-50%",
                    top: 0,
                    left: 0,
                }}
                animate={{ opacity: visible ? 1 : 0 }}
                transition={{ opacity: { duration: 0.15 } }}
            />
        </>
    );
}
