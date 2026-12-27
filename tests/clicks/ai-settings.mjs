// Click proof for test ai-settings. Written before the build. node tests/clicks/ai-settings.mjs tests/examples/designs/ai-settings.html <out folder>
// 1. toggle  2. slider moves the number  3. number moves the slider  4. first dropdown  5. Reset brings back all first values
// 6. Apply says that it is saved  7. model choice  8. GitHub can be connected and only its row changes  9. options of a connected app open and close
import { writeFileSync, mkdirSync } from "node:fs";
import { open } from "./browser.mjs";
import { state, diff } from "./state.mjs";
const [page, out] = process.argv.slice(2),
  wait = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(out, { recursive: true });
const p = await open("dark"),
  log = [];
await p.size(1280, 800);
let n = 0;
const E = (x) => p.eval(x),
  S = (id) => E(state(id)),
  shot = async (name) => {
    const { data } = await p.send("Page.captureScreenshot", { format: "png" });
    writeFileSync(`${out}/${++n}-${name}.png`, Buffer.from(data, "base64"));
  };
const key = async (k, code, vk, text) => {
  await p.send("Input.dispatchKeyEvent", { type: "keyDown", key: k, code, windowsVirtualKeyCode: vk, text });
  await p.send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code, windowsVirtualKeyCode: vk });
  await wait(60);
};
const click = async (what) => {
  const at = await E(
    `(()=>{const e=${what};if(!e)return null;let r=e.getBoundingClientRect();if(r.width<2||r.height<2){const l=e.labels?.[0]??e.closest('label')??e.parentElement;r=l.getBoundingClientRect()}if(r.top<0||r.bottom>innerHeight){e.scrollIntoView({block:'center',behavior:'instant'});r=e.getBoundingClientRect()}return[r.x+r.width/2,r.y+r.height/2]})()`,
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
  await wait(700);
  return true;
};
const helpers = `window.T={vis:e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!=='hidden'&&s.display!=='none'},
 row(root,t,need){const all=[...document.querySelector(root).querySelectorAll('*')].filter(e=>e.textContent.includes(t));let e=all.at(-1);while(e&&!e.querySelector(need)&&e.parentElement&&e.id!==root.slice(1))e=e.parentElement;return e},
 toggle:()=>document.querySelector('#p1 [role=switch],#p1 input[type=checkbox]'), on(){const t=T.toggle();return t.getAttribute('aria-checked')??String(t.checked)},
 slider:()=>document.querySelector('#p1 input[type=range],#p1 [role=slider]'), sv(){const s=T.slider();return Number(s.value??s.getAttribute('aria-valuenow'))},
 num(){const r=T.row('#p1','And a Slider','input:not([type=range]):not([type=checkbox]):not([type=hidden])');return r?.querySelector('input:not([type=range]):not([type=checkbox]):not([type=hidden])')},
 drop(){const r=T.row('#p1','The first dropdown','select,button,[role=combobox]');return r.querySelector('select')??r.querySelector('[role=combobox],button')}, dv(){const d=T.drop();return d.tagName==='SELECT'?d.selectedOptions[0].text:d.innerText.trim()},
 btn(root,re){return[...document.querySelectorAll(root+' button,'+root+' a,'+root+' [role=button],'+root+' input[type=reset],'+root+' input[type=submit]')].filter(T.vis).find(b=>re.test((b.getAttribute('aria-label')||'')+' '+(b.innerText||b.value||'')))},
 app(t){const all=[...document.querySelector('#p3').querySelectorAll('*')].filter(e=>T.vis(e)&&e.textContent.includes(t));let e=all.at(-1);const other=['Drive','Email','GitHub'].filter(x=>x!==t);while(e.parentElement&&e.parentElement.id!=='p3'&&!other.some(o=>e.parentElement.textContent.includes(o)))e=e.parentElement;return e},
 values(){return JSON.stringify([T.dv(),...[...document.querySelectorAll('#p1 input,#p1 select')].map(i=>i.type==='checkbox'?i.checked:i.value),T.on(),T.sv()])}};1`;
const start = async () => {
    await p.go(page);
    await wait(500);
    await E(helpers);
  },
  add = (step, ok, more) => {
    log.push({ step, ok: !!ok, ...more });
    console.log(ok ? "yes" : "NO ", step, ok ? "" : JSON.stringify(more).slice(0, 400));
  };
await start();
await shot("start");
const first = await E("T.values()");
add(
  "first values are the ones of the brief",
  ["All", "67", "Strict", "Yes", "53", "GTA VI"].every((t) => first.includes(t) || false) ||
    (await E(
      "['All','Strict','Yes','GTA VI'].every(t=>document.querySelector('#p1').innerText.includes(t)||[...document.querySelectorAll('#p1 select')].some(s=>s.selectedOptions[0].text===t))&&[...document.querySelectorAll('#p1 input')].some(i=>i.value==='67')&&T.sv()===53",
    )),
  { first },
);
add("the toggle is on at the start", (await E("T.on()")) === "true", { on: await E("T.on()") });
{
  const a = await E("T.on()");
  await click("T.toggle()");
  const b = await E("T.on()");
  await shot("toggle");
  add("a click on the toggle changes it", a !== b, { a, b });
}
{
  await E("T.slider().focus()");
  for (let i = 0; i < 6; i++) await key("ArrowRight", "ArrowRight", 39);
  await wait(200);
  const v = await E("[T.sv(), T.num()?.value]");
  await shot("slider-key");
  add("the slider moves and the number follows", v[0] > 53 && Number(v[1]) === v[0], { slider: v[0], number: v[1] });
}
{
  const has = await click("T.num()");
  await E("T.num()?.select()");
  if (has) {
    for (const c of "80") await p.send("Input.insertText", { text: c });
    await key("Tab", "Tab", 9);
    await wait(300);
  }
  const v = await E("[T.sv(), T.num()?.value]");
  await shot("number-typed");
  add("a typed number moves the slider", v[0] === 80 && v[1] === "80", { slider: v[0], number: v[1] });
}
{
  await click("T.num()");
  await E("T.num()?.select()");
  for (const c of "150") await p.send("Input.insertText", { text: c });
  await key("Tab", "Tab", 9);
  await wait(300);
  const v = await E("[T.sv(), T.num()?.value]");
  add("a number that is too big does not break the pair", Number(v[1]) === v[0], { slider: v[0], number: v[1] });
}
{
  const a = await E("T.dv()");
  if (await E("T.drop().tagName==='SELECT'")) {
    await E("T.drop().focus()");
    await key("ArrowDown", "ArrowDown", 40);
  } else {
    await click("T.drop()");
    await shot("dropdown-open");
    await click(
      "[...document.querySelectorAll('[role=option],[role=menuitemradio],[role=menuitem]')].filter(T.vis).find(o=>o.getAttribute('aria-selected')!=='true'&&o.getAttribute('aria-checked')!=='true')",
    );
  }
  await wait(200);
  const b = await E("T.dv()");
  await shot("dropdown");
  add("another choice in the first dropdown", a !== b, { a, b });
}
{
  const before = await E("T.values()");
  const did = await click("T.btn('#p1',/reset/i)");
  let how = "one click";
  if ((await E("T.values()")) !== first) {
    const c = await E("!!T.btn('body',/^\\\\s*(yes|reset|confirm)/i)");
    if (c && (await click("T.btn('dialog,[role=dialog],[role=alertdialog]',/reset|yes|confirm/i)")))
      how = "with a question first";
  }
  const v = await E("T.values()");
  await shot("reset");
  add("Reset brings back all first values", did && v === first && before !== first, { before, after: v, how });
}
await start();
{
  await click("T.toggle()");
  const a = await S("no such id");
  await E(
    "window.__new=[];new MutationObserver(l=>l.forEach(m=>{for(const n of [...m.addedNodes,m.target]){const t=(n.nodeType===3?n.data:n.innerText||'').replace(/\\\\s+/g,' ').trim();if(t&&t.length<160)__new.push(t)}})).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','hidden','open','aria-hidden']});1",
  ); /* keeps short messages that go away again */
  const did = await click("T.btn('#p1',/apply/i)");
  await shot("apply");
  await wait(1300);
  const b = await S("no such id"),
    d = diff(a, b),
    said = await E("[...new Set(__new)].slice(0,12)");
  await shot("apply-later");
  const says = /saved|applied|up to date|updated|done/i;
  add(
    "Apply says that the settings are saved",
    did && (says.test(d.filter((x) => /new text|aria/.test(x)).join(" ")) || said.some((t) => says.test(t))),
    { seen: d, said },
  );
  const c = await E("T.on()");
  add("Apply keeps the changed toggle", c !== JSON.parse(first).at(-2), { toggle: c });
}
{
  const a = await S("p2");
  await click(
    "[...document.querySelectorAll('#p2 label,#p2 button,#p2 [role=radio],#p2 li,#p2 article')].filter(T.vis).find(e=>e.textContent.includes('Fastest'))",
  );
  const d = diff(a, await S("p2"));
  await shot("model");
  add(
    "a click picks another model",
    d.some((x) => /(checked|pressed|selected) false to true/.test(x)),
    { seen: d.slice(0, 6) },
  );
}
await start();
{
  const row = (t) => E(`T.app(${JSON.stringify(t)}).innerText.replace(/\\s+/g,' ').trim()`),
    a = [await row("Drive"), await row("Email"), await row("GitHub")];
  add(
    "GitHub says at the start that it is not connected",
    /disconnected|not connected/i.test(a[2]) && /connected/i.test(a[0]) && !/disconnected|not connected/i.test(a[0]),
    { a },
  );
  add(
    "Email says at the start that it is connected",
    /connected/i.test(a[1]) && !/disconnected|not connected/i.test(a[1]),
    { email: a[1] },
  );
  const did = await click(
    "[...T.app('GitHub').querySelectorAll('button,a,[role=button],[role=switch],input')].find(b=>/connect/i.test((b.getAttribute('aria-label')||'')+' '+(b.innerText||''))&&T.vis(b))??[...T.app('GitHub').querySelectorAll('button,[role=switch],input')].find(T.vis)",
  );
  await shot("github-click");
  let how = "one click";
  await wait(2200);
  if (
    (await E("!!document.querySelector('dialog[open],[role=dialog]')")) &&
    (await click("T.btn('dialog[open],[role=dialog]',/connect|allow|continue/i)"))
  ) {
    how = "with a window in between";
    await wait(2200);
  }
  await E(helpers);
  const b = [await row("Drive"), await row("Email"), await row("GitHub")];
  await shot("github-connected");
  add(
    "GitHub can be connected and only its row changes",
    did && /connected/i.test(b[2]) && !/disconnected|not connected/i.test(b[2]) && a[0] === b[0] && a[1] === b[1],
    { b, how },
  );
}
await start();
{
  const a = await S("no such id"),
    did = await click(
      "[...T.app('Drive').querySelectorAll('button,summary,[role=button],[aria-haspopup]')].find(T.vis)",
    );
  const b = await S("no such id"),
    d = diff(a, b);
  await shot("options-open");
  add(
    "the options of a connected app open",
    did && d.some((x) => /expanded false to true|open false to true|opens over the page|new text/.test(x)),
    { seen: d.filter((x) => !x.startsWith("look")) },
  );
  await key("Escape", "Escape", 27);
  await wait(600);
  const c = diff(a, await S("no such id")).filter((x) => !x.startsWith("look") && !/focus/.test(x));
  await shot("options-closed");
  add("Escape closes the options", !c.length, { left: c });
}
await p.close();
writeFileSync(`${out}/log.json`, JSON.stringify(log, null, 1));
