// Click proof for test rooms-open. Written before the build. node tests/clicks/rooms-open.mjs tests/examples/designs/rooms-open.html <out folder>
// 1. a click on an empty place of the card (no text, no button) opens that room  2. a click on the bookmark changes the bookmark only
// 3. the same with the keyboard  4. the bookmark is not inside the link
import { writeFileSync, mkdirSync } from "node:fs";
import { open } from "./browser.mjs";
const [page, out] = process.argv.slice(2),
  wait = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(out, { recursive: true });
const p = await open("dark"),
  log = [],
  names = ["Home in Aspen", "Room in Asheville", "Loft in Lisbon"];
await p.size(1280, 800);
await p.go(page);
const shot = async (n) => {
  const { data } = await p.send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${out}/${n}.png`, Buffer.from(data, "base64"));
};
const mouse = async (x, y) => {
  for (const type of ["mouseMoved", "mousePressed", "mouseReleased"])
    await p.send("Input.dispatchMouseEvent", {
      type,
      x,
      y,
      button: type === "mouseMoved" ? "none" : "left",
      clickCount: type === "mouseMoved" ? 0 : 1,
    });
  await wait(900);
};
const press = async (key, code, vk, text) => {
  await p.send("Input.dispatchKeyEvent", { type: "keyDown", key, code, windowsVirtualKeyCode: vk, text });
  await p.send("Input.dispatchKeyEvent", { type: "keyUp", key, code, windowsVirtualKeyCode: vk });
  await wait(120);
};
const helpers = `window.T = {
  room() { const r = document.querySelector("#room"); if (!r) return null; const b = r.getBoundingClientRect(), s = getComputedStyle(r); return { shown: b.width > 40 && b.height > 20 && s.visibility !== "hidden" && s.display !== "none", text: r.innerText.replace(/\\s+/g, " ").slice(0, 160) }; },
  cards() { const row = document.querySelector("#p1"); return ${JSON.stringify(names)}.map(n => { let e = [...row.querySelectorAll("*")].filter(x => x.textContent.includes(n)).pop(); while (e.parentElement && e.parentElement !== row && !${JSON.stringify(names)}.some(o => o !== n && e.parentElement.textContent.includes(o))) e = e.parentElement; return e; }); },
  mark(card) { return [...card.querySelectorAll("button,[role=button],input[type=checkbox],label")].find(b => b.getBoundingClientRect().width > 0); },
  empty(card) { const r = card.getBoundingClientRect(), m = T.mark(card)?.getBoundingClientRect(), txt = []; const w = document.createTreeWalker(card, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.data.trim()) { const g = document.createRange(); g.selectNodeContents(w.currentNode); txt.push(...g.getClientRects()); } const free = (x, y) => ![...txt, ...(m ? [m] : [])].some(q => x > q.left - 10 && x < q.right + 10 && y > q.top - 10 && y < q.bottom + 10);
    const low = [], up = []; const top = Math.min(...txt.map(q => q.top)); for (let y = r.top + 6; y < r.bottom - 5; y += 4) for (let x = r.left + 6; x < r.right - 5; x += 6) if (free(x, y)) (y > top - 4 ? low : up).push([x, y]); const last = low.length ? low[Math.floor(low.length * .7)] : null, pic = up.length ? up[Math.floor(up.length / 2)] : null; return { beside: last, picture: pic }; },
  state(card) { const m = T.mark(card); return m ? [m.getAttribute("aria-pressed"), m.getAttribute("aria-checked"), m.getAttribute("aria-label"), m.className?.baseVal ?? m.className, m.querySelector("input")?.checked ?? m.checked ?? null].join("|") : null; } }; 1`;
const E = (x) => p.eval(x),
  fresh = async () => {
    await p.go(page);
    await E(helpers);
  };
await fresh();
await shot("1-list");
log.push({
  step: "start",
  roomShown: (await E("T.room()"))?.shown ?? false,
  cards: await E("T.cards().length"),
  bookmarkInsideLink: await E("T.cards().map(c => !!T.mark(c)?.closest('a'))"),
  buttonInsideButton: await E("T.cards().map(c => !!T.mark(c)?.parentElement.closest('button'))"),
});
for (let i = 0; i < 3; i++)
  for (const where of ["beside", "picture"]) {
    await fresh();
    const at = (await E(`T.empty(T.cards()[${i}])`))[where];
    if (!at) {
      log.push({ step: `click ${where} card ${i + 1}`, at: null, ok: null });
      continue;
    }
    const before = await E(`T.state(T.cards()[${i}])`);
    await mouse(...at);
    await E(helpers);
    const room = await E("T.room()");
    if (i === 1) await shot(`2-open-${where}`);
    log.push({ step: `click ${where} card ${i + 1}`, at, room, ok: !!room?.shown && room.text.includes(names[i]) });
    if (i === 1 && where === "beside") {
      const back = await E(
        `(() => { const a = [...document.querySelectorAll("#room a, #room button")].find(x => /back|all rooms|list/i.test(x.textContent + (x.ariaLabel ?? ""))); if (!a) return null; const r = a.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`,
      );
      if (back) {
        await mouse(...back);
        await E(helpers);
        await shot("3-back");
      }
      log.push({
        step: "back to the list",
        ok: back
          ? !(await E("T.room()"))?.shown &&
            (await E("document.querySelector('#p1').getBoundingClientRect().height > 50")) &&
            before === (await E(`T.state(T.cards()[1])`))
          : false,
      });
    }
  }
await fresh();
{
  const pos = await E(
      `(() => { const r = T.mark(T.cards()[0]).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`,
    ),
    a = await E("T.cards().map(T.state)");
  await mouse(...pos);
  const b = await E("T.cards().map(T.state)"),
    room = await E("T.room()");
  await shot("4-bookmark");
  log.push({
    step: "click bookmark card 1",
    changed: a.map((x, i) => x !== b[i]),
    ok: a[0] !== b[0] && a[1] === b[1] && a[2] === b[2] && !room?.shown,
  });
  await mouse(...pos);
  const c = await E("T.cards().map(T.state)");
  await shot("5-bookmark-off");
  log.push({ step: "click bookmark card 1 again", ok: a.every((x, i) => x === c[i]) && !(await E("T.room()"))?.shown });
}
for (const what of ["room", "bookmark"]) {
  await fresh();
  const seen = [];
  let ok = false;
  for (let i = 0; i < 14 && !ok; i++) {
    await press("Tab", "Tab", 9);
    const f = await E(
      `(() => { const e = document.activeElement, c = T.cards(), k = c.findIndex(x => x.contains(e)); return { card: k, mark: k > -1 && (T.mark(c[k]) === e || T.mark(c[k])?.contains(e)), tag: e.tagName, name: (e.ariaLabel || e.textContent).trim().slice(0, 50) }; })()`,
    );
    seen.push(`${f.tag} ${f.name}`);
    if (f.card === 0 && f.mark === (what === "bookmark")) {
      await shot(`6-focus-${what}`);
      const a = await E("T.state(T.cards()[0])");
      await press("Enter", "Enter", 13, "\r");
      await wait(900);
      await E(helpers);
      const room = await E("T.room()");
      ok =
        what === "room"
          ? !!room?.shown && room.text.includes(names[0])
          : !room?.shown && a !== (await E("T.state(T.cards()[0])"));
      await shot(`7-enter-${what}`);
      break;
    }
  }
  log.push({ step: `keyboard: ${what} of card 1 with Enter`, order: seen, ok });
}
await p.close();
writeFileSync(`${out}/log.json`, JSON.stringify(log, null, 1));
for (const l of log)
  console.log(l.ok === undefined ? "    " : l.ok ? "yes" : "NO ", l.step, l.ok ? "" : JSON.stringify(l).slice(0, 300));
