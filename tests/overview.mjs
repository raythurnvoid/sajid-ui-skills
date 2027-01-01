// Makes the overview of one skill version: README.md for GitHub and overview.html for offline use.
// node tests/overview.mjs <folder with data.mjs and pictures/> [--local <file.html>] [--link <address>=<text>]
// --local writes only a copy for your own computer. --link adds a link at the end of that copy.
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [dir, ...args] = process.argv.slice(2);
if (!dir) { console.log("Usage: node tests/overview.mjs <folder> [--local <file.html>] [--link <address>=<text>]"); process.exit(1); }
const local = args[args.indexOf("--local") + 1 || args.length], links = args.flatMap((a, i) => (args[i - 1] === "--link" ? [a.split("=")] : []));
const d = (await import(pathToFileURL(resolve(dir, "data.mjs")).href)).default;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const names = { Better: "Better", Weak: "Partly worse", New: "No older page", Same: "About the same" };
const screens = Object.keys(names).flatMap((l) => d.screens.filter((s) => s.label === l));
const counts = Object.entries(names).map(([l, name]) => `${d.screens.filter((s) => s.label === l).length} ${l === "New" ? "without an older page" : name.toLowerCase()}`).join(" · ");
const main = d.screens.find((s) => s.id === d.example.after.pic);
const opusNow = `Text version ${d.version}, built by Claude Opus 5.6`;
const views = (s) => [[s.id, opusNow], ...(s.older ? [[`${s.id}-older`, s.older]] : []), ...(s.more ?? []), [`${s.id}-phone`, s.more ? `${d.version}, first build, on a phone` : `${d.version} on a phone`]];
const scale = (s) => [s.video && "Points show the distance from Sajid’s design: 0 is best, 21 is worst.", s.scores.some(([, b]) => b.includes("checks")) && "For checks, 9 of 9 is best."].filter(Boolean).join(" ");
const watch = (s, text) => `<a href="${s.video.url}">${text} at ${s.video.at}</a>`;
const list = (items, tag = "ul") => `<${tag}>\n${items.map((i) => `<li>${i}</li>`).join("\n")}\n</${tag}>`;

/* GitHub page */
const pic = (name, alt, width) => `<img src="pictures/${name}.webp" width="${width}" alt="${esc(alt)}">`;
const more = (title, body) => `<details>\n<summary>${title}</summary>\n\n${body}\n\n</details>`;
const inside = (s) => more(s.older ? "Older page, request, scores" : "Request and scores", [
  ...views(s).slice(1).map(([p, label]) => `<b>${label}</b><br>${pic(p, `${s.name}. ${label}`, p.endsWith("-phone") ? 200 : 400)}`),
  `<b>Request</b><br>${esc(s.request).replace(/\n/g, "<br>")}`,
  `<b>Scores</b><br>${scale(s)}<br>${s.scores.map(([a, b]) => `${a}: ${b}`).join("<br>")}`,
  ...(s.notes ? [`<b>Good to know</b><br>${s.notes.join("<br>")}`] : []),
  ...(s.video ? [watch(s, "Sajid’s design in the video")] : []),
].map((p) => `<p>${p}</p>`).join("\n"));
const cell = (s) => `<td width="50%" valign="top">\n\n${pic(s.id, `${s.name}, built with ${d.version}`, 400)}\n\n<b>${s.name}</b><br><i>${names[s.label]}.</i> ${s.result}\n\n${inside(s)}\n\n</td>`;
const rows = []; for (let i = 0; i < screens.length; i += 2) rows.push(`<tr>\n${screens.slice(i, i + 2).map(cell).join("\n")}\n</tr>`);
const md = `<!-- Made by tests/overview.mjs from data.mjs. Change the text there. -->

# ${d.title}

**${d.answer}**

${d.intro.join("\n\n")}

${d.who.map(([a, b]) => `- **${a}:** ${b}`).join("\n")}

## ${d.example.title}

${d.example.text}

| ${d.example.before.label} | ${d.example.after.label} |
|---|---|
| ${pic(d.example.before.pic, d.example.before.label, 400)} | ${pic(d.example.after.pic, d.example.after.label, 400)} |

${d.example.changes.map((c) => `- ${c}`).join("\n")}

${d.example.second} ${watch(main, "See Sajid’s own card in the video")}.

${more("The request", `> ${main.request}`)}

## New rules in the text

${d.changed.map((c) => `- ${c}`).join("\n")}

## What is still weak

${d.weak.map(([a, b]) => `- **${a}:** ${b}`).join("\n")}

## The ${screens.length} screens

**${counts}**

${d.screensText.replace(" Click a picture to enlarge it.", "")} Open a line under a picture to see the older page.

<table>
${rows.join("\n")}
</table>

## Questions

${d.questions.map((q) => more(q.q, [q.text.join("\n\n"), q.list?.map(([a, b]) => `- **${a}:** ${b}`).join("\n"), q.table && `| Builds | |\n|---|---|\n${q.table.map(([a, b]) => `| ${a} | ${b} |`).join("\n")}`].filter(Boolean).join("\n\n"))).join("\n\n")}

## ${d.install.title}

${d.install.text}

[Open the folder](../../skills/ui-design) · [How to install](../../README.md#install) · [Download it as a ZIP](${d.install.zip})

This overview also works offline: download [overview.html](overview.html) and open it in a browser.
`;

/* Offline page */
const data = (name) => `data:image/webp;base64,${readFileSync(join(dir, "pictures", `${name}.webp`)).toString("base64")}`;
const shot = (name, label, group) => `<button class="shot${name.endsWith("-phone") ? " phone" : ""}" data-group="${group}" data-label="${esc(label)}" aria-label="Enlarge: ${esc(label)}"><img src="${data(name)}" alt=""></button>`;
const facts = (items) => `<dl>\n${items.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("\n")}\n</dl>`;
const card = (s) => `<li class="screen">
${shot(s.id, opusNow, s.id)}
<h3>${s.name}</h3>
<p><span class="label ${s.label}">${names[s.label]}.</span> ${s.result}</p>
<details><summary>${s.older ? "Older page, request, scores" : "Request and scores"}</summary>
${views(s).slice(1).map(([p, label]) => `<h4>${label}</h4>${shot(p, label, s.id)}`).join("\n")}
<h4>Request</h4><p class="request">${esc(s.request)}</p>
<h4>Scores</h4><p>${scale(s)}</p>${facts(s.scores)}
${s.notes ? `<h4>Good to know</h4>${s.notes.map((n) => `<p>${n}</p>`).join("")}` : ""}
${s.video ? `<p>${watch(s, "Sajid’s design in the video")}</p>` : ""}
</details>
</li>`;
const css = `
:root { color-scheme: light dark; --page: light-dark(#f5f6fa, #101218); --card: light-dark(#fff, #1a1d26); --text: light-dark(#191c26, #eceef5); --quiet: light-dark(#565c6e, #a5abbd); --line: light-dark(#dcdfe9, #2c303d); --link: light-dark(#3650c8, #9db0ff); --good: light-dark(#17703c, #6fd598); --weak: light-dark(#a34708, #f5ad70); }
* { box-sizing: border-box; margin: 0; }
body { background: var(--page); color: var(--text); font: 16px/1.55 system-ui, "Segoe UI", sans-serif; }
main { max-width: 1120px; margin: auto; padding: 64px 24px 96px; }
section { margin-top: 64px; }
h1 { font-size: 36px; line-height: 1.15; letter-spacing: -.02em; max-width: 22ch; text-wrap: balance; }
h2 { font-size: 24px; line-height: 1.25; letter-spacing: -.01em; margin-bottom: 8px; }
h3 { font-size: 18px; line-height: 1.3; margin: 12px 0 4px; }
h4 { font-size: 14px; margin: 20px 0 6px; }
p, ul.plain, dl { max-width: 68ch; }
p + p { margin-top: 8px; }
.answer { font-size: 20px; line-height: 1.45; margin: 16px 0 24px; }
section > p > a { white-space: nowrap; }
a { color: var(--link); text-underline-offset: 3px; }
a:focus-visible, button:focus-visible, summary:focus-visible { outline: 2px solid var(--link); outline-offset: 3px; border-radius: 6px; }
ul { padding-left: 20px; }
ul.plain li + li { margin-top: 4px; }
dl > div { display: grid; grid-template-columns: 200px 1fr; gap: 4px 24px; padding: 10px 0; }
dl > div + div { border-top: 1px solid var(--line); }
dt { font-weight: 600; }
dd { color: var(--quiet); }
.who { margin-top: 24px; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.pair { margin: 20px 0; }
figcaption { font-weight: 600; margin-bottom: 8px; }
.split { gap: 64px; grid-template-columns: 2fr 3fr; }
.split dl > div { grid-template-columns: 150px 1fr; }
.shot { display: block; width: 100%; padding: 0; border: 0; border-radius: 12px; overflow: hidden; background: var(--card); box-shadow: 0 0 0 1px var(--line); cursor: zoom-in; }
.shot img { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: contain; }
.pair .shot img { aspect-ratio: 8 / 7; }
.shot.phone { width: 180px; }
.shot.phone img { aspect-ratio: auto; }
.screens { list-style: none; padding: 0; margin-top: 24px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px 24px; align-items: start; }
.screen > p { color: var(--quiet); }
.label { font-weight: 600; color: var(--text); }
.label.Better { color: var(--good); }
.label.Weak { color: var(--weak); }
.screen details dl > div { grid-template-columns: 1fr; gap: 0; }
.request { white-space: pre-line; }
details { margin-top: 8px; }
summary { cursor: pointer; width: fit-content; padding: 4px 0; color: var(--link); }
.questions details { border-top: 1px solid var(--line); margin: 0; padding: 8px 0; }
.questions summary { color: var(--text); font-weight: 600; width: auto; }
.questions details > :last-child { margin-bottom: 16px; }
.questions p, .questions dl { margin-top: 8px; }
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
@media (max-width: 900px) { .screens { grid-template-columns: 1fr 1fr; } .split { grid-template-columns: 1fr; gap: 48px; } }
@media (max-width: 600px) { main { padding: 32px 16px 64px; } section { margin-top: 48px; } h1 { font-size: 30px; } .screens { grid-template-columns: 1fr; } .pair { gap: 16px; grid-template-columns: 1fr; } dl > div, .split dl > div { grid-template-columns: 1fr; gap: 0; } }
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
// The space beside a picture continues the edge of the picture.
for (const img of document.querySelectorAll(".shot:not(.phone) img")) img.decode().then(() => {
  const w = img.naturalWidth, h = img.naturalHeight, c = Object.assign(document.createElement("canvas"), { width: 300, height: 200 }), pen = c.getContext("2d");
  if (w / h > 1.5) { pen.drawImage(img, 0, 1, w, 1, 0, 0, 300, 100); pen.drawImage(img, 0, h - 2, w, 1, 0, 100, 300, 100); }
  else { pen.drawImage(img, 1, 0, 1, h, 0, 0, 150, 200); pen.drawImage(img, w - 2, 0, 1, h, 150, 0, 150, 200); }
  img.parentElement.style.background = "url(" + c.toDataURL() + ") 0 0 / 100% 100%";
});
`;
const html = `<!doctype html>
<!-- Made by tests/overview.mjs from data.mjs. Change the text there. -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${d.title} (${d.version})</title><style>${css}</style></head>
<body><main>
<header>
<h1>${d.title}</h1>
<p class="answer">${d.answer}</p>
${d.intro.map((p) => `<p>${p}</p>`).join("\n")}
<div class="who">${facts(d.who)}</div>
</header>
<section>
<h2>${d.example.title}</h2>
<p>${d.example.text}</p>
<div class="two pair">
${[d.example.before, d.example.after].map((e) => `<figure><figcaption>${e.label}</figcaption>${shot(e.pic, e.label, "example")}</figure>`).join("\n")}
</div>
<ul class="plain">${d.example.changes.map((c) => `<li>${c}</li>`).join("")}</ul>
<p style="margin-top: 12px">${d.example.second} ${watch(main, "See Sajid’s own card in the video")}.</p>
<details><summary>The request</summary><p>${esc(main.request)}</p></details>
</section>
<section class="two split">
<div><h2>New rules in the text</h2>${list(d.changed).replace("<ul>", '<ul class="plain">')}</div>
<div><h2>What is still weak</h2>${facts(d.weak)}</div>
</section>
<section>
<h2>The ${screens.length} screens</h2>
<p><b>${counts}</b></p>
<p>${d.screensText}</p>
<ul class="screens">
${screens.map(card).join("\n")}
</ul>
</section>
<section class="questions">
<h2>Questions</h2>
${d.questions.map((q) => `<details><summary>${q.q}</summary>${q.text.map((p) => `<p>${p}</p>`).join("")}${q.list ? facts(q.list) : ""}${q.table ? `<table>${q.table.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>` : ""}</details>`).join("\n")}
</section>
<section>
<h2>${d.install.title}</h2>
<p>${d.install.text}</p>
<p><a href="${d.install.folder}">Open the folder</a> · <a href="${d.install.how}">How to install</a> · <a href="${d.install.zip}">Download it as a ZIP</a></p>
${local ? links.map(([to, text]) => `<p><a href="${to}">${text}</a></p>`).join("\n") : ""}
</section>
</main>
<dialog aria-label="Picture"><div class="bar"><div class="tabs"></div><button class="close">Close</button></div><div class="view"><img alt=""></div></dialog>
<script>${js}</script>
</body></html>
`;

if (local) writeFileSync(local, html);
else { writeFileSync(join(dir, "README.md"), md); writeFileSync(join(dir, "overview.html"), html); }
console.log(`${local ?? dir}: ${screens.length} screens (${counts}), HTML ${(Buffer.byteLength(html) / 1e6).toFixed(2)} MB`);
