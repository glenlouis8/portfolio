"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type Message = { role: "user" | "assistant"; content: string };

const GREETING = "Hi! I'm Glen's AI. Ask me anything about his projects, experience, or skills.";

const SUGGESTIONS = [
    "Tell me about REMEDI",
    "What are Glen's top AI projects?",
    "Send Glen a message",
];

export function ChatWidget() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: "assistant", content: GREETING },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [showHint, setShowHint] = useState(false);
    const endRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Show tooltip hint after 4s
    useEffect(() => {
        const t = setTimeout(() => setShowHint(true), 4000);
        return () => clearTimeout(t);
    }, []);

    useEffect(() => {
        if (open) {
            setShowHint(false);
            // Skip auto-focus on small screens so mobile keyboard doesn't pop and shove the panel
            if (window.matchMedia("(min-width: 640px)").matches) {
                setTimeout(() => inputRef.current?.focus(), 300);
            }
        }
    }, [open]);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, [messages, loading]);

    const send = async (text?: string) => {
        const content = (text ?? input).trim();
        if (!content || loading) return;
        setInput("");
        setShowHint(false);

        const userMsg: Message = { role: "user", content };
        const apiMessages = [
            ...messages.filter((m) => m.content !== GREETING),
            userMsg,
        ].map(({ role, content }) => ({ role, content }));

        setMessages((m) => [...m, userMsg]);
        setLoading(true);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: apiMessages }),
            });

            if (!res.ok || !res.body) {
                const msg = res.status === 429 ? await res.text() : "";
                throw new Error(msg);
            }

            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            setLoading(false);
            setMessages((m) => [...m, { role: "assistant", content: "" }]);

            let fullContent = "";
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                const chunk = decoder.decode(value);
                fullContent += chunk;
                setMessages((m) => {
                    const last = m[m.length - 1];
                    return [...m.slice(0, -1), { ...last, content: last.content + chunk }];
                });
            }

            // Parse contact markers after stream completes
            const nameMatch = fullContent.match(/\[MSG_NAME:([^\]]+)\]/);
            const emailMatch = fullContent.match(/\[MSG_EMAIL:([^\]]+)\]/);
            const textMatch = fullContent.match(/\[MSG_TEXT:([^\]]+)\]/);

            if (nameMatch && emailMatch && textMatch) {
                const cleanContent = fullContent
                    .replace(/\[MSG_NAME:[^\]]+\]/, "")
                    .replace(/\[MSG_EMAIL:[^\]]+\]/, "")
                    .replace(/\[MSG_TEXT:[^\]]+\]/, "")
                    .trim();
                setMessages((m) => [...m.slice(0, -1), { role: "assistant", content: cleanContent }]);

                try {
                    const contactRes = await fetch("/api/contact", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            name: nameMatch[1],
                            email: emailMatch[1],
                            message: textMatch[1],
                        }),
                    });
                    setMessages((m) => [
                        ...m,
                        {
                            role: "assistant",
                            content: contactRes.ok
                                ? "✓ Message sent! Glen will get back to you soon."
                                : "Couldn't send. Reach Glen directly at glen.louis08@gmail.com",
                        },
                    ]);
                } catch {
                    setMessages((m) => [
                        ...m,
                        { role: "assistant", content: "Couldn't send. Reach Glen directly at glen.louis08@gmail.com" },
                    ]);
                }
            }
        } catch (err) {
            setLoading(false);
            setMessages((m) => [
                ...m,
                {
                    role: "assistant",
                    content:
                        err instanceof Error && err.message
                            ? err.message
                            : "Something went wrong. Reach Glen directly at glen.louis08@gmail.com",
                },
            ]);
        }
    };

    const isFirstMessage = messages.length === 1;

    return (
        <>
            {/* Chat panel */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 16, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 16, scale: 0.96 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed bottom-24 right-3 left-3 sm:left-auto sm:right-5 z-[800] w-auto sm:w-[min(380px,calc(100vw-2.5rem))] flex flex-col rounded-3xl overflow-hidden border border-slate-900/10 dark:border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] dark:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl"
                        style={{ maxHeight: "min(540px, calc(100dvh - 7.5rem))" }}
                    >
                        {/* Header */}
                        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-900/5 dark:border-white/5 bg-slate-50 dark:bg-slate-900/50 shrink-0">
                            <div className="w-8 h-8 rounded-xl bg-primary-500/15 border border-primary-500/20 flex items-center justify-center shrink-0">
                                <Sparkles size={14} className="text-primary-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">Ask Glen&apos;s AI</p>
                                <div className="flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    <p className="text-[10px] text-slate-500">Online · Powered by Gemini</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setOpen(false)}
                                aria-label="Close chat"
                                className="p-1.5 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/5 dark:hover:bg-white/5 transition-colors shrink-0"
                            >
                                <X size={15} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
                            {messages.map((msg, i) => (
                                <div key={i} className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}>
                                    <div
                                        className={cn(
                                            "max-w-[85%] px-4 py-3 text-sm leading-relaxed",
                                            msg.role === "user"
                                                ? "bg-primary-500 text-black font-medium rounded-2xl rounded-br-sm"
                                                : "bg-slate-100 dark:bg-slate-900 border border-slate-900/5 dark:border-white/5 text-slate-700 dark:text-slate-300 rounded-2xl rounded-bl-sm"
                                        )}
                                    >
                                        {msg.content}
                                    </div>
                                </div>
                            ))}

                            {/* Typing indicator */}
                            {loading && (
                                <div className="flex justify-start">
                                    <div className="px-4 py-3.5 rounded-2xl rounded-bl-sm bg-slate-100 dark:bg-slate-900 border border-slate-900/5 dark:border-white/5">
                                        <div className="flex gap-1 items-center h-4">
                                            {[0, 150, 300].map((delay) => (
                                                <span
                                                    key={delay}
                                                    className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce"
                                                    style={{ animationDelay: `${delay}ms` }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div ref={endRef} />
                        </div>

                        {/* Suggestions */}
                        <AnimatePresence>
                            {isFirstMessage && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="px-4 pb-3 flex flex-wrap gap-2 shrink-0"
                                >
                                    {SUGGESTIONS.map((q) => (
                                        <button
                                            key={q}
                                            onClick={() => send(q)}
                                            className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border border-slate-900/10 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-primary-500/30 transition-colors glass"
                                        >
                                            {q}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Input */}
                        <div className="flex items-center gap-3 px-4 py-3.5 border-t border-slate-900/5 dark:border-white/5 bg-slate-50 dark:bg-slate-900/30 shrink-0">
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
                                placeholder="Ask about projects, skills..."
                                enterKeyHint="send"
                                className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 outline-none"
                                data-cursor="hover"
                            />
                            <button
                                onClick={() => send()}
                                disabled={!input.trim() || loading}
                                aria-label="Send message"
                                className="p-2.5 rounded-xl bg-primary-500 text-black hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-black transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
                            >
                                <Send size={14} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Tooltip hint */}
            <AnimatePresence>
                {showHint && !open && (
                    <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="hidden sm:block fixed bottom-8 right-20 z-[799] px-4 py-2.5 rounded-2xl glass border border-slate-900/10 dark:border-white/10 text-xs font-bold text-slate-700 dark:text-slate-300 whitespace-nowrap shadow-xl pointer-events-none"
                    >
                        Ask me about Glen&apos;s work ✦
                        <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 rotate-45 border-r border-t border-slate-900/10 dark:border-white/10 bg-white/90 dark:bg-slate-950/90" />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating button */}
            <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 2.5, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setOpen((o) => !o)}
                aria-label="Open AI chat assistant"
                className="fixed bottom-5 right-5 z-[800] w-14 h-14 rounded-full bg-primary-500 text-black flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.4)] hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-black hover:scale-110 transition-all duration-300"
            >
                <AnimatePresence mode="wait">
                    {open ? (
                        <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                            <X size={22} />
                        </motion.div>
                    ) : (
                        <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                            <MessageCircle size={22} />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Pulse ring */}
                {!open && (
                    <span className="absolute inset-0 rounded-full animate-ping bg-primary-500/30 pointer-events-none" />
                )}
            </motion.button>
        </>
    );
}
