"use client";

import { useRef } from "react";
import {
    motion,
    useScroll,
    useSpring,
    useTransform,
    useMotionValue,
    useVelocity,
    useAnimationFrame,
} from "framer-motion";
import { wrap } from "@motionone/utils";

interface VelocityTextProps {
    children: string;
    baseVelocity: number;
}

function ParallaxText({ children, baseVelocity = 100 }: VelocityTextProps) {
    const baseX = useMotionValue(0);
    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, {
        damping: 50,
        stiffness: 400,
    });
    const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
        clamp: false,
    });

    /**
     * This is a magic wrapping for the length of the text - you
     * may need to adjust this depending on text length and gap.
     */
    const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

    const directionFactor = useRef<number>(1);
    useAnimationFrame((t, delta) => {
        let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

        /**
         * This is what changes the direction of the scroll based on
         * scroll speed.
         */
        if (velocityFactor.get() < 0) {
            directionFactor.current = -1;
        } else if (velocityFactor.get() > 0) {
            directionFactor.current = 1;
        }

        moveBy += directionFactor.current * moveBy * velocityFactor.get();

        baseX.set(baseX.get() + moveBy);
    });

    /**
     * The percentage of the x-axis to repeat the text.
     * It's set to -20% and -45% for a smooth repeat.
     */
    return (
        <div className="parallax overflow-hidden tracking-[-0.02em] leading-[0.8] m-0 whitespace-nowrap flex flex-nowrap">
            <motion.div className="scroller font-oswald font-black uppercase text-[12vh] md:text-[20vh] whitespace-nowrap flex flex-nowrap" style={{ x }}>
                <span className="block mr-12 opacity-5 text-white">{children} </span>
                <span className="block mr-12 opacity-5 text-white">{children} </span>
                <span className="block mr-12 opacity-5 text-white">{children} </span>
                <span className="block mr-12 opacity-5 text-white">{children} </span>
            </motion.div>
        </div>
    );
}

export default function TextVelocity() {
    return (
        <section className="relative py-24 overflow-hidden pointer-events-none">
            <ParallaxText baseVelocity={-5}>Agentic Intelligence • Autonomous Systems • AI Engineering • </ParallaxText>
            <ParallaxText baseVelocity={5}>Deployment at Scale • High Performance Computing • MLOps • </ParallaxText>
        </section>
    );
}
