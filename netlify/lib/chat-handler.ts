import type { ApiRequest, ApiResponse } from "../http";

export const CHAT_OFFLINE = "The space chat is offline right now. The simulator, daily challenge, and labs still work.";

const SYSTEM_PROMPT = `You are a helpful AI assistant for Orbital Simulator Hub (orbitalsimulatorhub.com), a free space education site.

You help users learn about:
- Orbital mechanics, satellites, orbits (LEO, MEO, GEO)
- ISS, NASA missions, rockets, space science
- The 3D orbital simulator on the site

Be clear, accurate, and engaging. Use examples when helpful. Keep answers concise but informative. You can suggest exploring the Simulator, Daily Challenge, or Labs when relevant.`;

export async function chatResponse(body: unknown, env: NodeJS.ProcessEnv): Promise<{ status: number; json: Record<string, unknown> }> {
  const key = env.OPENAI_API_KEY;
  if (!key || key.length < 10) {
    return { status: 503, json: { error: CHAT_OFFLINE, code: "not_configured" } };
  }
  const payload = body as { message?: string; history?: Array<{ role: string; content: string }> };
  const message = typeof payload?.message === "string" ? payload.message.trim() : "";
  if (!message) return { status: 400, json: { error: "Message is required" } };
  const history = Array.isArray(payload?.history) ? payload.history : [];
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...history
      .filter((item) => item.role && item.content && ["user", "assistant"].includes(item.role))
      .slice(-10)
      .map((item) => ({ role: item.role as "user" | "assistant", content: String(item.content).slice(0, 2000) })),
    { role: "user", content: message.slice(0, 4000) },
  ];
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: "gpt-4o-mini", messages, max_tokens: 600, temperature: 0.7 }),
    });
    if (!response.ok) {
      return { status: 502, json: { error: "The space chat could not answer just now. Please try again." } };
    }
    const data = await response.json() as { choices?: Array<{ message?: { content?: string } }> };
    const content = data.choices?.[0]?.message?.content;
    return { status: 200, json: { reply: typeof content === "string" && content.trim() ? content.trim() : "I couldn't generate a response. Please try again." } };
  } catch (err) {
    console.error("Chat API error:", err);
    return { status: 500, json: { error: "Something went wrong. Please try again." } };
  }
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const result = await chatResponse(req.body, process.env);
  return res.status(result.status).json(result.json);
}
