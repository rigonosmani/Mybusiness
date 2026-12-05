/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Entry file for hosts that only run `node src/index.js` (Hostinger "Express" Node.js apps).
 *
 *  1. Answers every request at once with a status page, so the host sees the port open.
 *  2. Builds the Next.js app if this checkout has no build yet (`next build`), using one
 *     worker and limited memory (shared hosting limits).
 *  3. Swaps the status page for the real Next.js server on the same port.
 *
 * If the build fails, the status page shows the end of the build log instead of exiting,
 * so the reason is visible in the browser. Hosts that run `npm run build` + `npm start`
 * themselves never use this file.
 */
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { spawn } = require("node:child_process");

const dir = path.join(__dirname, "..");
const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || "0.0.0.0";
const startedAt = Date.now();
process.env.NEXT_TELEMETRY_DISABLED = "1";

let handler = null;
let phase = "starting";
let log = "";

function remember(chunk) {
  log = (log + chunk.toString()).slice(-20000);
}

function esc(s) {
  return s.replace(/\x1b\[[0-9;]*m/g, "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
}

function statusPage() {
  const secs = Math.round((Date.now() - startedAt) / 1000);
  const failed = phase === "failed";
  const tail = esc(log.split("\n").slice(-40).join("\n"));
  return `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${failed ? "" : '<meta http-equiv="refresh" content="10">'}<title>Kometa</title>
<body style="margin:0;padding:24px;background:#0b0d12;color:#cfd6e4;font:15px system-ui">
<h2 style="margin:0 0 8px">${failed ? "Build failed" : "Duke u ndezur… / Starting…"}</h2>
<p style="margin:0 0 16px;opacity:.7">phase: ${phase} · ${secs}s · node ${process.version}</p>
<pre style="white-space:pre-wrap;font:12px ui-monospace,monospace;background:#11151d;padding:12px;border-radius:8px">${tail || "…"}</pre></body>`;
}

const server = http.createServer((req, res) => {
  if (handler) return handler(req, res);
  res.writeHead(503, { "content-type": "text/html; charset=utf-8", "retry-after": "10", "cache-control": "no-store" });
  res.end(statusPage());
});
server.listen(port, host, () => console.log(`[kometa] listening on ${host}:${port}`));

function build() {
  return new Promise((resolve, reject) => {
    phase = "building";
    console.log("[kometa] no build found, running `next build`…");
    const p = spawn(process.execPath, ["--max-old-space-size=1536", require.resolve("next/dist/bin/next"), "build"], {
      cwd: dir,
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, NODE_ENV: "production", KOMETA_LOW_RESOURCES: "1" },
    });
    for (const s of [p.stdout, p.stderr]) {
      s.on("data", (d) => {
        remember(d);
        process.stdout.write(d);
      });
    }
    p.on("exit", (code, signal) =>
      code === 0 ? resolve() : reject(new Error(`next build exited with ${code ?? signal}${signal === "SIGKILL" ? " (killed — probably out of memory)" : ""}`)),
    );
    p.on("error", reject);
  });
}

(async () => {
  if (!fs.existsSync(path.join(dir, ".next", "BUILD_ID"))) await build();
  phase = "loading";
  process.env.NODE_ENV = "production";
  const next = require("next");
  const app = next({ dev: false, dir, hostname: host, port });
  await app.prepare();
  const handle = app.getRequestHandler();
  handler = (req, res) => handle(req, res);
  phase = "ready";
  console.log("[kometa] Next.js ready");
})().catch((e) => {
  phase = "failed";
  remember(`\n[kometa] ${e && e.stack ? e.stack : e}\n`);
  console.error("[kometa] failed to start:", e);
});
