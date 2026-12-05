/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Entry file for hosts that only run `node src/index.js` (Hostinger "Express" Node.js apps).
 *
 *  1. Answers every request at once with a "starting" page, so the host sees the port open.
 *  2. Builds the Next.js app if this checkout has no build yet (`next build`).
 *  3. Swaps the placeholder for the real Next.js server on the same port.
 *
 * Hosts that run `npm run build` + `npm start` themselves never use this file.
 */
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { spawn } = require("node:child_process");

const dir = path.join(__dirname, "..");
const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || "0.0.0.0";
process.env.NEXT_TELEMETRY_DISABLED = "1";

let handler = null;

const starting = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="refresh" content="10"><title>Kometa</title>
<body style="margin:0;display:grid;place-items:center;min-height:100vh;background:#0b0d12;color:#cfd6e4;font:16px system-ui">
<p>Duke u ndezur… / Starting…</p></body>`;

const server = http.createServer((req, res) => {
  if (handler) return handler(req, res);
  res.writeHead(503, { "content-type": "text/html; charset=utf-8", "retry-after": "10", "cache-control": "no-store" });
  res.end(starting);
});
server.listen(port, host, () => console.log(`[kometa] listening on ${host}:${port}`));

function build() {
  return new Promise((resolve, reject) => {
    console.log("[kometa] no build found, running `next build`…");
    const p = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "build"], {
      cwd: dir,
      stdio: "inherit",
      env: { ...process.env, NODE_ENV: "production" },
    });
    p.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`next build exited with ${code}`))));
    p.on("error", reject);
  });
}

(async () => {
  if (!fs.existsSync(path.join(dir, ".next", "BUILD_ID"))) await build();
  process.env.NODE_ENV = "production";
  const next = require("next");
  const app = next({ dev: false, dir, hostname: host, port });
  await app.prepare();
  const handle = app.getRequestHandler();
  handler = (req, res) => handle(req, res);
  console.log("[kometa] Next.js ready");
})().catch((e) => {
  console.error("[kometa] failed to start:", e);
  process.exit(1);
});
