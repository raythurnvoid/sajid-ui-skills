// Makes the overview of one skill version: README.md for GitHub and overview.html for offline use.
// node tests/overview.mjs <folder with data.mjs and pictures/> [--local <file.html> [--frames <address of a folder>] [--link <address>=<text>] [--other <address>]]
// --local writes only a copy for your own computer. --frames shows frames from the videos in that copy, --link adds a link at its end,
// --other is the address of the other version's page there.
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [dir, ...args] = process.argv.slice(2);
if (!dir) { console.log("Usage: node tests/overview.mjs <folder> [--local <file.html> [--frames <address>] [--link <address>=<text>] [--other <address>]]"); process.exit(1); }
const option = (name) => args[args.indexOf(name) + 1 || args.length], local = option("--local"), frames = local && option("--frames"), other = local && option("--other");
const links = args.flatMap((a, i) => (args[i - 1] === "--link" ? [a.split("=")] : []));
const d = (await import(pathToFileURL(resolve(dir, "data.mjs")).href)).default;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const names = { Better: "better", Weak: "partly worse", Same: "about the same", Asked: "as asked", Almost: "as asked, except for one thing" };
const count = (l) => d.screens.filter((s) => s.label === l).length;
const scored = d.screens.some((s) => s.scores);
const intro = !scored ? d.intro : `${d.intro} ${d.model} also scored the pages: ${[["Better", "better"], ["Same", "about the same"], ["Weak", "partly worse"]].map(([l, t]) => `${count(l)} ${count(l) === 1 ? "is" : "are"} ${t}`).join(", ")}.`;
const by = (v, model = d.model) => `skill ${v} · built by ${model}`;
// The first pictures of a test always show the whole page. Wide ones stand one under the other. `parts` adds parts below them, for example an open row.
const old = d.screens.find((s) => s.part); if (old) throw new Error(`${old.id}: "part" cuts the page. Use "wide" to show both pages whole, and "parts" for an enlarged part below them.`);
const extra = (s) => [...(s.more ?? []), ...(s.phones ?? [[`${s.id}-phone`, s.more ? `${d.version}, first build, on a phone` : `${d.version} on a phone`]])];
const closed = scored ? "Scores, phone picture and notes" : "Phone pictures and notes";
const scale = (s) => !s.scores ? "" : ["Points show the distance from Sajid’s design: 0 is best, 21 is worst.", s.scores.some(([, b]) => b.includes("checks")) && "For checks, 9 of 9 is best."].filter(Boolean).join(" ");
const asked = (s) => [...(s.before ? [["The old request", s.before]] : []), [s.before ? "The new request" : "The request", s.request]];
const watch = (s) => `<a href="${s.video.url}">Watch it in the video at&nbsp;${s.video.at}</a>`;

/* GitHub page */
const pic = (name, alt, width) => `<img src="pictures/${name}.webp" width="${width}" alt="${esc(alt)}">`;
const more = (title, body) => `<details>\n<summary>${title}</summary>\n\n${body}\n\n</details>`;
// Two small tables: side by side on a wide screen, one under the other on a phone.
const half = (s, name, when, v, model) => `<table align="left"><tr><td><b>${when}:</b> ${by(v, model)}<br><a href="pictures/${name}.webp">${pic(name, `${s.name}. ${when}: ${by(v, model)}`, s.wide ? 940 : 460)}</a></td></tr></table>${s.wide ? `\n<br clear="all">` : ""}`;
const test = (s, i) => `## ${i + 1}. ${s.name}

${s.checks}
${s.changed ? `\n**What changed in the request:** ${s.changed}\n` : ""}
${asked(s).map(([name, text]) => `**${name}:** ${esc(text).replace(/\n/g, "<br>")}`).join("\n\n")}

${half(s, `${s.id}-older`, "Before", s.older)}
${half(s, s.id, "Now", d.version, s.by)}
${(s.also ?? []).map(([p, when, model]) => half(s, p, when, d.version, model)).join("\n")}
${(s.parts ?? []).map(([p, when, model]) => half(s, p, when, d.version, model)).join("\n")}
<br clear="all">
${s.note ? `\n${s.note}\n` : ""}
**Result: ${names[s.label]}.** ${s.result}

**Sajid’s design:** ${s.sajid} ${watch(s)}.

${more(closed, [
  ...(s.scores ? [`${scale(s)}<br>${s.scores.map(([a, b]) => `${a}: ${b}`).join("<br>")}`] : []),
  ...(s.notes ?? []),
  ...extra(s).map(([p, label]) => `<b>${label}</b><br>${pic(p, `${s.name}. ${label}`, p.includes("-phone") ? 200 : 460)}`),
].map((p) => `<p>${p}</p>`).join("\n"))}
`;
const md = `<!-- Made by tests/overview.mjs from data.mjs. Change the text there. -->

# ${d.title}

${intro}

[${d.other.text}](../${d.other.version}/README.md)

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
const shot = (src, label, group, kind = "") => `<button class="shot ${kind}" data-group="${group}" data-label="${esc(label)}" aria-label="Enlarge: ${esc(label)}"><img src="${src}" alt=""></button>`;
const facts = (items) => `<dl>\n${items.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("\n")}\n</dl>`;
const side = (s, name, when, v, model) => `<figure class="${when.split(",")[0].toLowerCase()}"><figcaption><b>${when}:</b> ${by(v, model)}</figcaption>${shot(data(name), `${when}: skill ${v}${model ? `, ${model}` : ""}`, s.id)}</figure>`;
const section = (s, i) => `<section class="test" id="${s.id}">
<div class="ask">
<div><h2>${i + 1}. ${s.name}</h2><p class="checks">${s.checks}</p>${s.changed ? `<p class="changed"><b>What changed in the request:</b> ${s.changed}</p>` : ""}</div>
<div>${asked(s).map(([name, text]) => `<p class="request"><b>${name}:</b> ${esc(text)}</p>`).join("")}</div>
</div>
<div class="two${s.wide ? " wide" : ""}">
${side(s, `${s.id}-older`, "Before", s.older)}
${side(s, s.id, "Now", d.version, s.by)}
${(s.also ?? []).map(([p, when, model]) => side(s, p, when, d.version, model)).join("\n")}
</div>
${s.parts ? `<div class="two parts${s.wide ? " wide" : ""}">${s.parts.map(([p, when, model]) => side(s, p, when, d.version, model)).join("\n")}</div>` : ""}
${s.note ? `<p class="note">${s.note}</p>` : ""}
<div class="two after">
<div class="result"><h3 class="${s.label}">Result: ${names[s.label]}</h3><p>${s.result}</p></div>
<div class="sajid"><h3>Sajid’s design, the target</h3><p>${s.sajid} ${watch(s)}.</p>${frames ? shot(`${frames}/${s.id}.webp`, "Sajid’s design, the target", s.id, "frame") : ""}</div>
</div>
<details><summary>${closed}</summary>
${s.scores ? `<p>${scale(s)}</p>${facts(s.scores)}` : ""}
${(s.notes ?? []).map((n) => `<p>${n}</p>`).join("")}
<div class="extra">${extra(s).map(([p, label]) => `<figure><figcaption>${label}</figcaption>${shot(data(p), label, s.id, p.includes("-phone") ? "phone" : "")}</figure>`).join("\n")}</div>
</details>
</section>`;
const css = `
:root { color-scheme: light dark; --page: light-dark(#f5f6fa, #15171e); --card: light-dark(#fff, #1f222c); --text: light-dark(#191c26, #eceef5); --quiet: light-dark(#565c6e, #a5abbd); --line: light-dark(#cfd3e0, #363b4a); --link: light-dark(#3650c8, #9db0ff); --good: light-dark(#17703c, #6fd598); --weak: light-dark(#a34708, #f5ad70); }
* { box-sizing: border-box; margin: 0; }
body { background: var(--page); color: var(--text); font: 16px/1.5 system-ui, "Segoe UI", sans-serif; }
main { max-width: 1364px; margin: auto; padding: 28px 32px 96px; }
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
.parts { margin-top: 20px; }
figcaption { margin-bottom: 8px; }
figcaption b { color: var(--text); }
.shot { display: block; width: 100%; padding: 0; border: 0; border-radius: 12px; overflow: hidden; background: var(--card); box-shadow: 0 0 0 1px var(--line); cursor: zoom-in; }
.shot img { display: block; width: 100%; }
.note { margin-top: 8px; font-size: 14px; }
.after { margin-top: 20px; }
.after p { max-width: 72ch; }
.Better { color: var(--good); }
.Weak { color: var(--weak); }
.frame { width: auto; max-width: 100%; margin-top: 12px; }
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
@media (max-width: 760px) { main { padding: 20px 16px 64px; } h1 { font-size: 24px; } .ask, .two { grid-template-columns: 1fr; } .ask { gap: 12px; } dl > div { grid-template-columns: 1fr; } }
`;
const js = `
const box = document.querySelector("dialog"), tabs = box.querySelector(".tabs"), view = box.querySelector(".view"), big = view.querySelector("img");
const show = (shot) => { big.src = shot.querySelector("img").src; big.alt = shot.dataset.label; view.classList.remove("real"); for (const t of tabs.children) t.setAttribute("aria-pressed", t.shot === shot); };
for (const shot of document.querySelectorAll(".shot")) shot.onclick = () => {
  tabs.replaceChildren(...[...document.querySelectorAll('.shot[data-group="' + shot.dataset.group + '"]')].map((s) => { const b = document.createElement("button"); b.textContent = s.dataset.label; b.shot = s; b.onclick = () => show(s); return b; }));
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
<header><h1>${d.title}</h1><p>${intro}</p><p><a href="${other || `https://github.com/raythurnvoid/sajid-ui-skills/blob/main/tests/${d.other.version}/README.md`}">${d.other.text}</a></p></header>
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
