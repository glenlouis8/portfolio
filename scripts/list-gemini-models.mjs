import { readFileSync } from "fs";
import { resolve } from "path";

// Load .env or .env.local (whichever exists)
try {
    const file = [".env.local", ".env"].find(f => { try { readFileSync(resolve(process.cwd(), f)); return true; } catch { return false; } });
    const env = readFileSync(resolve(process.cwd(), file), "utf8");
    for (const line of env.split("\n")) {
        const [key, ...rest] = line.split("=");
        if (key?.trim() && !key.startsWith("#")) {
            process.env[key.trim()] = rest.join("=").trim();
        }
    }
} catch {
    // fall through — key may be set in environment already
}

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
    console.error("Error: GEMINI_API_KEY not found in .env.local or environment.");
    process.exit(1);
}

const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
);
const { models, error } = await res.json();

if (error) {
    console.error("API error:", error.message);
    process.exit(1);
}

console.log(`\n${models.length} models available:\n`);
for (const m of models) {
    const methods = m.supportedGenerationMethods?.join(", ") ?? "";
    console.log(`  ${m.name.replace("models/", "").padEnd(40)} ${methods}`);
}
