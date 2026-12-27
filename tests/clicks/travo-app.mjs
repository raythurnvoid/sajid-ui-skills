// Click and swipe proof for test travo-app. Written before the build. node tests/clicks/travo-app.mjs tests/examples/designs/travo-app.html <out folder>
// 1. starts at 5 days  2. plus makes 6  3. minus makes 5  4. minus makes 4  5. the heart likes  6. a second click takes it back  7. a swipe to the left brings the next card  8. a swipe to the right brings the first card back
import { writeFileSync, mkdirSync } from "node:fs";
import { open } from "./browser.mjs";
const [page, out] = process.argv.slice(2),
  wait = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(out, { recursive: true });
const p = await open("light"),
  log = [],
  E = (x) => p.eval(x);
await p.size(1440, 900);
let n = 0;
const shot = async (name) => {
  const { data } = await p.send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${out}/${++n}-${name}.png`, Buffer.from(data, "base64"));
};
const add = (step, ok, more) => {
  log.push({ step, ok: !!ok, ...more });
  console.log(ok ? "yes" : "NO ", step, JSON.stringify(more).slice(0, 300));
};
const helpers = `window.T={vis:e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!=='hidden'&&s.display!=='none'},nm:e=>((e.getAttribute('aria-label')||'')+' '+(e.innerText||e.value||'')+' '+(e.title||'')).replace(/\\s+/g,' ').trim(),
 top(e){const r=e.getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return!!t&&(e.contains(t)||t.contains(e))},
 btns:id=>[...document.querySelectorAll('#'+id+' button,#'+id+' [role=button],#'+id+' input[type=checkbox],#'+id+' label')].filter(T.vis),
 pick(id,re){const l=T.btns(id).filter(b=>re.test(T.nm(b)));for(const b of l){b.scrollIntoView({block:'center',behavior:'instant'});if(T.top(b))return b}return l[0]},
 days(){const f=[...document.querySelectorAll('#p2 input[type=number],#p2 [role=spinbutton]')].filter(T.vis)[0];if(f)return Number(f.value??f.getAttribute('aria-valuenow'));const b=T.pick('p2',/increase|more|add|plus|\\+/i);let e=b;while(e&&e.id!=='p2'){const m=(e.innerText||'').match(/\\b(\\d{1,2})\\b/);if(m)return Number(m[1]);e=e.parentElement}return null},
 heart(){return T.pick('p1',/like|save|favou?rite|heart|love/i)}, liked(){const b=T.heart();return b&&JSON.stringify([b.getAttribute('aria-pressed'),b.getAttribute('aria-label'),b.checked,...[...b.querySelectorAll('svg,path,use')].map(x=>getComputedStyle(x).fill),getComputedStyle(b).color])},
 mount(){const all=[...document.querySelectorAll('#p1 *')].filter(e=>T.vis(e)&&!e.closest('[inert],[aria-hidden=true]')&&/Northern Mountain/.test(e.textContent)&&e.getBoundingClientRect().height>150&&e.getBoundingClientRect().height<450);return all.sort((a,b)=>a.getBoundingClientRect().height*a.getBoundingClientRect().width-b.getBoundingClientRect().height*b.getBoundingClientRect().width).find(T.top)??null}};1`;
const start = async () => {
  await p.go(page);
  await wait(600);
  await E(helpers);
};
const click = async (what) => {
  const at = await E(
    `(()=>{const e=${what};if(!e)return null;const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()`,
  );
  if (!at) return false;
  for (const type of ["mouseMoved", "mousePressed", "mouseReleased"])
    await p.send("Input.dispatchMouseEvent", {
      type,
      x: at[0],
      y: at[1],
      button: type === "mouseMoved" ? "none" : "left",
      clickCount: type === "mouseMoved" ? 0 : 1,
    });
  await p.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 2, y: 2 });
  await wait(700);
  return true;
};
await start();
{
  await E("document.getElementById('p2').scrollIntoView({block:'center',behavior:'instant'})");
  const a = await E("T.days()");
  await shot("days-start");
  add("the counter starts at 5 days", a === 5, { days: a });
  await click("T.pick('p2',/increase|more|add|plus|\\\\+/i)");
  const b = await E("T.days()");
  await shot("days-plus");
  add("plus makes 6 days", b === 6, { days: b });
  await click("T.pick('p2',/decrease|fewer|less|remove|minus|^[-−–]$/i)");
  const c = await E("T.days()");
  await shot("days-minus");
  add("minus makes 5 days", c === 5 && b === 6, { days: c });
  await click("T.pick('p2',/decrease|fewer|less|remove|minus|^[-−–]$/i)");
  const d = await E("T.days()");
  await shot("days-minus-again");
  add("minus again makes 4 days", d === 4, { days: d });
}
await start();
{
  await E("document.getElementById('p1').scrollIntoView({block:'center',behavior:'instant'})");
  const a = await E("T.liked()");
  await shot("like-start");
  await click("T.heart()");
  const b = await E("T.liked()");
  await shot("like");
  add("a click on the heart likes the place", a && b !== a, { a, b });
  await click("T.heart()");
  const c = await E("T.liked()");
  await shot("like-back");
  add("a second click takes the like back", b !== a && c === a, { c });
}
await start();
{
  await E("document.getElementById('p1').scrollIntoView({block:'center',behavior:'instant'})");
  const place =
      "(()=>{const e=T.mount();if(!e)return null;const r=e.getBoundingClientRect();return[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]})()",
    a = await E(place);
  await shot("swipe-start");
  if (!a) add("the large card is found", false, {});
  else {
    const pos =
      "(()=>{const e=window.__card;const r=e.getBoundingClientRect();return[Math.round(r.x),getComputedStyle(e).opacity,e.isConnected]})()";
    await E("window.__card=T.mount();1");
    const x = a[0] + a[2] / 2,
      y = a[1] + a[3] / 2,
      dist = Math.round(a[2] * 0.7);
    // a finger first. If that does nothing, a drag with the mouse, and the log says so
    const finger = async (d) => {
      await p.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: x - d / 2, y }] });
      for (let i = 1; i <= 12; i++) {
        await wait(16);
        await p.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [{ x: x - d / 2 + (d * i) / 12, y }],
        });
      }
      await p.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await still();
    };
    const drag = async (d) => {
      const m = (type, px) =>
        p.send("Input.dispatchMouseEvent", {
          type,
          x: px,
          y,
          button: "left",
          buttons: type === "mouseReleased" ? 0 : 1,
          clickCount: 1,
        });
      await m("mousePressed", x - d / 2);
      for (let i = 1; i <= 12; i++) {
        await wait(16);
        await m("mouseMoved", x - d / 2 + (d * i) / 12);
      }
      await m("mouseReleased", x + d / 2);
      await still();
    };
    // wait until the card stands still for half a second, at most 6 seconds
    // After a simulated finger the browser can rest for about 2 seconds before it snaps. So the card must stand still for 3 seconds, at most 12 seconds. trace = [ms after the finger is up, x]
    let trace = [],
      settled = false;
    const still = async () => {
      const t0 = Date.now();
      let last = "",
        since = t0;
      trace = [];
      settled = false;
      while (Date.now() - t0 < 12000) {
        await wait(150);
        const at = await E(pos),
          now = JSON.stringify(at),
          t = Date.now();
        if (now !== last) {
          trace.push([t - t0, at[0]]);
          since = t;
          last = now;
        }
        if (t - since >= 3000) {
          settled = true;
          break;
        }
      }
    };
    const away = (p0, p1) => Math.abs(p1[0] - p0[0]) > a[2] / 3 || p1[1] !== p0[1] || !p1[2];
    await p.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
    await start();
    await E(
      "document.getElementById('p1').scrollIntoView({block:'center',behavior:'instant'});window.__card=T.mount();1",
    );
    let how = "finger",
      move = finger;
    const p0 = await E(pos);
    await move(-dist);
    let p1 = await E(pos);
    if (!away(p0, p1)) {
      how = "mouse";
      move = drag;
      await move(-dist);
      p1 = await E(pos);
    }
    await shot("swipe-left");
    add("a swipe to the left moves the card away and the next one comes", away(p0, p1), {
      how,
      p0,
      p1,
      settled,
      trace,
    });
    await move(dist);
    const p2 = await E(pos);
    await shot("swipe-right");
    add("a swipe to the right brings the first card back", Math.abs(p2[0] - p0[0]) < 12 && p1[0] !== p0[0], {
      how,
      p2,
      settled,
      trace,
    });
  }
}
log.unshift({
  page: (await import("node:crypto"))
    .createHash("sha256")
    .update((await import("node:fs")).readFileSync(page.startsWith("file:") ? new URL(page) : page))
    .digest("hex"),
  at: new Date().toISOString(),
});
await p.close();
writeFileSync(`${out}/log.json`, JSON.stringify(log, null, 1));
