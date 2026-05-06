// Serverless function for Vercel.
// Receives chat messages from the frontend, validates the demo password,
// rate-limits per IP, and forwards the request to Anthropic.

const MODEL = "claude-haiku-4-5-20251001";
const MAX_TOKENS = 1000;
const RATE_LIMIT_PER_HOUR = 100;

// In-memory rate limit store. Note: Vercel serverless functions are stateless
// across cold starts, so this is best-effort. For a demo with light traffic
// behind a password, this is sufficient. For production, use Vercel KV or Upstash.
const rateLimitStore = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const oneHourAgo = now - 60 * 60 * 1000;
  const timestamps = (rateLimitStore.get(ip) || []).filter((t) => t > oneHourAgo);
  if (timestamps.length >= RATE_LIMIT_PER_HOUR) {
    return false;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return true;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Validate demo password
  const expectedPassword = process.env.DEMO_PASSWORD;
  const providedPassword = req.headers["x-demo-password"];
  if (!expectedPassword) {
    return res.status(500).json({ error: "DEMO_PASSWORD not configured" });
  }
  if (providedPassword !== expectedPassword) {
    return res.status(401).json({ error: "Invalid password" });
  }

  // Rate limit per IP
  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.headers["x-real-ip"] ||
    "unknown";
  if (!checkRateLimit(ip)) {
    return res.status(429).json({ error: "Rate limit exceeded" });
  }

  // Validate API key
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "ANTHROPIC_API_KEY not configured" });
  }

  // Validate body
  const { system, messages } = req.body || {};
  if (!system || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Invalid request body" });
  }

  // Forward to Anthropic
  try {
    const anthropicResponse = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        system,
        messages,
      }),
    });

    if (!anthropicResponse.ok) {
      const errorText = await anthropicResponse.text();
      console.error("Anthropic API error:", anthropicResponse.status, errorText);
      return res.status(502).json({ error: "Upstream error" });
    }

    const data = await anthropicResponse.json();
    const reply = (data.content || [])
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();

    return res.status(200).json({ reply });
  } catch (err) {
    console.error("Chat handler error:", err);
    return res.status(500).json({ error: "Internal error" });
  }
}
