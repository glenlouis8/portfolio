"use client";

import { useEffect, useRef } from "react";

// One fixed backdrop behind every page: drifting light, a fading grid, grain,
// and a soft spotlight that follows the cursor. Pure CSS animation (transform /
// opacity only) so it stays on the compositor; the spotlight writes two CSS vars.
export function AmbientBackdrop() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el || !window.matchMedia("(hover: hover)").matches) return;
        let frame = 0;
        const onMove = (e: PointerEvent) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                el.style.setProperty("--mx", `${e.clientX}px`);
                el.style.setProperty("--my", `${e.clientY}px`);
            });
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("pointermove", onMove);
        };
    }, []);

    return (
        <div ref={ref} aria-hidden className="ambient pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="ambient-orb ambient-orb-a" />
            <div className="ambient-orb ambient-orb-b" />
            <div className="ambient-orb ambient-orb-c" />
            <div className="ambient-grid absolute inset-0" />
            <div className="ambient-spot absolute inset-0" />
            <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />
        </div>
    );
}
