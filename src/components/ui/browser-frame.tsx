// Minimal browser chrome around a screenshot; children fill a 16:10 viewport.
export function BrowserFrame({ url, children }: { url: string; children: React.ReactNode }) {
    return (
        <div className="rounded-xl overflow-hidden bg-[#0f1726] ring-1 ring-white/10 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]">
            <div className="flex items-center gap-3 px-4 h-10 border-b border-white/10">
                <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                </div>
                <div className="flex-1 mx-6 h-6 rounded-md bg-white/5 text-[11px] text-white/45 flex items-center justify-center truncate px-3">
                    {url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                </div>
            </div>
            <div className="relative aspect-[16/10]">{children}</div>
        </div>
    );
}
