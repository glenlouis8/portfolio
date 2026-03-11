"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState<string | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 20, stiffness: 250, mass: 0.5 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    const moveCursor = useCallback((e: MouseEvent) => {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
        if (!isVisible) setIsVisible(true);
    }, [cursorX, cursorY, isVisible]);

    useEffect(() => {
        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const interactive = target.closest("a, button, [role='button'], .interactive");
            if (interactive) {
                setIsHovering(interactive.tagName.toLowerCase());
            } else {
                setIsHovering(null);
            }
        };

        window.addEventListener("mousemove", moveCursor);
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            window.removeEventListener("mouseover", handleMouseOver);
        };
    }, [moveCursor]);

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden hidden md:block">
            <AnimatePresence>
                {isVisible && (
                    <>
                        {/* Main Ring */}
                        <motion.div
                            style={{
                                left: cursorXSpring,
                                top: cursorYSpring,
                                transform: "translate(-50%, -50%)",
                            }}
                            animate={{
                                width: isHovering ? 80 : 24,
                                height: isHovering ? 80 : 24,
                                borderWidth: isHovering ? 1 : 2,
                                borderColor: isHovering ? "rgba(59, 130, 246, 0.4)" : "rgba(255, 255, 255, 0.4)",
                                background: isHovering ? "rgba(59, 130, 246, 0.05)" : "transparent",
                            }}
                            className="fixed rounded-full border flex items-center justify-center backdrop-blur-[2px]"
                        >
                            {isHovering === "a" && (
                                <motion.span
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-[8px] font-black uppercase tracking-widest text-primary-400"
                                >
                                    OPEN
                                </motion.span>
                            )}
                        </motion.div>

                        {/* Center Dot */}
                        <motion.div
                            style={{
                                left: cursorXSpring,
                                top: cursorYSpring,
                                transform: "translate(-50%, -50%)",
                            }}
                            animate={{
                                width: isHovering ? 4 : 4,
                                height: isHovering ? 4 : 4,
                                background: "rgba(59, 130, 246, 1)",
                            }}
                            className="fixed rounded-full z-10"
                        />
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
