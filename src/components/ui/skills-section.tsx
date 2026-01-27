"use client";

import { motion } from "framer-motion";
import { PortfolioData } from "@/types";
import Image from "next/image";

interface SkillsProps {
    data: PortfolioData["skills"];
}

const skillCategories = {
    "Languages & Frameworks": ["Python", "TypeScript", "SQL", "React 19", "Next.js", "FastAPI", "WebSockets"],
    "AI & LLM Orchestration": ["LangChain", "LangGraph", "LangSmith", "Llama 3", "OpenAI GPT-4o", "Agentic RAG", "Gemini Embeddings"],
    "ML & Data Science": ["PyTorch", "Scikit-learn", "LightGBM", "Computer Vision", "DVC", "Great Expectations"],
    "Cloud & Backend": ["AWS (S3, EC2, IAM, VPC)", "Terraform", "Docker", "Supabase (Auth & RLS)", "GitHub Actions", "Qdrant Cloud", "MLflow", "Tableau", "Power BI"]
};

// Map display names to SimpleIcons slugs
const iconSlugs: Record<string, string> = {
    "Python": "python",
    "TypeScript": "typescript",
    "SQL": "postgresql",
    "React 19": "react",
    "Next.js": "nextdotjs",
    "FastAPI": "fastapi",
    "WebSockets": "socketdotio",
    "LangChain": "langchain",
    "LangGraph": "langchain",
    "LangSmith": "langchain",
    "Llama 3": "meta",
    "OpenAI GPT-4o": "openai",
    "Agentic RAG": "robotframework",
    "Gemini Embeddings": "google",
    "PyTorch": "pytorch",
    "Scikit-learn": "scikitlearn",
    "LightGBM": "microsoft",
    "Computer Vision": "opencv",
    "DVC": "dvc",
    "Great Expectations": "pypi",
    "AWS (S3, EC2, IAM, VPC)": "amazonaws",
    "Terraform": "terraform",
    "Docker": "docker",
    "Supabase (Auth & RLS)": "supabase",
    "GitHub Actions": "githubactions",
    "Qdrant Cloud": "qdrant",
    "MLflow": "mlflow",
    "Tableau": "tableau",
    "Power BI": "powerbi"
};

// Helper to get icon URL
const getIconUrl = (skill: string, color?: string) => {
    const slug = iconSlugs[skill];
    if (!slug) return null;
    return `https://cdn.simpleicons.org/${slug}${color ? `/${color}` : ""}`;
};

// Flatten skills for marquee
const allSkills = Object.values(skillCategories).flat();

export function SkillsSection({ data }: SkillsProps) {
    return (
        <section className="py-24 bg-[#3b82f6] overflow-hidden relative">

            {/* Tilted Marquee Container */}
            <div className="transform -rotate-2 scale-105">

                {/* Marquee 1 (Left Direction) */}
                <div className="flex overflow-hidden group select-none gap-0">
                    <div className="flex shrink-0 animate-marquee group-hover:[animation-play-state:paused] items-center whitespace-nowrap py-4">
                        {allSkills.map((skill, i) => (
                            <div key={`m1-${i}`} className="inline-flex items-center px-8 md:px-12">
                                {getIconUrl(skill, "ffffff") && (
                                    <img
                                        src={getIconUrl(skill, "ffffff")!}
                                        alt={skill}
                                        className="w-12 h-12 md:w-16 md:h-16 mr-6 opacity-80 hover:opacity-100 transition-opacity"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = `https://cdn.simpleicons.org/${iconSlugs[skill] || 'circle'}`;
                                        }}
                                    />
                                )}
                                <span className="text-6xl md:text-8xl font-oswald font-bold text-black uppercase leading-none tracking-tighter opacity-80 hover:opacity-100 transition-opacity cursor-default">
                                    {skill}
                                </span>
                                <span className="text-white text-6xl md:text-8xl ml-8 md:ml-12">•</span>
                            </div>
                        ))}
                    </div>
                    <div className="flex shrink-0 animate-marquee group-hover:[animation-play-state:paused] items-center whitespace-nowrap py-4">
                        {allSkills.map((skill, i) => (
                            <div key={`m1-dup-${i}`} className="inline-flex items-center px-8 md:px-12">
                                {getIconUrl(skill, "ffffff") && (
                                    <img
                                        src={getIconUrl(skill, "ffffff")!}
                                        alt={skill}
                                        className="w-12 h-12 md:w-16 md:h-16 mr-6 opacity-80 hover:opacity-100 transition-opacity"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = `https://cdn.simpleicons.org/${iconSlugs[skill] || 'circle'}`;
                                        }}
                                    />
                                )}
                                <span className="text-6xl md:text-8xl font-oswald font-bold text-black uppercase leading-none tracking-tighter opacity-80 hover:opacity-100 transition-opacity cursor-default">
                                    {skill}
                                </span>
                                <span className="text-white text-6xl md:text-8xl ml-8 md:ml-12">•</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Marquee 2 (Right Direction / Reverse) */}
                <div className="flex overflow-hidden group select-none gap-0 border-t-4 border-black border-b-4 bg-black text-[#3b82f6]">
                    <div className="flex shrink-0 animate-marquee group-hover:[animation-play-state:paused] items-center whitespace-nowrap py-4" style={{ animationDirection: 'reverse', animationDuration: '30s' }}>
                        {allSkills.map((skill, i) => (
                            <div key={`m2-${i}`} className="inline-flex items-center px-8 md:px-12">
                                {getIconUrl(skill) && (
                                    <img
                                        src={getIconUrl(skill)!}
                                        alt={skill}
                                        className="w-12 h-12 md:w-16 md:h-16 mr-6 opacity-100"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = `https://cdn.simpleicons.org/circle`;
                                        }}
                                    />
                                )}
                                <span className="text-6xl md:text-8xl font-oswald font-bold uppercase leading-none tracking-tighter">
                                    {skill}
                                </span>
                                <span className="text-white text-6xl md:text-8xl ml-8 md:ml-12">•</span>
                            </div>
                        ))}
                    </div>
                    <div className="flex shrink-0 animate-marquee group-hover:[animation-play-state:paused] items-center whitespace-nowrap py-4" style={{ animationDirection: 'reverse', animationDuration: '30s' }}>
                        {allSkills.map((skill, i) => (
                            <div key={`m2-dup-${i}`} className="inline-flex items-center px-8 md:px-12">
                                {getIconUrl(skill) && (
                                    <img
                                        src={getIconUrl(skill)!}
                                        alt={skill}
                                        className="w-12 h-12 md:w-16 md:h-16 mr-6 opacity-100"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = `https://cdn.simpleicons.org/circle`;
                                        }}
                                    />
                                )}
                                <span className="text-6xl md:text-8xl font-oswald font-bold uppercase leading-none tracking-tighter">
                                    {skill}
                                </span>
                                <span className="text-white text-6xl md:text-8xl ml-8 md:ml-12">•</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            <div className="container mx-auto px-4 mt-16 relative z-10 text-center">
                <p className="text-black font-medium text-lg uppercase tracking-widest bg-white/50 backdrop-blur-sm inline-block px-6 py-2 rounded-full">
                    Technical Arsenal
                </p>
            </div>

        </section>
    );
}
