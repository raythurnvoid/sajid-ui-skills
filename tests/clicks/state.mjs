// Reads what a part of a page shows right now, so that two moments can be compared in words and not only in pixels.
// state(id) = code for the browser. diff(a, b) = list of short sentences about what is different in b.
export const state = (
  id,
) => `(()=>{const root=document.getElementById(${JSON.stringify(id)})??document.body,vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>.05};
const over=[...document.querySelectorAll('dialog[open],[role=dialog],[role=alertdialog],[role=menu],[role=status],[role=alert],[aria-live],[popover]')].filter(e=>vis(e)&&!root.contains(e)),boxes=[root,...over],clean=s=>(s??'').replace(/\\s+/g,' ').trim();
const text=boxes.flatMap(b=>(b.innerText??'').split('\\n')).map(clean).filter(Boolean).slice(0,400);
const name=e=>(e.tagName.toLowerCase()+' '+clean(e.getAttribute('aria-label')||e.labels?.[0]?.innerText||e.innerText||e.name||e.id||'').slice(0,34)).trim();
const ctl=boxes.flatMap(b=>[b,...b.querySelectorAll('button,input,select,textarea,details,dialog,[role],[aria-expanded],[aria-pressed],[aria-selected],[aria-checked],[aria-current],[inert]')]).slice(0,300).map(e=>{const o={};for(const a of ['pressed','checked','expanded','selected','current','valuenow','disabled','busy','invalid']){const v=e.getAttribute('aria-'+a);if(v!==null)o[a]=v}if(e.matches('input,select,textarea')){if(/checkbox|radio/.test(e.type))o.checked=String(e.checked);else o.value=e.value}if(e.matches('details,dialog'))o.open=String(e.open);if(e.disabled)o.disabled='true';if(e.hasAttribute('inert'))o.inert='true';return[e.id||name(e).replace(/ .*/,''),name(e),o]});
const look=[root,...root.querySelectorAll('*')].slice(0,900).map(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect(),q=(p,t)=>{const c=getComputedStyle(e,p);return c.content==='none'?'':[c.transform,c.opacity,c.width,c.backgroundColor,c.backgroundPosition].join(' ')};return[name(e).slice(0,40),{background:s.backgroundColor,'background position':s.backgroundPosition,color:s.color,transform:s.transform,scale:s.scale,translate:s.translate,opacity:s.opacity,shadow:s.boxShadow,border:s.borderColor,underline:s.textDecorationLine,outline:s.outlineStyle==='none'?'none':s.outlineColor,fill:s.fill,filter:s.filter,visibility:s.visibility,display:s.display,'::before':q('::before'),'::after':q('::after'),size:Math.round(r.width)+'x'+Math.round(r.height)}]});
return{text,ctl,look,y:Math.round(scrollY),inner:Math.round(Math.max(0,...[root,...root.querySelectorAll('*')].slice(0,900).map(e=>e.scrollTop+e.scrollLeft))),over:over.map(e=>name(e))}})()`;
const cut = (s, n = 60) => (String(s).length > n ? String(s).slice(0, n) + "..." : String(s));
export function diff(a, b) {
  if (!a || !b) return ["no state read"];
  const out = [],
    count = (l) => l.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map()),
    A = count(a.text),
    Bt = count(b.text);
  const plus = [...Bt].filter(([t, n]) => n > (A.get(t) ?? 0)).map(([t]) => t),
    minus = [...A].filter(([t, n]) => n > (Bt.get(t) ?? 0)).map(([t]) => t);
  if (plus.length)
    out.push(
      `new text: ${plus
        .slice(0, 5)
        .map((t) => `"${cut(t, 50)}"`)
        .join(", ")}${plus.length > 5 ? ` and ${plus.length - 5} more` : ""}`,
    );
  if (minus.length)
    out.push(
      `text gone: ${minus
        .slice(0, 5)
        .map((t) => `"${cut(t, 50)}"`)
        .join(", ")}${minus.length > 5 ? ` and ${minus.length - 5} more` : ""}`,
    );
  if (a.ctl.length === b.ctl.length)
    a.ctl.forEach(([, n, o], i) => {
      const [, m, q] = b.ctl[i];
      for (const k of new Set([...Object.keys(o), ...Object.keys(q)]))
        if (o[k] !== q[k]) out.push(`${cut(m || n, 40)}: ${k} ${o[k] ?? "not set"} to ${q[k] ?? "not set"}`);
    });
  else out.push(`controls: ${a.ctl.length} to ${b.ctl.length}`);
  for (const n of b.over.filter((n) => !a.over.includes(n))) out.push(`opens over the page: ${cut(n, 50)}`);
  for (const n of a.over.filter((n) => !b.over.includes(n))) out.push(`closed: ${cut(n, 50)}`);
  if (a.y !== b.y) out.push(`page scrolled from ${a.y} to ${b.y}`);
  if (a.inner !== b.inner) out.push(`inner scroll from ${a.inner} to ${b.inner}`);
  if (a.look.length === b.look.length) {
    const l = [];
    a.look.forEach(([n, o], i) => {
      const q = b.look[i][1],
        c = Object.keys(o).filter((k) => o[k] !== q[k]);
      if (c.length)
        l.push(
          `${cut(b.look[i][0] || n, 36)} ${c
            .slice(0, 3)
            .map((k) => `${k} ${cut(o[k], 46)} to ${cut(q[k], 46)}`)
            .join(", ")}`,
        );
    });
    if (l.length)
      out.push(`look: ${l.slice(0, 4).join(" | ")}${l.length > 4 ? ` | and ${l.length - 4} more elements` : ""}`);
  } else out.push(`elements: ${a.look.length} to ${b.look.length}`);
  return out;
}
