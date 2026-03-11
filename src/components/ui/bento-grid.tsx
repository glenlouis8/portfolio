import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export const BentoGrid = ({
    className,
    children,
}: {
    className?: string;
    children?: ReactNode;
}) => {
    return (
        <div
            className={cn(
                "grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto ",
                className
            )}
        >
            {children}
        </div>
    );
};

export const BentoGridItem = ({
    className,
    title,
    description,
    header,
    icon,
}: {
    className?: string;
    title?: string | React.ReactNode;
    description?: string | React.ReactNode;
    header?: React.ReactNode;
    icon?: React.ReactNode;
}) => {
    return (
        <div
            className={cn(
                "row-span-1 rounded-3xl group/bento hover:shadow-2xl transition duration-500 shadow-sm p-8 bg-slate-900/40 backdrop-blur-xl border border-white/5 hover:border-primary-500/30 justify-between flex flex-col space-y-6 relative overflow-hidden",
                className
            )}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-transparent opacity-0 group-hover/bento:opacity-100 transition-opacity duration-700" />

            {header}

            <div className="group-hover/bento:translate-x-2 transition duration-500 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center text-primary-500 mb-4 group-hover/bento:bg-primary-500 group-hover/bento:text-black transition-all duration-500">
                    {icon}
                </div>
                <div className="font-oswald font-black text-xl text-white mb-2 mt-2 uppercase tracking-wide">
                    {title}
                </div>
                <div className="font-sans font-medium text-slate-400 text-sm leading-relaxed">
                    {description}
                </div>
            </div>
        </div>
    );
};
