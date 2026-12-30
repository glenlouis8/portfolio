"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { OSSContribution } from "@/types";
import { SectionHeader } from "./section-header";
import { cn } from "@/lib/utils";

interface OSSProps {
    data: OSSContribution[];
}

const STATUS_STYLE: Record<string, string> = {
    merged: "border-emerald-400/40 text-emerald-300",
    open: "border-amber-400/40 text-amber-300",
};

// Compact list: one scannable row per contribution, PR one click away.
export function OSSSection({ data }: OSSProps) {
    if (!data?.length) return null;
    const merged = data.filter((d) => d.status.toLowerCase() === "merged").length;

    return (
        <section id="oss" className="py-10 sm:py-16 scroll-mt-16 sm:scroll-mt-12 relative">
            <div className="container px-6 mx-auto">
                <SectionHeader
                    index="04 / Open source"
                    title={<>Open source <em className="text-primary-400">contributions</em></>}
                    aside={`${data.length} pull requests${merged ? `, ${merged} merged` : ""}.`}
                />

                <ul className="max-w-5xl">
                    {data.map((item, i) => (
                        <motion.li
                            key={`${item.repo}-${item.pr ?? i}`}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.5, delay: i * 0.05 }}
                        >
                            <a
                                href={item.prUrl ?? item.issueUrl ?? item.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group grid md:grid-cols-[220px_1fr_auto] gap-2 md:gap-8 items-baseline border-t border-foreground/15 py-6 hover:bg-foreground/[0.03] transition-colors px-2 -mx-2 rounded-lg"
                            >
                                <span className="text-sm text-foreground/50">{item.repo}</span>
                                <span>
                                    <span className="block text-lg text-foreground group-hover:text-primary-300 transition-colors">{item.title}</span>
                                    <span className="mt-1 block text-sm text-foreground/55 line-clamp-2">{item.description}</span>
                                </span>
                                <span className="flex items-center gap-3 text-xs text-foreground/50 whitespace-nowrap">
                                    <span className={cn("rounded-full border px-2.5 py-0.5 capitalize", STATUS_STYLE[item.status.toLowerCase()] ?? "border-foreground/20")}>
                                        {item.status}
                                    </span>
                                    {item.date}
                                    <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </span>
                            </a>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
