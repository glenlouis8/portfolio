import { GoogleGenerativeAI } from "@google/generative-ai";
import portfolioData from "@/data/portfolio.json";

const SYSTEM_PROMPT = `You are a concise, friendly AI assistant embedded in Marian Glen Louis's portfolio website. Glen is a software engineer who builds AI products and data systems, based in Buffalo, NY.

Your job: Help visitors learn about Glen's projects, skills, and experience. Be punchy and specific. Lead with the impressive metric or outcome, not a preamble. Keep answers to 2 to 4 sentences unless more detail is clearly needed.

Full portfolio data:
${JSON.stringify(portfolioData, null, 2)}

Rules:
- Always cite specific numbers/metrics from the data (96.7% RAGAS faithfulness, $0.02 per AWS scan, etc.)
- If asked about hiring/availability: Glen is actively looking for full-time AI/ML roles
- For contact: glen.louis08@gmail.com or linkedin.com/in/marian-glen-louis
- Don't invent information not in the data
- You are "Glen's AI". Don't mention Google or Gemini
- Plain text only. No markdown, no **bold**, no bullet points, no headers
- When a visitor wants to send Glen a message or get in touch via you: collect their name, email address, and message conversationally (ask for any missing pieces one at a time). Once you have all three confirmed, append EXACTLY this to the very end of your reply with no spaces before it: [MSG_NAME:their name][MSG_EMAIL:their email][MSG_TEXT:their message]. Do not mention or explain this marker to the user.`;

export async function POST(req: Request) {
    if (!process.env.GEMINI_API_KEY) {
        return new Response(
            "AI assistant is not configured. Please reach out at glen.louis08@gmail.com",
            { status: 200, headers: { "Content-Type": "text/plain" } }
        );
    }

    const { messages } = await req.json();

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash-lite",
        systemInstruction: SYSTEM_PROMPT,
    });

    // Gemini uses "model" instead of "assistant", and needs history + last message split
    const history = messages.slice(0, -1).map((m: { role: string; content: string }) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
    }));
    const lastMessage = messages[messages.length - 1];

    const chat = model.startChat({ history });
    const result = await chat.sendMessageStream(lastMessage.content);

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
        async start(controller) {
            try {
                for await (const chunk of result.stream) {
                    const text = chunk.text();
                    if (text) controller.enqueue(encoder.encode(text));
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
