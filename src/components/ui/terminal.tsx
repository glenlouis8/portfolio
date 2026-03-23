"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import portfolioData from "@/data/portfolio.json";
import { PortfolioData } from "@/types";

const data = portfolioData as PortfolioData;

type LineType = "input" | "output" | "error" | "success" | "info" | "blank";
type OutputLine = { type: LineType; content: string };

function processCommand(raw: string): { lines: OutputLine[]; shouldClose?: boolean } {
    const trimmed = raw.trim();
    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);

    switch (cmd) {
        case "help":
            return {
                lines: [
                    { type: "info", content: "┌── AVAILABLE COMMANDS ──────────────────────" },
                    { type: "output", content: "  ls / ls projects   List all projects" },
                    { type: "output", content: "  cat <id>           Project details (e.g. cat p1)" },
                    { type: "output", content: "  whoami             About Glen" },
                    { type: "output", content: "  skills             Technical skill stack" },
                    { type: "output", content: "  experience         Work history" },
                    { type: "output", content: "  contact            Contact info" },
                    { type: "output", content: "  clear              Clear output" },
                    { type: "output", content: "  exit               Close terminal" },
                    { type: "info", content: "└────────────────────────────────────────────" },
                ],
            };

        case "ls":
            return {
                lines: [
                    { type: "info", content: "PROJECTS:" },
                    ...data.projects.map((p) => ({
                        type: "output" as LineType,
                        content: `  ${p.id.padEnd(5)}  ${p.isMain ? "★  " : "   "}${p.name}`,
                    })),
                    { type: "blank", content: "" },
                    { type: "info", content: `${data.projects.length} projects found  ·  ★ = featured` },
                ],
            };

        case "cat": {
            const id = args[0];
            if (!id) return { lines: [{ type: "error", content: "Usage: cat <project-id>  (run 'ls' to see IDs)" }] };
            const project = data.projects.find(
                (p) =>
                    p.id === id ||
                    p.name.toLowerCase().replace(/[^a-z0-9]/g, "").includes(id.replace(/[^a-z0-9]/g, ""))
            );
            if (!project)
                return { lines: [{ type: "error", content: `Not found: "${id}"  —  run 'ls' to list projects` }] };
            return {
                lines: [
                    { type: "success", content: `━━ ${project.name} ━━` },
                    { type: "info", content: `Category:  ${project.category}` },
                    { type: "blank", content: "" },
                    { type: "output", content: project.description },
                    { type: "blank", content: "" },
                    { type: "info", content: "Stack: " + project.skills.slice(0, 6).join("  ·  ") + (project.skills.length > 6 ? "  ·  ..." : "") },
                    ...(project.keyOutcome
                        ? [{ type: "success" as LineType, content: `\nImpact: "${project.keyOutcome}"` }]
                        : []),
                    { type: "blank", content: "" },
                    ...(project.githubLink
                        ? [{ type: "output" as LineType, content: `GitHub  →  ${project.githubLink}` }]
                        : []),
                    ...(project.demoLink
                        ? [{ type: "output" as LineType, content: `Demo    →  ${project.demoLink}` }]
                        : []),
                ],
            };
        }

        case "whoami":
            return {
                lines: [
                    { type: "success", content: data.basics.name },
                    { type: "info", content: "AI Engineer & MLOps Architect" },
                    { type: "output", content: `Location:  ${data.basics.location}` },
                    { type: "blank", content: "" },
                    { type: "output", content: data.basics.summary },
                ],
            };

        case "skills":
            return {
                lines: [
                    { type: "info", content: "TECHNICAL SKILLS:" },
                    ...data.skills.categories.flatMap((cat) => [
                        { type: "blank" as LineType, content: "" },
                        { type: "success" as LineType, content: `  ${cat.name}` },
                        { type: "output" as LineType, content: "  " + cat.items.join("  ·  ") },
                    ]),
                ],
            };

        case "experience":
            return {
                lines: data.experience.flatMap((exp) => [
                    { type: "blank" as LineType, content: "" },
                    { type: "success" as LineType, content: `${exp.company}  —  ${exp.position}` },
                    { type: "info" as LineType, content: `${exp.startDate} → ${exp.endDate}  ·  ${exp.location}` },
                    ...exp.highlights.map((h) => ({ type: "output" as LineType, content: `  · ${h.slice(0, 120)}${h.length > 120 ? "..." : ""}` })),
                ]),
            };

        case "contact":
            return {
                lines: [
                    { type: "info", content: "CONTACT:" },
                    { type: "output", content: `  Email     ${data.basics.email}` },
                    { type: "output", content: `  LinkedIn  https://${data.basics.linkedin}` },
                    { type: "output", content: `  GitHub    https://${data.basics.github}` },
                ],
            };

        case "exit":
        case "q":
            return { lines: [{ type: "info", content: "Closing terminal..." }], shouldClose: true };

        case "":
            return { lines: [] };

        default:
            return {
                lines: [
                    { type: "error", content: `command not found: ${cmd}` },
                    { type: "info", content: "Type 'help' to see available commands." },
                ],
            };
    }
}

const COLOR: Record<LineType, string> = {
    input: "text-white",
    output: "text-slate-400",
    error: "text-red-400",
    success: "text-primary-400",
    info: "text-slate-500",
    blank: "",
};

const WELCOME: OutputLine[] = [
    { type: "success", content: "GLEN-OS v2.0.0  —  Portfolio Terminal" },
    { type: "info", content: "Type 'help' for commands.  Press ESC or click backdrop to close." },
    { type: "blank", content: "" },
];

export function Terminal() {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [output, setOutput] = useState<OutputLine[]>(WELCOME);
    const [cmdHistory, setCmdHistory] = useState<string[]>([]);
    const [histIdx, setHistIdx] = useState(-1);
    const inputRef = useRef<HTMLInputElement>(null);
    const outputRef = useRef<HTMLDivElement>(null);

    const close = useCallback(() => setOpen(false), []);

    // Keyboard shortcut: `/`
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            const tag = (e.target as HTMLElement).tagName;
            const editable = (e.target as HTMLElement).isContentEditable;
            if (tag === "INPUT" || tag === "TEXTAREA" || editable) return;
            if (e.key === "/" && !open) { e.preventDefault(); setOpen(true); }
            if (e.key === "Escape" && open) close();
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [open, close]);

    // Focus input when opened
    useEffect(() => {
        if (open) setTimeout(() => inputRef.current?.focus(), 120);
    }, [open]);

    // Auto-scroll output
    useEffect(() => {
        if (outputRef.current) {
            outputRef.current.scrollTop = outputRef.current.scrollHeight;
        }
    }, [output]);

    const submit = () => {
        const val = input;
        setInput("");

        if (val.trim().toLowerCase() === "clear") {
            setOutput(WELCOME);
            return;
        }

        const inputLine: OutputLine = { type: "input", content: `gl> ${val}` };
        const { lines, shouldClose } = processCommand(val);

        setOutput((o) => [...o, inputLine, ...lines]);
        if (val.trim()) {
            setCmdHistory((h) => [val, ...h]);
            setHistIdx(-1);
        }

        if (shouldClose) setTimeout(close, 400);
    };

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") { submit(); return; }
        if (e.key === "Escape") { close(); return; }
        if (e.key === "ArrowUp") {
            e.preventDefault();
            const next = histIdx + 1;
            if (next < cmdHistory.length) { setHistIdx(next); setInput(cmdHistory[next]); }
        }
        if (e.key === "ArrowDown") {
            e.preventDefault();
            const prev = histIdx - 1;
            if (prev < 0) { setHistIdx(-1); setInput(""); }
            else { setHistIdx(prev); setInput(cmdHistory[prev]); }
        }
    };

    return (
        <AnimatePresence>
            {open && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={close}
                        className="fixed inset-0 z-[900] bg-black/70 backdrop-blur-sm"
                    />

                    {/* Terminal window */}
                    <motion.div
                        initial={{ opacity: 0, y: 32, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 32, scale: 0.96 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[901] w-[min(680px,calc(100vw-2rem))]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="bg-slate-950/95 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)]">
                            {/* macOS-style titlebar */}
                            <div className="flex items-center gap-3 px-5 py-3.5 border-b border-white/5 bg-slate-900/60">
                                <div className="flex gap-2">
                                    <button
                                        onClick={close}
                                        className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors"
                                        aria-label="Close terminal"
                                    />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/30" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/30" />
                                </div>
                                <span className="text-[11px] font-mono text-slate-500 tracking-widest mx-auto">
                                    GLEN-OS v2.0.0
                                </span>
                                <span className="text-[10px] font-mono text-slate-700 tracking-wider">ESC to close</span>
                            </div>

                            {/* Output */}
                            <div
                                ref={outputRef}
                                className="h-72 overflow-y-auto p-5 font-mono text-[12px] leading-[1.7] space-y-0.5"
                            >
                                {output.map((line, i) => (
                                    <p key={i} className={COLOR[line.type]}>
                                        {line.content || "\u00A0"}
                                    </p>
                                ))}
                            </div>

                            {/* Input row */}
                            <div className="flex items-center gap-3 px-5 py-4 border-t border-white/5 bg-slate-900/40">
                                <span className="text-primary-400 font-mono text-xs font-bold shrink-0">gl&gt;</span>
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={onKeyDown}
                                    placeholder="type a command..."
                                    className="flex-1 bg-transparent text-white font-mono text-xs outline-none placeholder-slate-700 caret-primary-500"
                                    autoComplete="off"
                                    spellCheck={false}
                                    data-cursor="hover"
                                />
                                <button
                                    onClick={submit}
                                    className="text-[10px] font-black uppercase tracking-widest text-slate-600 hover:text-primary-400 transition-colors shrink-0"
                                >
                                    RUN
                                </button>
                            </div>
                        </div>
                        <p className="text-center text-[10px] font-mono text-slate-700 mt-3 tracking-widest">
                            Press / anywhere to reopen
                        </p>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
