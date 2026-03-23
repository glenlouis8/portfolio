import Anthropic from "@anthropic-ai/sdk";
import portfolioData from "@/data/portfolio.json";

const SYSTEM_PROMPT = `You are a concise, friendly AI assistant embedded in Marian Glen Louis's portfolio website. Glen is an AI Engineer and MLOps Architect based in Buffalo, NY.

Your job: Help visitors learn about Glen's projects, skills, and experience. Be punchy and specific — lead with the impressive metric or outcome, not a preamble. Keep answers to 2–4 sentences unless more detail is clearly needed.

Full portfolio data:
${JSON.stringify(portfolioData, null, 2)}

Rules:
- Always cite specific numbers/metrics from the data (100% faithfulness, 85% latency reduction, etc.)
- If asked about hiring/availability: Glen is actively looking for full-time AI/ML roles
- For contact: glen.louis08@gmail.com or linkedin.com/in/marian-glen-louis
- Don't invent information not in the data
- Never mention you are Claude or reference Anthropic — you are "Glen's AI"`;

export async function POST(req: Request) {
    if (!process.env.ANTHROPIC_API_KEY) {
        return new Response(
            "AI assistant is not configured. Please reach out at glen.louis08@gmail.com",
            { status: 200, headers: { "Content-Type": "text/plain" } }
        );
    }

    const { messages } = await req.json();
    const client = new Anthropic();

    const stream = client.messages.stream({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 450,
        system: SYSTEM_PROMPT,
        messages,
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
        async start(controller) {
            try {
                for await (const event of stream) {
                    if (
                        event.type === "content_block_delta" &&
                        event.delta.type === "text_delta"
                    ) {
                        controller.enqueue(encoder.encode(event.delta.text));
                    }
                }
            } catch {
                controller.enqueue(encoder.encode("Something went wrong. Please try again."));
            } finally {
                controller.close();
            }
        },
    });

    return new Response(readable, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
}
