// Test-only preload. Record attempts without recording credentials.
import { appendFileSync } from "node:fs";
const real = globalThis.fetch;
const accepted = new Map();
globalThis.fetch = async (input, init = {}) => {
  const url = typeof input === "string" ? input : input.url;
  if (!url.startsWith("https://api.resend.com/")) return real(input, init);
  const key = new Headers(init.headers).get("Idempotency-Key");
  const body = JSON.parse(init.body);
  const replay = accepted.has(key);
  const rejected = body.to.includes("reject@example.com") || body.subject.endsWith("Reject Hotel");
  appendFileSync(process.env.MOCK_OUT, JSON.stringify({ key, body, replay, rejected }) + "\n");
  if (rejected) return Response.json({}, { status: 422 });
  if (replay && accepted.get(key) !== init.body) return Response.json({}, { status: 409 });
  accepted.set(key, init.body);
  if (!replay && body.subject.endsWith("Timeout Hotel")) throw new Error("Lost response");
  return Response.json({ id: "mock-email-id" });
};
