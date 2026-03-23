export async function POST(req: Request) {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    if (!webhookUrl) {
        return Response.json({ error: "Webhook not configured" }, { status: 500 });
    }

    const { name, email, message } = await req.json();

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
        return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    const payload = {
        embeds: [
            {
                title: "📬 New Portfolio Message",
                color: 0x3b82f6,
                fields: [
                    { name: "Name", value: name, inline: true },
                    { name: "Email", value: email, inline: true },
                    { name: "Message", value: message, inline: false },
                ],
                footer: { text: "glen-louis.vercel.app" },
                timestamp: new Date().toISOString(),
            },
        ],
    };

    const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    if (!res.ok) {
        return Response.json({ error: "Failed to send notification" }, { status: 500 });
    }

    return Response.json({ ok: true });
}
