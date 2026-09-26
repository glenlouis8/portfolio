"use client";

import { PortfolioData } from "@/types";
import { Mail, Github, Linkedin, ArrowUpRight, Send, CheckCircle } from "lucide-react";
import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ContactProps {
    data: PortfolioData["basics"];
}

export function ContactSection({ data }: ContactProps) {
    const [formState, setFormState] = useState({ name: "", email: "", message: "" });
    const [submitted, setSubmitted] = useState(false);
    const [sending, setSending] = useState(false);
    const [sendError, setSendError] = useState("");
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const e: Record<string, string> = {};
        if (!formState.name.trim()) e.name = "Name is required";
        if (!formState.email.trim()) e.email = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) e.email = "Invalid email address";
        if (!formState.message.trim()) e.message = "Message is required";
        return e;
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }
        setErrors({});
        setSendError("");
        setSending(true);

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formState),
            });
            if (!res.ok) throw new Error();
            setSubmitted(true);
            setFormState({ name: "", email: "", message: "" });
        } catch {
            setSendError("Something went wrong. Try emailing directly.");
        } finally {
            setSending(false);
        }
    };

    return (
        <section id="contact" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden border-t border-slate-900/5 dark:border-white/5">
            <div className="absolute inset-0 bg-grid-white opacity-20 pointer-events-none" />

            <div className="container px-6 mx-auto relative z-10">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-7xl font-black font-oswald text-slate-900 dark:text-white uppercase tracking-tighter mb-4 px-4">
                            LET&apos;S <span className="text-primary-500 italic">TALK</span>
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 text-lg">Looking to hire or have a project in mind? Send me a message.</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12 items-start">
                        {/* Contact Form */}
                        <div className="lg:col-span-3">
                            <AnimatePresence mode="wait">
                                {submitted ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="h-full flex flex-col items-center justify-center gap-6 p-12 rounded-3xl glass-card border border-primary-500/20 text-center"
                                    >
                                        <CheckCircle size={56} className="text-primary-500" />
                                        <div>
                                            <h3 className="text-2xl font-black font-oswald uppercase tracking-tight text-slate-900 dark:text-white mb-2">Message Sent!</h3>
                                            <p className="text-slate-600 dark:text-slate-400">Got it. Glen has been notified and will get back to you soon.</p>
                                        </div>
                                        <button
                                            onClick={() => setSubmitted(false)}
                                            className="px-6 py-3 text-xs font-black uppercase tracking-widest text-primary-400 border border-primary-500/20 rounded-full hover:bg-primary-500/10 transition-colors"
                                        >
                                            Send Another
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        onSubmit={handleSubmit}
                                        className="flex flex-col gap-5"
                                        noValidate
                                    >
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div className="flex flex-col gap-2">
                                                <label htmlFor="contact-name" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                                                    Name
                                                </label>
                                                <input
                                                    id="contact-name"
                                                    type="text"
                                                    value={formState.name}
                                                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                                                    placeholder="Your name"
                                                    className={cn(
                                                        "w-full px-5 py-4 rounded-2xl glass-card border text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 text-sm font-medium focus:outline-none focus:border-primary-500/50 transition-colors",
                                                        errors.name ? "border-red-500/50" : "border-slate-900/5 dark:border-white/5"
                                                    )}
                                                />
                                                {errors.name && <span className="text-[10px] text-red-400">{errors.name}</span>}
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label htmlFor="contact-email" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                                                    Email
                                                </label>
                                                <input
                                                    id="contact-email"
                                                    type="email"
                                                    value={formState.email}
                                                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                                                    placeholder="your@email.com"
                                                    className={cn(
                                                        "w-full px-5 py-4 rounded-2xl glass-card border text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 text-sm font-medium focus:outline-none focus:border-primary-500/50 transition-colors",
                                                        errors.email ? "border-red-500/50" : "border-slate-900/5 dark:border-white/5"
                                                    )}
                                                />
                                                {errors.email && <span className="text-[10px] text-red-400">{errors.email}</span>}
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label htmlFor="contact-message" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                                                Message
                                            </label>
                                            <textarea
                                                id="contact-message"
                                                rows={6}
                                                value={formState.message}
                                                onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                                                placeholder="Tell me about your project..."
                                                className={cn(
                                                    "w-full px-5 py-4 rounded-2xl glass-card border text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 text-sm font-medium focus:outline-none focus:border-primary-500/50 transition-colors resize-none",
                                                    errors.message ? "border-red-500/50" : "border-slate-900/5 dark:border-white/5"
                                                )}
                                            />
                                            {errors.message && <span className="text-[10px] text-red-400">{errors.message}</span>}
                                        </div>
                                        {sendError && (
                                            <p className="text-[11px] text-red-400 text-center -mb-1">{sendError}</p>
                                        )}
                                        <motion.button
                                            type="submit"
                                            disabled={sending}
                                            whileHover={{ scale: sending ? 1 : 1.02 }}
                                            whileTap={{ scale: sending ? 1 : 0.98 }}
                                            className="flex items-center justify-center gap-3 w-full py-5 bg-primary-500 text-black font-black uppercase tracking-widest rounded-2xl hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-black transition-all duration-300 shadow-[0_0_30px_rgba(139,92,246,0.3)] disabled:opacity-60 disabled:cursor-not-allowed"
                                        >
                                            {sending ? (
                                                <>
                                                    <span className="w-4 h-4 rounded-full border-2 border-black/30 border-t-black animate-spin" />
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    <Send size={18} />
                                                    Send Message
                                                </>
                                            )}
                                        </motion.button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Social Links */}
                        <div className="lg:col-span-2 flex flex-col gap-4">
                            <a href={`mailto:${data.email}`} className="group p-4 md:p-6 rounded-3xl glass-card flex items-center gap-4 md:gap-5 hover:bg-slate-100 dark:hover:bg-slate-900/80 transition-all duration-500 border border-slate-900/5 dark:border-white/5 hover:border-primary-500/20">
                                <div className="w-12 h-12 shrink-0 rounded-2xl bg-white dark:bg-slate-950 border border-slate-900/10 dark:border-white/10 text-slate-900 dark:text-white flex items-center justify-center group-hover:bg-primary-500 group-hover:text-black group-hover:border-primary-500 transition-all duration-500 transform group-hover:-rotate-12">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-500 mb-1">Email</p>
                                    <p className="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{data.email}</p>
                                </div>
                            </a>
                            <a href={`https://${data.linkedin}`} target="_blank" rel="noopener noreferrer" className="group p-4 md:p-6 rounded-3xl glass-card flex items-center gap-4 md:gap-5 hover:bg-slate-100 dark:hover:bg-slate-900/80 transition-all duration-500 border border-slate-900/5 dark:border-white/5 hover:border-[#0077b5]/30">
                                <div className="w-12 h-12 shrink-0 rounded-2xl bg-white dark:bg-slate-950 border border-slate-900/10 dark:border-white/10 text-slate-900 dark:text-white flex items-center justify-center group-hover:bg-[#0077b5] group-hover:text-white group-hover:border-[#0077b5] transition-all duration-500 transform group-hover:-rotate-12">
                                    <Linkedin size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-500 mb-1">LinkedIn</p>
                                    <p className="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">marian-glen-louis</p>
                                </div>
                            </a>
                            <a href={`https://${data.github}`} target="_blank" rel="noopener noreferrer" className="group p-4 md:p-6 rounded-3xl glass-card flex items-center gap-4 md:gap-5 hover:bg-slate-100 dark:hover:bg-slate-900/80 transition-all duration-500 border border-slate-900/5 dark:border-white/5 hover:border-white/20">
                                <div className="w-12 h-12 shrink-0 rounded-2xl bg-white dark:bg-slate-950 border border-slate-900/10 dark:border-white/10 text-slate-900 dark:text-white flex items-center justify-center group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-500 transform group-hover:-rotate-12">
                                    <Github size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-500 mb-1">GitHub</p>
                                    <p className="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">glenlouis8</p>
                                </div>
                            </a>
                            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="group p-4 md:p-6 rounded-3xl glass-card flex items-center gap-4 md:gap-5 hover:bg-slate-100 dark:hover:bg-slate-900/80 transition-all duration-500 border border-slate-900/5 dark:border-white/5 hover:border-accent-500/30">
                                <div className="w-12 h-12 shrink-0 rounded-2xl bg-white dark:bg-slate-950 border border-slate-900/10 dark:border-white/10 text-slate-900 dark:text-white flex items-center justify-center group-hover:bg-accent-500 group-hover:text-black group-hover:border-accent-500 transition-all duration-500 transform group-hover:-rotate-12">
                                    <ArrowUpRight size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-500 mb-1">Resume</p>
                                    <p className="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">View / Download PDF</p>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
