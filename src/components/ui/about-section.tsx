"use client";

import { motion } from "framer-motion";
import { PortfolioData } from "@/types";
import { ScrollLitText } from "./scroll-lit-text";
import { SpotlightCard } from "./spotlight-card";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface AboutProps {
    data: PortfolioData["basics"];
}

export function AboutSection({ data }: AboutProps) {
    const about = data.about;
    if (!about) return null;

    return (
        <section id="about" className="py-24 md:py-32 relative">

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-6xl mx-auto">
                    {/* Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="mb-12"
                    >
                        <div className="flex items-center gap-4 text-xs tracking-[0.2em] text-foreground/50">
                            <span>01 / About</span>
                            <span className="h-px flex-1 bg-foreground/15" />
                        </div>
                    </motion.div>

                    {/* Through-line paragraph */}
                    <ScrollLitText
                        text={about.body}
                        className="font-serif text-3xl md:text-5xl text-foreground leading-[1.15] mb-14 max-w-4xl"
                    />

                    {/* Proof cards: claim, hard number, link to the evidence */}
                    {about.proof && (
                        <div className="grid md:grid-cols-3 gap-4 mb-12">
                            {about.proof.map((p, i) => (
                                <SpotlightCard key={p.claim} delay={i * 0.1} className="flex flex-col">
                                    <p className="text-sm text-foreground/50">{String(i + 1).padStart(2, "0")}</p>
                                    <h3 className="mt-2 font-serif text-3xl text-foreground">{p.claim}</h3>
                                    <p className="mt-6 font-serif text-5xl leading-none text-primary-300">{p.value}</p>
                                    <p className="mt-2 text-sm text-foreground/60">{p.label}</p>
                                    <p className="mt-6 text-sm text-foreground/70 leading-relaxed flex-1">{p.detail}</p>
                                    <Link href={p.href} className="mt-6 inline-flex items-center gap-1.5 text-sm text-foreground border-b border-foreground/30 hover:border-foreground pb-0.5 self-start">
                                        {p.linkText} <ArrowUpRight size={14} />
                                    </Link>
                                </SpotlightCard>
                            ))}
                        </div>
                    )}

                    {/* Status line */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="border-t border-foreground/15 pt-6"
                    >
                        <p className="text-base md:text-lg text-foreground/70 leading-relaxed">
                            {about.status}
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
