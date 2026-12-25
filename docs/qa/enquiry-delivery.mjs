// Run after npm run build. Always use a loopback server and a fake provider key.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { once } from "node:events";

const dir = mkdtempSync(join(tmpdir(), "enquiry-test-"));
const log = join(dir, "mail.jsonl");
const app = spawn(process.execPath, [
  "--import", "./docs/qa/mock-resend.mjs", "node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "0",
], { env: { ...process.env, MOCK_OUT: log, RESEND_API_KEY: "re_test_dummy", ENQUIRY_TO_EMAIL: "team@example.com" },
  stdio: ["ignore", "pipe", "inherit"] });
try {
  let base;
  const deadline = setTimeout(() => app.kill(), 15000);
  for await (const chunk of app.stdout.iterator({ destroyOnReturn: false })) {
    base = String(chunk).match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
    if (base) break;
  }
  clearTimeout(deadline);
  assert.ok(base);
  app.stdout.resume();
  const events = () => readFileSync(log, "utf8").trim().split("\n").map(line => JSON.parse(line));
  const post = async (changes = {}, ip = "1") => (await fetch(base + "/api/enquire", {
    method: "POST", headers: { "Content-Type": "application/json", Origin: base, "X-Forwarded-For": "192.0.2." + ip },
    body: JSON.stringify({ name: "Test Owner", company: "Sample Hotel", email: "guest@example.com",
      message: "Private guest note", interests: ["Book a demo", "Informax Cloud"], startedAt: Date.now() - 9000, ...changes }),
  })).status;
  assert.deepEqual(await Promise.all([post(), post()]), [200, 200]);
  assert.equal(await post({ interests: ["Informax Cloud", "Book a demo"] }), 200);
  const delivered = () => events().filter(e => !e.replay && !e.rejected);
  assert.equal(delivered().length, 2);
  const [team, receipt] = delivered();
  assert.deepEqual(team.body.to, ["team@example.com"]);
  assert.equal(team.body.reply_to, "guest@example.com");
  assert.deepEqual(receipt.body.to, ["guest@example.com"]);
  assert.equal(receipt.body.reply_to, "info@informax.co.uk");
  assert.doesNotMatch(JSON.stringify(receipt.body), /Private guest note|Sample Hotel|Test Owner/);
  assert.match(team.key, /^enquiry\/team\/[a-f0-9]{64}$/);
  assert.notEqual(team.key, receipt.key);
  assert.equal(await post({ message: "Different request" }), 200);
  assert.equal(delivered().length, 4);
  assert.equal(await post({ company: "Reject Hotel" }, "2"), 502);
  assert.equal(delivered().length, 4);
  assert.equal(await post({ email: "reject@example.com" }, "2"), 200);
  assert.equal(delivered().length, 5);
  assert.equal(await post({ company: "Timeout Hotel" }, "2"), 200);
  assert.equal(delivered().length, 7);
  const before = events().length;
  assert.equal(await post({ website: "bot" }, "3"), 200);
  assert.equal(await post({ email: "invalid" }, "3"), 422);
  assert.equal(events().length, before);
  console.log("Passed: concurrent requests, retries, recipients, privacy, changed messages, failures, spam and validation.");
} finally {
  if (app.exitCode === null && app.signalCode === null) {
    const exited = once(app, "exit");
    app.kill();
    await exited;
  }
  rmSync(dir, { recursive: true, force: true });
}
