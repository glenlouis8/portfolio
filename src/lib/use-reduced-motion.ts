"use client";

import { useEffect, useState } from "react";

/**
 * Returns true when the user has requested reduced motion
 * (`prefers-reduced-motion: reduce`). SSR-safe: starts false, resolves in effect.
 * Use this to skip infinite / heavy entrance animations.
 */
export function useReducedMotion(): boolean {
    const [reduced, setReduced] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setReduced(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    return reduced;
}

/**
 * Returns true on touch / coarse-pointer devices (phones, most tablets) where
 * mouse-tracking spring effects only add jank. SSR-safe: starts false.
 */
export function useIsTouch(): boolean {
    const [touch, setTouch] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(hover: none), (pointer: coarse)");
        const update = () => setTouch(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    return touch;
}
