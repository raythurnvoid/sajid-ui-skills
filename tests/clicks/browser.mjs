// Opens a hidden Edge or Chrome and gives the click tests a small page object. No packages.
// Set BROWSER to the path of Edge or Chrome if it is not found. Needs Node 22 or newer.
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const browser = [
  process.env.BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].find((path) => path && existsSync(path));
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

export async function open(scheme = "light") {
  if (!browser) throw new Error("No browser found. Set BROWSER to the path of Edge or Chrome.");
  const profile = mkdtempSync(join(tmpdir(), "clicks-"));
  const proc = spawn(
    browser,
    [
      "--headless=new",
      "--remote-debugging-port=0",
      `--user-data-dir=${profile}`,
      "--no-first-run",
      "--disable-gpu",
      "--disable-backgrounding-occluded-windows",
      "--disable-renderer-backgrounding",
      "--disable-background-timer-throttling",
      "--disable-features=CalculateNativeWinOcclusion",
      "--hide-scrollbars",
      "--force-color-profile=srgb",
      "about:blank",
    ],
    { stdio: "ignore" },
  );

  let port;
  for (let i = 0; i < 100 && !port; i++) {
    await sleep(100);
    try {
      port = readFileSync(join(profile, "DevToolsActivePort"), "utf8").split("\n")[0];
    } catch {}
  }
  if (!port) throw new Error("The browser did not start.");
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const socket = new WebSocket(tabs.find((tab) => tab.type === "page").webSocketDebuggerUrl);
  await new Promise((done, fail) => {
    socket.onopen = done;
    socket.onerror = fail;
  });

  let id = 0;
  let loads = 0;
  const waiting = new Map();
  const send = (method, params = {}) =>
    new Promise((done, fail) => {
      waiting.set(++id, { done, fail });
      socket.send(JSON.stringify({ id, method, params }));
    });
  socket.onmessage = (message) => {
    const data = JSON.parse(message.data);
    if (data.method === "Page.loadEventFired") loads++;
    if (data.method === "Page.javascriptDialogOpening") send("Page.handleJavaScriptDialog", { accept: true });
    if (!data.id) return;
    const { done, fail } = waiting.get(data.id);
    waiting.delete(data.id);
    data.error ? fail(new Error(data.error.message)) : done(data.result);
  };
  await send("Emulation.setFocusEmulationEnabled", { enabled: true });
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: scheme }] });

  const page = {
    send,
    size: (width, height) =>
      send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false }),
    async go(file) {
      const before = loads;
      await send("Page.navigate", { url: /^(https?|file):/.test(file) ? file : pathToFileURL(resolve(file)).href });
      for (let i = 0; i < 100 && loads === before; i++) await sleep(100);
      await page.eval("document.fonts.ready.then(() => 1)");
      await sleep(400);
    },
    async eval(expression) {
      const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
      if (result.exceptionDetails)
        throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
      return result.result.value;
    },
    // Without bringToFront a picture after a click can wait for minutes in a hidden browser.
    // A missing picture is not a step of the test, so it only prints a line.
    async picture(file) {
      await send("Page.bringToFront");
      const late = new Promise((done) => setTimeout(done, 20000).unref()); // unref: this timer does not keep Node open
      const result = await Promise.race([send("Page.captureScreenshot", { format: "png" }), late]);
      if (result) writeFileSync(file, Buffer.from(result.data, "base64"));
      else console.log("     no picture after 20 seconds:", basename(file));
    },
    async close() {
      try {
        await send("Browser.close");
      } catch {}
      socket.close();
      await sleep(500);
      proc.kill();
      // Windows can hold the browser's files for some seconds. So try for 10 seconds
      for (let i = 0; i < 40 && existsSync(profile); i++) {
        try {
          rmSync(profile, { recursive: true, force: true });
        } catch {
          await sleep(250);
        }
      }
      if (existsSync(profile)) console.log("You can delete this folder of the hidden browser:", profile);
    },
  };
  return page;
}
