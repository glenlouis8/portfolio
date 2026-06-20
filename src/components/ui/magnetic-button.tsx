"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, ReactNode } from "react";
import { useIsTouch } from "@/lib/use-reduced-motion";

interface MagneticButtonProps {
    children: ReactNode;
    className?: string;
    onClick?: () => void;
}

export function MagneticButton({ children, className, onClick }: MagneticButtonProps) {
    const ref = useRef<HTMLButtonElement>(null);
    const isTouch = useIsTouch();

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Spring config for the magnetic pull
    const mouseX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

    function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
        const { clientX, clientY } = e;
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();

        const center = { x: left + width / 2, y: top + height / 2 };

        // Calculate distance from center
        const distance = { x: clientX - center.x, y: clientY - center.y };

        // Set magnetic pull (adjust divisor to control strength)
        x.set(distance.x * 0.35);
        y.set(distance.y * 0.35);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    if (isTouch) {
        return (
            <button className={className} onClick={onClick}>
                {children}
            </button>
        );
    }

    return (
        <motion.button
            ref={ref}
            className={className}
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: mouseX, y: mouseY }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
        >
            {children}
        </motion.button>
    );
}
