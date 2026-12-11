import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const port = 3197;
const base = `http://localhost:${port}`;
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-p", String(port)],
  {
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, APP_BASE_URL: base },
  },
);
let output = "";
server.stdout.on("data", (value) => {
  output += value;
});
server.stderr.on("data", (value) => {
  output += value;
});
try {
  let ready = false;
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`${base}/es`);
      if (res.ok) {
        ready = true;
        break;
      }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  assert.ok(ready, output);
  for (const locale of ["es", "en", "fr", "it", "de"]) {
    const res = await fetch(`${base}/${locale}`);
    assert.equal(res.status, 200);
    assert.match(await res.text(), new RegExp(`<html lang="${locale}"`));
    for (const path of ["books", "spaces", "account", "books/1", "spaces/1"]) {
      const privateRes = await fetch(`${base}/${locale}/${path}`, {
        redirect: "manual",
      });
      assert.equal(privateRes.status, 307, `${locale}/${path}`);
      assert.equal(privateRes.headers.get("location"), `/${locale}/login`);
    }
  }
  for (const path of [
    "books",
    "books/1",
    "spaces",
    "spaces/1",
    "categories",
    "orders",
    "reservations",
  ]) {
    const res = await fetch(`${base}/api/${path}`);
    assert.equal(res.status, 401, path);
  }
  const manifest = JSON.parse(
    await readFile(".next/prerender-manifest.json", "utf8"),
  );
  assert.equal(manifest.routes["/es"].initialRevalidateSeconds, false);
  assert.equal(manifest.routes["/es/discover"].initialRevalidateSeconds, 300);
  assert.equal((await fetch(`${base}/xx`)).status, 404);
  console.log(
    "OK: five locales, 25 protected-page redirects, 7 API 401s, SSG, ISR 300s and unknown locale 404.",
  );
} finally {
  server.kill();
}
