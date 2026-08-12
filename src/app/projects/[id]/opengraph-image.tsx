import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import portfolioData from "@/data/portfolio.json";
import { PortfolioData } from "@/types";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const data = portfolioData as PortfolioData;

// Prerender one OG image per project at build time instead of on every unfurl.
export function generateStaticParams() {
    return data.projects.map((p) => ({ id: p.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = data.projects.find((p) => p.id === id);
    if (!project) return new Response("Not found", { status: 404 });

    // Oswald ships with the repo as TTF. Satori cannot parse woff2, and fetching
    // the font at render time made this route fail and return an empty image.
    let fontData: Buffer | null = null;
    try {
        fontData = await readFile(join(process.cwd(), "src/app/fonts/oswald.ttf"));
    } catch {
        // fall back to system font if the file is missing
    }

    const name = project.name;
    const nameFontSize = name.length > 40 ? 56 : name.length > 25 ? 68 : 80;

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    background: "#020617",
                    display: "flex",
                    flexDirection: "column",
                    padding: "56px 64px",
                    fontFamily: fontData ? "Oswald" : "sans-serif",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* Subtle grid */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
                        backgroundSize: "40px 40px",
                    }}
                />

                {/* Glow blob */}
                <div
                    style={{
                        position: "absolute",
                        top: -120,
                        left: -120,
                        width: 500,
                        height: 500,
                        borderRadius: "50%",
                        background: "rgba(139,92,246,0.08)",
                        filter: "blur(80px)",
                    }}
                />

                {/* Left accent bar */}
                <div
                    style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: 4,
                        background: "linear-gradient(to bottom, #8b5cf6, #22d3ee)",
                    }}
                />

                {/* Category + featured badge */}
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
                    <span
                        style={{
                            fontSize: 13,
                            fontWeight: 900,
                            color: "#8b5cf6",
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                        }}
                    >
                        {project.category}
                    </span>
                    {project.isMain && (
                        <span
                            style={{
                                fontSize: 11,
                                fontWeight: 900,
                                color: "#000",
                                background: "#8b5cf6",
                                padding: "4px 14px",
                                borderRadius: 100,
                                letterSpacing: "0.2em",
                                textTransform: "uppercase",
                            }}
                        >
                            Featured
                        </span>
                    )}
                </div>

                {/* Project name */}
                <div
                    style={{
                        fontSize: nameFontSize,
                        fontWeight: 900,
                        color: "#ffffff",
                        lineHeight: 0.92,
                        letterSpacing: "-0.02em",
                        textTransform: "uppercase",
                        marginBottom: 28,
                        flex: 1,
                        display: "flex",
                        alignItems: "flex-start",
                    }}
                >
                    {name}
                </div>

                {/* Key outcome */}
                {project.keyOutcome && (
                    <div
                        style={{
                            fontSize: 18,
                            color: "#94a3b8",
                            marginBottom: 36,
                            maxWidth: 820,
                            lineHeight: 1.5,
                            fontWeight: 400,
                            fontFamily: "sans-serif",
                        }}
                    >
                        {project.keyOutcome}
                    </div>
                )}

                {/* Bottom row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                    {/* Skill tags */}
                    <div style={{ display: "flex", gap: 8 }}>
                        {project.skills.slice(0, 4).map((skill) => (
                            <span
                                key={skill}
                                style={{
                                    fontSize: 11,
                                    fontWeight: 700,
                                    color: "#a78bfa",
                                    border: "1px solid rgba(139,92,246,0.3)",
                                    padding: "5px 12px",
                                    borderRadius: 8,
                                    letterSpacing: "0.1em",
                                    textTransform: "uppercase",
                                    fontFamily: "sans-serif",
                                }}
                            >
                                {skill}
                            </span>
                        ))}
                    </div>

                    {/* Domain */}
                    <span
                        style={{
                            fontSize: 13,
                            color: "#1e293b",
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                            fontWeight: 900,
                        }}
                    >
                        glen-louis.vercel.app
                    </span>
                </div>
            </div>
        ),
        {
            ...size,
            fonts: fontData
                ? [{ name: "Oswald", data: fontData, weight: 700, style: "normal" }]
                : [],
        }
    );
}
