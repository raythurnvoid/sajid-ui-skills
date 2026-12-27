// Takes pictures of a page in a hidden Edge or Chrome, and measures a few facts.
// node tests/shots.mjs <page.html> <out folder> <sizes, like 1280x720,375x812> [--dark] [--part=#p1,#p2] [--address=?state=start]
// --part also takes a picture of single parts. --address is added to the address of the page.
// Set BROWSER to the path of Edge or Chrome if it is not found. Needs Node 22 or newer. No packages.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [file, out, sizes] = process.argv.slice(2).filter((a) => !a.startsWith("--")), option = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? "";
if (!sizes) { console.log("Usage: node tests/shots.mjs <page.html> <out folder> 1280x720,375x812 [--dark] [--part=#p1,#p2] [--address=?state=start]"); process.exit(1); }
const browser = [process.env.BROWSER, "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].find((p) => p && existsSync(p));
if (!browser) throw new Error("No browser found. Set BROWSER to the path of Edge or Chrome.");
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

const profile = mkdtempSync(join(tmpdir(), "shots-"));
const proc = spawn(browser, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--disable-features=CalculateNativeWinOcclusion", "--hide-scrollbars", "--force-color-profile=srgb", "about:blank"], { stdio: "ignore" });
try {
  let port;
  for (let i = 0; i < 100 && !port; i++) { await sleep(100); try { port = readFileSync(join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]; } catch {} }
  if (!port) throw new Error("The browser did not start.");
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const socket = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
  await new Promise((done, fail) => { socket.onopen = done; socket.onerror = fail; });
  let id = 0; const waiting = new Map(), events = [];
  socket.onmessage = ({ data }) => { const m = JSON.parse(data); if (!m.id) return events.push(m); waiting.get(m.id)(m); waiting.delete(m.id); };
  const send = (method, params = {}) => new Promise((done, fail) => { waiting.set(++id, (m) => (m.error ? fail(new Error(m.error.message)) : done(m.result))); socket.send(JSON.stringify({ id, method, params })); });
  const run = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;
  await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable");
  await send("Emulation.setFocusEmulationEnabled", { enabled: true }); // or Windows can mark the page as hidden, and then it stands still
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: process.argv.includes("--dark") ? "dark" : "light" }] });
  mkdirSync(out, { recursive: true });

  for (const size of sizes.split(",")) {
    const [width, height] = size.split("x").map(Number), before = events.length;
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
    await send("Page.navigate", { url: pathToFileURL(resolve(file)).href + option("address") });
    for (let i = 0; i < 100 && !events.slice(before).some((e) => e.method === "Page.loadEventFired"); i++) await sleep(100);
    await run("document.fonts.ready.then(() => 1)"); await sleep(500);
    const picture = async (name, options) => writeFileSync(join(out, name), Buffer.from((await send("Page.captureScreenshot", { format: "png", ...options })).data, "base64"));
    await picture(`view-${width}.png`, {});
    const facts = await run(`(() => {
      const seen = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== "hidden" && s.opacity !== "0"; };
      const texts = [...document.body.querySelectorAll("*")].filter((e) => !["SCRIPT", "STYLE", "OPTION"].includes(e.tagName) && seen(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).map((e) => getComputedStyle(e));
      const d = document.documentElement;
      return { sidewaysScroll: d.scrollWidth > innerWidth, height: d.scrollHeight, smallestText: Math.min(...texts.map((s) => parseFloat(s.fontSize))), textStyles: new Set(texts.map((s) => s.fontSize + s.fontWeight + s.fontFamily)).size };
    })()`);
    await picture(`full-${width}.png`, { captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: Math.min(facts.height, 12000), scale: 1 } });
    for (const [i, part] of option("part").split(",").filter(Boolean).entries()) {
      const box = await run(`(() => { const r = document.querySelector(${JSON.stringify(part)})?.getBoundingClientRect(); return r && r.width > 0 ? { x: Math.max(0, r.x + scrollX - 16), y: Math.max(0, r.y + scrollY - 16), width: r.width + 32, height: r.height + 32, scale: 1 } : null; })()`);
      if (box) await picture(`part-${i + 1}-${width}.png`, { captureBeyondViewport: true, clip: box }); else console.log("Not found or not visible:", part);
    }
    console.log(size, JSON.stringify(facts));
  }
  const errors = events.filter((e) => e.method === "Runtime.exceptionThrown" || (e.method === "Log.entryAdded" && e.params.entry.level === "error"));
  console.log("errors", errors.length);
  await send("Browser.close").catch(() => {});
  socket.close();
} finally {
  await sleep(500); proc.kill();
  // Windows can hold the browser's files for some seconds. So try for 10 seconds
  for (let i = 0; i < 40 && existsSync(profile); i++) try { rmSync(profile, { recursive: true, force: true }); } catch { await sleep(250); }
  if (existsSync(profile)) console.log("You can delete this folder of the hidden browser:", profile);
}
