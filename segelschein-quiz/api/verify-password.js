// Serverless function for verifying the demo password.
// Used by the login gate before granting access to the app.

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const expectedPassword = process.env.DEMO_PASSWORD;
  const providedPassword = req.headers["x-demo-password"];

  if (!expectedPassword) {
    return res.status(500).json({ error: "DEMO_PASSWORD not configured" });
  }
  if (providedPassword !== expectedPassword) {
    return res.status(401).json({ error: "Invalid password" });
  }
  return res.status(200).json({ ok: true });
}
