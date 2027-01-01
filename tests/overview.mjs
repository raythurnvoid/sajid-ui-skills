// Makes the overview of one skill version: README.md for GitHub and overview.html for offline use.
// node tests/overview.mjs <folder with data.mjs and pictures/> [--local <file.html> [--frames <address of a folder>] [--link <address>=<text>] [--other <version>=<address>]]
// --local writes only a copy for your own computer. --frames shows frames from the videos in that copy, --link adds a link at its end,
// --other is the address of another version's page there. --link and --other can stand there more than once.
// From V29 on it writes nothing when a test does not show exactly one page by each of the two models.
// From V30 on the list in .agents/skills/ui-design-evals/references/screens.md says which screens a test has, in which order and with which request.
// Then data.mjs has only the texts of each screen, and every model also needs its own older page: <id>-older, <id>, <id>-astra-older, <id>-astra.
// On a computer these tests always have two columns, old at the left and new at the right. A click makes a picture larger.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [dir, ...args] = process.argv.slice(2);
if (!dir) { console.log("Usage: node tests/overview.mjs <folder> [--local <file.html> [--frames <address>] [--link <address>=<text>] [--other <version>=<address>]]"); process.exit(1); }
const option = (name) => args[args.indexOf(name) + 1 || args.length], local = option("--local"), frames = local && option("--frames");
const pairs = (name) => args.flatMap((a, i) => (args[i - 1] === name ? [a.split("=")] : [])), links = pairs("--link"), near = Object.fromEntries(pairs("--other"));
const d = (await import(pathToFileURL(resolve(dir, "data.mjs")).href)).default;
const FULL = !["V28", "V29"].includes(d.version), missing = []; // V28 and V29 are older and showed only some screens
if (FULL) {
  const file = readFileSync(join(import.meta.dirname, "../.agents/skills/ui-design-evals/references/screens.md"), "utf8").replace(/\r/g, "");
  const was = new Map([...file.matchAll(/^### `(.+?)`, until V(\d+)\n\n```text\n([^]+?)\n```/gm)].filter((m) => +d.version.slice(1) <= +m[2]).map((m) => [m[1], m[3]])); // an older overview keeps the request its pages were built with
  const list = file.split(/^## (?=\d+\. )/m).slice(1).map((t) => ({ name: t.match(/^\d+\. (.+)/)[1], id: t.match(/Id: `(.+?)`/)[1], video: { at: t.match(/\[(\d+:\d+)\]/)[1], url: t.match(/\]\((https:.+?)\)/)[1] }, request: t.match(/```text\n([^]+?)\n```/)[1] })).map((s) => ({ ...s, request: was.get(s.id) ?? s.request }));
  const own = new Map(d.screens.map((s) => [s.id, s]));
  missing.push(...list.filter((s) => !own.has(s.id)).map((s) => `screen is missing: ${s.id}, ${s.name}`), ...d.screens.filter((s) => !list.some((l) => l.id === s.id)).map((s) => `screen is not in the list: ${s.id}`));
  d.screens = list.filter((s) => own.has(s.id)).map((s) => ({ ...own.get(s.id), ...s, each: true, also: [[`${s.id}-astra`, "Now", "GPT-6.3 Astra"]] }));
}

// One test: its pages of this version, one by each model, and the older page or pages. With `each` every model has its own older page.
const MODELS = ["Claude Opus 5.6", "GPT-6.3 Astra"], ONE_MODEL = ["V28"]; // V28 is older and was tested with one model only
const pages = (s) => [[s.id, "Now", s.by ?? d.model], ...(s.also ?? [])].map(([name, when, model]) => ({ name, when, model }));
const olders = (s) => (s.each ? pages(s).map((p) => ({ name: `${p.name}-older`, model: p.model })) : [{ name: `${s.id}-older`, model: d.model }]);
// A wide page is too small to read on a phone. There the open part shows the phone picture of the same page instead: `<name>-phone`.
const swap = (s) => s.wide && !ONE_MODEL.includes(d.version);
const others = (s) => [...(s.parts ?? []), ...(s.more ?? []), ...(s.phones ?? [])].map(([name]) => name);
const lost = (s, name) => { const now = pages(s).find((p) => p.name === name), old = FULL && olders(s).find((p) => p.name === name); return now ? `no ${d.version} page by ${now.model}, picture ${name}` : old ? `no older page by ${old.model}, picture ${name}` : `picture is missing: ${name}`; };
if (!ONE_MODEL.includes(d.version)) {
  const faults = d.screens.flatMap((s) => {
    const phones = [...pages(s), ...(swap(s) ? olders(s) : [])].map((p) => `${p.name}-phone`), shown = new Set([...pages(s), ...olders(s)].map((p) => p.name).concat(phones)), seen = new Map();
    for (const name of shown) try { const bytes = readFileSync(join(dir, "pictures", `${name}.webp`), "base64"); seen.set(bytes, [...(seen.get(bytes) ?? []), name]); } catch { seen.set(name, [name, "no file"]); }
    return [
      ...MODELS.map((m) => [m, pages(s).filter((p) => p.model === m)]).filter(([, own]) => own.length !== 1).map(([m, own]) => (own.length ? `${own.length} pages by ${m}: ${own.map((p) => p.name).join(", ")}` : `no page by ${m}`)),
      ...pages(s).filter((p) => !MODELS.includes(p.model)).map((p) => `page by another model: ${p.name}`),
      ...others(s).filter((name) => !shown.has(name)).map((name) => `extra picture: ${name}`),
      ...[...seen.values()].filter((names) => names.length > 1).map((names) => (names[1] === "no file" ? lost(s, names[0]) : `same picture twice: ${names.join(", ")}`)),
    ].map((fault) => `${s.id}: ${fault}`);
  });
  faults.unshift(...missing);
  const sentences = (t) => t.split(/[.!?]”?(?:\s|$)/).filter(Boolean).length;
  if (FULL) faults.push(...d.screens.filter((s) => sentences(s.result ?? "") > 4).map((s) => `${s.id}: the result has more than 4 sentences`));
  if (FULL) faults.push(...d.screens.flatMap((s) => ["older", "checks", "label", "result", "sajid"].filter((k) => !s[k]).map((k) => `${s.id}: no text for "${k}"`)));
  const known = d.screens.flatMap((s) => [...pages(s).flatMap((p) => [p.name, `${p.name}-phone`]), ...olders(s).flatMap((p) => (swap(s) ? [p.name, `${p.name}-phone`] : [p.name])), ...others(s)]);
  faults.push(...readdirSync(join(dir, "pictures")).map((f) => f.replace(".webp", "")).filter((f) => !known.includes(f)).map((f) => `picture that no test shows: ${f}`));
  if (faults.length) { console.error(`${d.version} is not finished. Nothing was written.\n${faults.map((x) => `- ${x}`).join("\n")}`); process.exit(1); }
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const names = { Better: "better", Weak: "partly worse", Same: "about the same", Asked: "as asked", Almost: "as asked, except for one thing" };
const count = (l) => d.screens.filter((s) => s.label === l).length;
const scored = d.screens.some((s) => s.scores);
const intro = !scored ? d.intro : `${d.intro} ${d.model} also scored the pages: ${[["Better", "better"], ["Same", "about the same"], ["Weak", "partly worse"]].map(([l, t]) => `${count(l)} ${count(l) === 1 ? "is" : "are"} ${t}`).join(", ")}.`;
const unchecked = (v) => d.noLook?.includes(v), by = (v, model = d.model) => `skill ${v} · built by ${model}`;
// The pictures of a test in their order. They show the whole page and differ only in the empty space that was cut.
// `each`: one row for each model, older page first. All tests from V30 on have it, and there `wide` only chooses the phone pictures.
// Only in V28 and V29: `wide` stands one under the other, `three` are three small ones side by side.
const layout = (s) => (s.each ? "" : s.wide ? " wide" : s.three ? " three" : "");
const open = (s) => { const old = olders(s).map((p) => ({ ...p, when: "Before", v: s.older })), now = pages(s).map((p) => ({ ...p, v: d.version })); return s.each ? now.flatMap((p, i) => [old[i], p]) : [...old, ...now]; };
// Width of a WebP file in pixels. All pictures of a test have the same number of pixels for one pixel of the page, so their widths give them the same scale.
const width = (name) => { const b = readFileSync(join(dir, "pictures", `${name}.webp`)); return b.toString("latin1", 12, 16) === "VP8X" ? b.readUIntLE(24, 3) + 1 : b.readUInt16LE(26) & 0x3fff; };
const share = (s, name) => width(name) / Math.max(...open(s).map((p) => width(p.name)));
const extra = (s) => [...(s.more ?? []), ...pages(s).map((p) => [`${p.name}-phone`, !ONE_MODEL.includes(d.version) ? `${d.version} by ${p.model}, on a phone` : s.more ? `${d.version}, first build, on a phone` : `${d.version} on a phone`])];
const title = (s) => names[s.label] ?? s.label;
const closed = scored ? "Scores, phone picture and notes" : "Phone pictures and notes";
const scale = (s) => !s.scores ? "" : ["Points show the distance from Sajid’s design: 0 is best, 21 is worst.", s.scores.some(([, b]) => b.includes("checks")) && "For checks, 9 of 9 is best."].filter(Boolean).join(" ");
const asked = (s) => [...(s.before ? [["The old request", s.before]] : []), [s.before ? "The new request" : "The request", s.request]];
const watch = (s) => `<a href="${s.video.url}">Watch it in the video at&nbsp;${s.video.at}</a>`;

const phone = (s, src, img) => (swap(s) ? `<picture><source media="(max-width: 760px)" srcset="${src}">${img}</picture>` : img);

/* GitHub page */
const pic = (name, alt, width) => `<img src="pictures/${name}.webp" width="${width}" alt="${esc(alt)}">`;
const more = (title, body) => `<details>\n<summary>${title}</summary>\n\n${body}\n\n</details>`;
// Two small tables: side by side on a wide screen, one under the other on a phone. The second line of the label is empty on the new page, so both pictures start at the same height.
const second = (s, v) => (!s.each || !unchecked(s.older) ? "" : `<br>${unchecked(v) ? "The AI did not check this page" : "&nbsp;"}`);
const half = (s, { name, when, v, model }, i) => `<table align="left"><tr><td><b>${when}:</b> ${by(v, model)}${second(s, v)}<br><a href="pictures/${name}.webp">${phone(s, `pictures/${name}-phone.webp`, pic(name, `${s.name}. ${when}: ${by(v, model)}`, Math.round((layout(s) === " wide" ? 940 : 460) * share(s, name))))}</a></td></tr></table>${layout(s) === " wide" || (s.each ? i % 2 : !i && olders(s).length + pages(s).length > 2) ? `\n<br clear="all">` : ""}`;
const sajidLine = (s) => `**Sajid’s design:** ${s.sajid} ${watch(s)}.`;
const test = (s, i) => `## ${i + 1}. ${s.name}

${s.checks}
${s.changed ? `\n**What changed in the request:** ${s.changed}\n` : ""}
${asked(s).map(([name, text]) => `**${name}:** ${esc(text).replace(/\n/g, "<br>")}`).join("\n\n")}

${FULL ? `${sajidLine(s)}\n\n` : ""}${open(s).map((p, i) => half(s, p, i)).join("\n")}
<br clear="all">
${s.note ? `\n${s.note}\n` : ""}
**Result: ${title(s)}.** ${s.result}

${FULL ? "" : `${sajidLine(s)}\n`}
${more(closed, [
  ...(s.scores ? [`${scale(s)}<br>${s.scores.map(([a, b]) => `${a}: ${b}`).join("<br>")}`] : []),
  ...(s.notes ?? []),
  ...extra(s).map(([p, label]) => `<b>${label}</b><br>${pic(p, `${s.name}. ${label}`, p.includes("-phone") ? 200 : 460)}`),
].map((p) => `<p>${p}</p>`).join("\n"))}
`;
const md = `<!-- Made by tests/overview.mjs from data.mjs. Change the text there. -->

# ${d.title}

${intro}

${FULL ? "Click a picture to make it larger.\n\n" : ""}${d.others.map((o) => `[${o.text}](../${o.version}/README.md)`).join(" · ")}

${d.screens.map(test).join("\n")}
## More about the tests

${d.end.map((q) => more(q.q, [q.text?.join("\n\n"), q.list?.map((a) => `- ${a}`).join("\n"), q.facts?.map(([a, b]) => `- **${a}:** ${b}`).join("\n"), q.table && `| Builds | |\n|---|---|\n${q.table.map(([a, b]) => `| ${a} | ${b} |`).join("\n")}`].filter(Boolean).join("\n\n"))).join("\n\n")}

## ${d.install.title}

${d.install.text}

[Open the folder](../../skills/ui-design) · [How to install](../../README.md#install) · [Download it as a ZIP](${d.install.zip})

This page also works offline: download [overview.html](overview.html) and open it in a browser.
`;

/* Offline page */
const data = (name) => `data:image/webp;base64,${readFileSync(join(dir, "pictures", `${name}.webp`)).toString("base64")}`;
const shot = (src, label, group, kind = "", part = 1, img = `<img src="${src}" alt="">`) => `<button class="shot ${kind}"${part < 0.995 ? ` style="width:${(part * 100).toFixed(1)}%"` : ""} data-group="${group}" data-label="${esc(label)}" aria-label="Enlarge: ${esc(label)}">${img}</button>`;
const facts = (items) => `<dl>\n${items.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("\n")}\n</dl>`;
const side = (s, { name, when, v, model }) => `<figure><figcaption><b>${when}:</b> ${by(v, model)}${unchecked(v) ? " · the AI did not check this page" : ""}</figcaption>${shot(swap(s) ? "" : data(name), `${when}: skill ${v}, ${model}`, s.id, swap(s) ? "swap" : "", share(s, name), swap(s) ? phone(s, data(`${name}-phone`), `<img id="${s.id}-${name}" src="${data(name)}" alt="">`) : undefined)}</figure>`;
const target = (s) => `<div class="sajid"><h3>Sajid’s design, the target</h3><p>${s.sajid} ${watch(s)}.</p>${frames ? shot(`${frames}/${s.id}.webp`, "Sajid’s design, the target", s.id, "frame") : ""}</div>`;
// One older page and two new ones in two columns: Sajid’s design fills the place beside the older page.
const beside = (s) => !s.wide && !s.three && open(s).length === 3;
const section = (s, i) => `<section class="test" id="${s.id}">
<div class="ask">
<div><h2>${i + 1}. ${s.name}</h2><p class="checks">${s.checks}</p>${s.changed ? `<p class="changed"><b>What changed in the request:</b> ${s.changed}</p>` : ""}</div>
<div>${asked(s).map(([name, text]) => `<p class="request"><b>${name}:</b> ${esc(text)}</p>`).join("")}</div>
</div>
${FULL ? `${target(s)}\n` : ""}<div class="two${layout(s)}${s.each ? " each" : ""}">
${open(s).map((p, i) => side(s, p) + (beside(s) && !i ? `\n${target(s)}` : "")).join("\n")}
</div>
${s.note ? `<p class="note">${s.note}</p>` : ""}
<div class="two after">
<div class="result"><h3${names[s.label] ? ` class="${s.label}"` : ""}>Result: ${title(s)}</h3><p>${s.result}</p></div>
${FULL || beside(s) ? "" : target(s)}
</div>
<details><summary>${swap(s) ? `<span class="again">${closed}</span><span class="only">Notes</span>` : closed}</summary>
${s.scores ? `<p>${scale(s)}</p>${facts(s.scores)}` : ""}
${(s.notes ?? []).map((n) => `<p>${n}</p>`).join("")}
<div class="extra">${extra(s).map(([p, label]) => `<figure${swap(s) ? ` class="again"` : ""}><figcaption>${label}</figcaption>${shot(swap(s) ? "" : data(p), label, s.id, p.includes("-phone") ? "phone" : "", 1, swap(s) ? `<img data-from="${s.id}-${p.replace("-phone", "")}" alt="">` : undefined)}</figure>`).join("\n")}</div>
</details>
</section>`;
const css = `
:root { color-scheme: light dark; --page: light-dark(#f5f6fa, #15171e); --card: light-dark(#fff, #1f222c); --text: light-dark(#191c26, #eceef5); --quiet: light-dark(#565c6e, #a5abbd); --line: light-dark(#cfd3e0, #363b4a); --link: light-dark(#3650c8, #9db0ff); --good: light-dark(#17703c, #6fd598); --weak: light-dark(#a34708, #f5ad70); }
* { box-sizing: border-box; margin: 0; }
body { background: var(--page); color: var(--text); font: 16px/1.5 system-ui, "Segoe UI", sans-serif; }
main { ${FULL ? "width: min(1664px, 94%); margin: auto; padding: 28px 0 96px" : "max-width: 1364px; margin: auto; padding: 28px 32px 96px"}; }
h1 { font-size: 28px; line-height: 1.2; letter-spacing: -.02em; text-wrap: balance; }
h2 { font-size: 24px; line-height: 1.25; letter-spacing: -.01em; }
h3 { font-size: 18px; line-height: 1.3; margin-bottom: 4px; }
header p { max-width: 120ch; margin-top: 8px; }
a { color: var(--link); text-underline-offset: 3px; }
a:focus-visible, button:focus-visible, summary:focus-visible { outline: 3px solid var(--link); outline-offset: 3px; border-radius: 6px; }
.test { margin-top: 56px; padding-top: 32px; border-top: 2px solid var(--line); }
header + .test { margin-top: 20px; padding-top: 20px; }
.ask { display: grid; grid-template-columns: 1fr 2fr; gap: 24px; margin-bottom: 20px; }
.checks, .note, figcaption { color: var(--quiet); }
.checks { margin-top: 4px; }
.request { white-space: pre-line; }
.request + .request, .changed { margin-top: 12px; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.two.wide { grid-template-columns: 1fr; }
.two.three { grid-template-columns: 1fr 1fr 1fr; }
figcaption { margin-bottom: 8px; }
figcaption b { color: var(--text); }
.shot { display: block; width: 100%; padding: 0; border: 0; border-radius: 12px; overflow: hidden; background: var(--card); box-shadow: 0 0 0 1px var(--line); cursor: zoom-in; }
.shot img { display: block; width: 100%; }
.note { margin-top: 8px; font-size: 14px; }
.after { margin-top: 20px; }
.after p { max-width: 72ch; }
.Better { color: var(--good); }
.Weak { color: var(--weak); }
${FULL ? ".ask + .sajid { margin-bottom: 20px; }\n.each figure { display: grid; grid-row: span 2; grid-template-rows: subgrid; row-gap: 8px; align-items: start; }\n.each figcaption { margin: 0; }\n" : ""}.frame { width: auto; max-width: 100%; margin-top: 12px; }
.frame img { width: auto; max-width: 100%; max-height: 340px; }
details { margin-top: 16px; }
summary { cursor: pointer; width: fit-content; padding: 4px 0; color: var(--link); }
details p, details ul { max-width: 80ch; margin-top: 8px; }
details ul { padding-left: 20px; }
dl { max-width: 80ch; margin-top: 8px; }
dl > div { display: grid; grid-template-columns: 260px 1fr; gap: 0 24px; padding: 6px 0; }
dd { color: var(--quiet); }
.extra { display: flex; flex-wrap: wrap; gap: 20px; margin-top: 16px; }
.extra figure { width: 400px; max-width: 100%; }
.extra .phone { width: 180px; }
.end { margin-top: 56px; padding-top: 32px; border-top: 2px solid var(--line); }
.end details { margin-top: 4px; }
.end .install { margin-top: 40px; }
.end p { max-width: 80ch; margin-top: 8px; }
table { border-collapse: collapse; margin-top: 8px; }
td { padding: 6px 32px 6px 0; border-bottom: 1px solid var(--line); }
td + td { padding-right: 0; text-align: right; font-variant-numeric: tabular-nums; }
tr:last-child td { font-weight: 600; border: 0; }
dialog { width: 100vw; height: 100dvh; max-width: none; max-height: none; border: 0; padding: 0; background: #0b0d12; color: #eceef5; color-scheme: dark; }
dialog[open] { display: grid; grid-template-rows: auto 1fr; }
.bar { display: flex; align-items: start; gap: 8px; padding: 12px 16px; }
.bar button { font: inherit; font-size: 14px; text-align: left; color: #c5cadb; background: none; border: 1px solid transparent; border-radius: 8px; padding: 6px 12px; cursor: pointer; }
.bar button[aria-pressed=true] { color: #fff; background: #262b38; }
.bar .close { margin-left: auto; border-color: #444b5e; color: #fff; }
.view { overflow: auto; display: grid; padding: 0 16px 16px; }
.view img { margin: auto; max-width: 100%; max-height: calc(100dvh - 90px); cursor: zoom-in; }
.view.real img { max-width: none; max-height: none; cursor: zoom-out; }
.tap, .only { display: none; }
@media (max-width: 760px) { header .tap { display: block; color: var(--quiet); } .again { display: none; } .only { display: inline; } .swap { width: 100% !important; } .view img { max-height: none; } main { ${FULL ? "width: auto; " : ""}padding: 20px 16px 64px; } h1 { font-size: 24px; } .ask, .two, .two.three { grid-template-columns: 1fr; } .ask { gap: 12px; } dl > div { grid-template-columns: 1fr; } }
`;
const js = `
const box = document.querySelector("dialog"), tabs = box.querySelector(".tabs"), view = box.querySelector(".view"), big = view.querySelector("img");
// The phone pictures of wide pages are in the file only once, in the open part.
for (const img of document.querySelectorAll("img[data-from]")) img.src = document.getElementById(img.dataset.from).previousElementSibling.srcset;
const small = matchMedia("(max-width: 760px)");
const show = (shot) => { const img = shot.querySelector("img"); big.src = img.currentSrc || img.src; big.alt = shot.dataset.label; view.classList.toggle("real", ${FULL ? "!small.matches || img.naturalWidth > 1200" : "small.matches && img.naturalWidth > 1200"}); for (const t of tabs.children) t.setAttribute("aria-pressed", t.shot === shot); };
for (const shot of document.querySelectorAll(".shot")) shot.onclick = () => {
  tabs.replaceChildren(...[...document.querySelectorAll('.shot[data-group="' + shot.dataset.group + '"]')].filter((s) => !small.matches || !s.closest(".again")).map((s) => { const b = document.createElement("button"); b.textContent = s.dataset.label; b.shot = s; b.onclick = () => show(s); return b; }));
  show(shot); box.showModal(); tabs.querySelector("[aria-pressed=true]").focus();
};
big.onclick = () => view.classList.toggle("real");
box.querySelector(".close").onclick = () => box.close();
box.onkeydown = (e) => { const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!step) return; const all = [...tabs.children], next = all[all.findIndex((t) => t.getAttribute("aria-pressed") === "true") + step]; if (next) { show(next.shot); next.focus(); } };
`;
const html = `<!doctype html>
<!-- Made by tests/overview.mjs from data.mjs. Change the text there. -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${d.title}</title><style>${css}</style></head>
<body><main>
<header><h1>${d.title}</h1><p>${intro}</p><p>${d.others.map((o) => `<a href="${near[o.version] ?? `https://github.com/raythurnvoid/sajid-ui-skills/blob/main/tests/${o.version}/README.md`}">${o.text}</a>`).join(" · ")}</p>${FULL ? `<p class="again">Click a picture to make it larger.</p><p class="tap">Tap a picture to make it larger. The results describe the pages on a computer.</p>` : `<p class="tap">Tap a picture to make it larger.${d.screens.some(swap) ? ` Wide pages are shown here as they look on a phone.` : ""}</p>`}</header>
${d.screens.map(section).join("\n")}
<section class="end">
<h2>More about the tests</h2>
${d.end.map((q) => `<details><summary>${q.q}</summary>${(q.text ?? []).map((p) => `<p>${p}</p>`).join("")}${q.list ? `<ul>${q.list.map((a) => `<li>${a}</li>`).join("")}</ul>` : ""}${q.facts ? facts(q.facts) : ""}${q.table ? `<table>${q.table.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>` : ""}</details>`).join("\n")}
<div class="install"><h3>${d.install.title}</h3>
<p>${d.install.text}</p>
<p><a href="${d.install.folder}">Open the folder</a> · <a href="${d.install.how}">How to install</a> · <a href="${d.install.zip}">Download it as a ZIP</a></p>
${local ? links.map(([to, text]) => `<p><a href="${to}">${text}</a></p>`).join("\n") : ""}</div>
</section>
</main>
<dialog aria-label="Picture"><div class="bar"><div class="tabs"></div><button class="close">Close</button></div><div class="view"><img alt=""></div></dialog>
<script>${js}</script>
</body></html>
`;

if (local) writeFileSync(local, html);
else { writeFileSync(join(dir, "README.md"), md); writeFileSync(join(dir, "overview.html"), html); }
console.log(`${local ?? dir}: ${d.screens.length} tests, HTML ${(Buffer.byteLength(html) / 1e6).toFixed(2)} MB`);
