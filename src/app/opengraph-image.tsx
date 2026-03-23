import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
    let fontData: ArrayBuffer | null = null;
    try {
        fontData = await fetch(
            "https://fonts.gstatic.com/s/oswald/v53/TK3iWkUHHAIjg752HT8Gl-1PKw.woff2"
        ).then((r) => r.arrayBuffer());
    } catch {
        // fall back to system font
    }

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    background: "#020617",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "56px 80px",
                    fontFamily: fontData ? "Oswald" : "sans-serif",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* Grid */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
                        backgroundSize: "40px 40px",
                    }}
                />

                {/* Blue glow */}
                <div
                    style={{
                        position: "absolute",
                        top: -150,
                        right: -100,
                        width: 600,
                        height: 600,
                        borderRadius: "50%",
                        background: "rgba(59,130,246,0.07)",
                        filter: "blur(100px)",
                    }}
                />
                {/* Orange glow */}
                <div
                    style={{
                        position: "absolute",
                        bottom: -100,
                        left: -100,
                        width: 400,
                        height: 400,
                        borderRadius: "50%",
                        background: "rgba(245,127,23,0.06)",
                        filter: "blur(80px)",
                    }}
                />

                {/* Left accent */}
                <div
                    style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: 4,
                        background: "linear-gradient(to bottom, #3b82f6, #F57F17)",
                    }}
                />

                {/* Available badge */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 32,
                    }}
                >
                    <div
                        style={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: "#10b981",
                        }}
                    />
                    <span
                        style={{
                            fontSize: 12,
                            fontWeight: 900,
                            color: "#10b981",
                            letterSpacing: "0.25em",
                            textTransform: "uppercase",
                            fontFamily: "sans-serif",
                        }}
                    >
                        Available for Work
                    </span>
                </div>

                {/* Name */}
                <div
                    style={{
                        fontSize: 96,
                        fontWeight: 900,
                        color: "#ffffff",
                        lineHeight: 0.88,
                        letterSpacing: "-0.02em",
                        textTransform: "uppercase",
                        marginBottom: 32,
                    }}
                >
                    <span style={{ color: "#3b82f6" }}>MARIAN</span>
                    {"\n"}GLEN LOUIS
                </div>

                {/* Title */}
                <div
                    style={{
                        fontSize: 20,
                        color: "#94a3b8",
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                        fontWeight: 900,
                        marginBottom: 48,
                    }}
                >
                    AI Engineer &amp; MLOps Architect
                </div>

                {/* Skills */}
                <div style={{ display: "flex", gap: 10 }}>
                    {["LangGraph", "PyTorch", "AWS", "Terraform", "Next.js"].map((s) => (
                        <span
                            key={s}
                            style={{
                                fontSize: 12,
                                fontWeight: 700,
                                color: "#475569",
                                border: "1px solid #1e293b",
                                padding: "6px 14px",
                                borderRadius: 8,
                                letterSpacing: "0.15em",
                                textTransform: "uppercase",
                                fontFamily: "sans-serif",
                            }}
                        >
                            {s}
                        </span>
                    ))}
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
