---
name: web-animation
description: Add motion to a UI with CSS, SVG and a little JavaScript - hover effects, sliding tab backgrounds, button shine, card flips, fly to cart, path drawing, unlock sequences and shape morphing. Use when you build or fix a transition, hover state, micro interaction or animated icon, or when motion feels stiff, slow, flat or without purpose. Gives timings, easing curves and code patterns.
---

# Web animation

Motion must have a job. It shows something true about the product or tells the user what just happened ([7:13](https://youtu.be/DBJoepxxQdg?t=433), [11:12](https://youtu.be/hZh-CiPt91w?t=672)). If it adds no value, it is only a distraction ([5:05](https://youtu.be/9zt__YPULm8?t=305)). The rules come from Sajid's videos. Each link opens the video at the right second.

## Values

| What | Value | Video |
|---|---|---|
| Hover changes | `transition: all 0.3s ease-in-out` in one variable | [5:57](https://youtu.be/hZh-CiPt91w?t=357) |
| Lift of a link on hover | `translateY(-0.25rem)` | [3:47](https://youtu.be/hZh-CiPt91w?t=227) |
| Button that grows on hover | `scale: 1.05` with a color change | [10:33](https://youtu.be/OjEg0IBR_ak?t=633), [1:08](https://youtu.be/xyA-1YBXNB4?t=68) |
| Fill on hover | an outlined SVG icon gets `fill` (not possible with a PNG or JPEG), hollow text gets `color` | [1:14](https://youtu.be/xyA-1YBXNB4?t=74), [5:01](https://youtu.be/xyA-1YBXNB4?t=301) |
| Text that appears on hover | `opacity` from 0 to 1. The hidden words have their space from the start, so nothing moves ([5:21](https://youtu.be/xyA-1YBXNB4?t=321)) | [5:19](https://youtu.be/xyA-1YBXNB4?t=319) |
| Smooth curve without a bounce | `cubic-bezier(0.4, 0, 0.2, 1)` or `cubic-bezier(0.6, 0, 0.2, 1)` | [3:23](https://youtu.be/hZh-CiPt91w?t=203) |
| Curve that goes a little too far and comes back | `cubic-bezier(0.3, 0.8, 0.2, 1.3)` | [3:21](https://youtu.be/hZh-CiPt91w?t=201) |
| Click on a like icon | 0.7s. At 25% `scale(0.9) translateY(2px) rotate(5deg)`, at 50% `scale(1.2) translateY(-4px) rotate(-5deg)` with a glow of 10px, then back | [7:15](https://youtu.be/hZh-CiPt91w?t=435) |
| Card flip | 1s with the curve above, `perspective: 800px` | [8:12](https://youtu.be/hZh-CiPt91w?t=492) |
| Item flies to the cart | 800ms. The number changes after 700ms | [12:39](https://youtu.be/hZh-CiPt91w?t=759) |
| Pulse of the cart icon | 300ms, `scale(1.2)` and back | [12:46](https://youtu.be/hZh-CiPt91w?t=766) |
| Dot that runs along a path | 6s, `linear`, `infinite` | [13:21](https://youtu.be/hZh-CiPt91w?t=801) |
| Shape morph | 600ms with the curve above | [18:26](https://youtu.be/hZh-CiPt91w?t=1106) |

## Rules

1. **Build big effects from small ones.** Move, rotate, scale, skew, opacity, blur, glow, color, clip and perspective are the basics. Every complex animation is a mix of them ([2:07](https://youtu.be/hZh-CiPt91w?t=127)). One big effect on a real site is only float, fill and reveal together ([5:13](https://youtu.be/xyA-1YBXNB4?t=313)). Start with simple ones ([5:33](https://youtu.be/xyA-1YBXNB4?t=333)).
2. **`transition` for a change from state A to state B,** like hover ([3:37](https://youtu.be/hZh-CiPt91w?t=217)). **`@keyframes` for steps or loops.** Use percentages for steps, and `from` and `to` when there is only a start and an end ([1:29](https://youtu.be/hZh-CiPt91w?t=89)).
3. **To move something and bring it back, give 0% and 100% the same value** and put the change at 50% ([1:19](https://youtu.be/hZh-CiPt91w?t=79)).
4. **Choose the easing by the feeling:**
   - `ease-in-out` starts and ends slowly. It looks natural ([0:33](https://youtu.be/hZh-CiPt91w?t=33)).
   - `linear` has the same speed all the time ([2:27](https://youtu.be/hZh-CiPt91w?t=147)). He uses it for endless spinning and for loops on a path.
   - `ease-in` starts slowly, `ease-out` ends slowly ([2:33](https://youtu.be/hZh-CiPt91w?t=153)).
   - A custom `cubic-bezier` looks smoother than the default words ([3:19](https://youtu.be/hZh-CiPt91w?t=199)). His favorite goes a little past the end and settles, so the element feels like it has weight ([9:45](https://youtu.be/hZh-CiPt91w?t=585)).
   - To make your own curve, drag the handles on cubic-bezier.com. Time goes from left to right, progress from bottom to top. A flat part is slow, a steep part is fast ([2:44](https://youtu.be/hZh-CiPt91w?t=164) to [3:03](https://youtu.be/hZh-CiPt91w?t=183)).
5. **Save the transition as a variable** and use it everywhere ([5:57](https://youtu.be/hZh-CiPt91w?t=357)).
6. **Change values with JavaScript, move with CSS.** JavaScript alone jumps to the new place. The transition makes it slide ([5:19](https://youtu.be/hZh-CiPt91w?t=319)).
7. **Time the feedback to the motion.** The cart number changes when the item arrives, not at the click ([12:32](https://youtu.be/hZh-CiPt91w?t=752)).
8. **In a sequence, each step starts later than the one before.** Give each step its own delay ([16:38](https://youtu.be/hZh-CiPt91w?t=998)). The steps can overlap. In his card the doors start at 1s, while the icon still draws itself.
9. **Animate a copy when the original must stay.** Moving the real product image breaks the grid ([11:22](https://youtu.be/hZh-CiPt91w?t=682)).
10. **Trigger with a real button,** not with the SVG itself. This is for accessibility. A transparent button on top of the SVG works too ([18:50](https://youtu.be/hZh-CiPt91w?t=1130)).
11. **Touch screens have no hover.** `native-html-features` shows how to make one version for touch and one for the mouse.
12. **Ask for less motion when the user wants less:** `@media (prefers-reduced-motion: reduce)`. He shows this query on a slide and does not explain it ([10:53](https://youtu.be/l04dDYW-QaI?t=653)). There is code for it below.
13. **To check an effect, slow it down or make it visible.** He sets the time to 3s ([7:27](https://youtu.be/hZh-CiPt91w?t=447)) and the opacity of the shine to 1 ([7:51](https://youtu.be/hZh-CiPt91w?t=471)).

## Patterns

The values are from the videos. The code is written for this skill, with its own names. `--accent` is your main color.

**Start with this**

```css
:root {
  --transition: all 0.3s ease-in-out;
  --overshoot: cubic-bezier(0.3, 0.8, 0.2, 1.3);
}

/* ours: no motion for users who ask for it */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; animation-delay: 0s !important; transition-duration: 0.01ms !important; transition-delay: 0s !important; }
}
```

This does not stop `element.animate()`. In JavaScript, ask first: `matchMedia("(prefers-reduced-motion: reduce)").matches`.

**Links: lift or underline** ([3:33](https://youtu.be/hZh-CiPt91w?t=213), [5:48](https://youtu.be/hZh-CiPt91w?t=348))

```css
/* Before: the color jumps */
.nav a:hover { color: var(--accent); }

/* After: a line grows from the left */
.nav a { position: relative; padding-bottom: 0.25rem; }
.nav a::after {
  content: ""; position: absolute; left: 0; bottom: 0; width: 100%; height: 0.1rem;
  background: var(--accent); transform: scaleX(0); transform-origin: left; transition: var(--transition);
}
.nav a:hover::after { transform: scaleX(1); }
```

In a vertical list he does it sideways: each link has a short dash (`0.5rem`) before the text. On hover the link moves `translateX(0.5rem)`, and the dash grows to `1rem` to the left and gets the main color ([6:08](https://youtu.be/hZh-CiPt91w?t=368)).

**Tab background that slides to the hovered link** ([3:53](https://youtu.be/hZh-CiPt91w?t=233))

An empty element lies behind the links. JavaScript gives it the size and place of the hovered link. CSS makes it slide. It has a color only while the mouse or the focus is in the menu ([5:40](https://youtu.be/hZh-CiPt91w?t=340)). If not, the last hovered link looks like the open page.

```html
<nav class="tabs">
  <span class="tab-highlight" aria-hidden="true"></span>
  <a class="tab" href="#">Home</a>
  <a class="tab" href="#">About</a>
  <a class="tab" href="#">Services</a>
</nav>
```

```css
.tabs { position: relative; display: flex; }
.tab { z-index: 1; padding: 0.5rem 1rem; }              /* a flex item can use z-index */
.tab-highlight { position: absolute; z-index: 0; border-radius: 0.5rem; transition: var(--transition); }
.tabs:hover .tab-highlight, .tabs:focus-within .tab-highlight { background: var(--bg-light); }
```

```js
const highlight = document.querySelector(".tab-highlight");
const tabs = document.querySelectorAll(".tab");
function moveTo(tab) {
  highlight.style.left = `${tab.offsetLeft}px`;
  highlight.style.top = `${tab.offsetTop}px`;
  highlight.style.width = `${tab.clientWidth}px`;
  highlight.style.height = `${tab.clientHeight}px`;
}
moveTo(tabs[0]);
tabs.forEach((tab) => {
  tab.addEventListener("mouseover", () => moveTo(tab));
  tab.addEventListener("focus", () => moveTo(tab));   // ours: for the keyboard
});
// ours: the mouse leaves, but a link still has the focus. Go back to this link
document.querySelector(".tabs").addEventListener("mouseleave", () => {
  const focused = document.querySelector(".tab:focus");
  if (focused) moveTo(focused);
});
```

**One button that opens more options** ([6:28](https://youtu.be/hZh-CiPt91w?t=388))

The parent has `position: relative`. All buttons are `position: absolute` in the same place. The main button has the higher `z-index`. The options have `scale: 0.5` and are hidden under it. A click switches the class `active` on the parent: the options get `scale: 1` and their own `top` and `left`.

**Shine on a button** ([7:35](https://youtu.be/hZh-CiPt91w?t=455))

```css
.shine { position: relative; overflow: hidden; }
.shine::before {
  content: ""; position: absolute; top: 0; left: -100%; width: 100%; height: 100%;
  background: linear-gradient(to right, transparent, var(--accent), transparent);
  opacity: 0.1; transform: skewX(-20deg); transition: var(--transition);
}
.shine:hover::before { left: 100%; }
```

**Button with colors that move** ([2:22](https://youtu.be/xyA-1YBXNB4?t=142))

The background is three times as big as the button, and it moves slowly to one side and back. On hover it moves faster. The two colors come two times in the gradient.

```css
.moving {
  background: linear-gradient(270deg, var(--color-1), var(--color-2), var(--color-1), var(--color-2));
  background-size: 300% 300%; animation: move-colors 10s ease-in-out infinite;
}
.moving:hover { animation: move-colors 2s ease-in-out infinite; }
@keyframes move-colors {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 100%; }
}
```

**3D card flip** ([7:59](https://youtu.be/hZh-CiPt91w?t=479))

```css
.flip { position: relative; aspect-ratio: 4 / 5; perspective: 800px; }   /* 100px is far too strong */
.flip-inner { position: absolute; inset: 0; transform-style: preserve-3d; transition: transform 1s var(--overshoot); }
.flip-front, .flip-back { position: absolute; inset: 0; backface-visibility: hidden; }
.flip-back { transform: rotateY(180deg); }
.flip.is-flipped .flip-inner { transform: rotateY(180deg); }
```

Without `perspective` the card only gets narrow and wide again ([8:16](https://youtu.be/hZh-CiPt91w?t=496)).

**Item flies to the cart** ([11:27](https://youtu.be/hZh-CiPt91w?t=687))

```js
function flyToCart(image, cart, onArrive) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return onArrive();
  const from = image.getBoundingClientRect();
  const to = cart.getBoundingClientRect();
  const copy = image.cloneNode();
  Object.assign(copy.style, {
    position: "fixed", left: `${from.left}px`, top: `${from.top}px`,
    width: `${from.width}px`, height: `${from.height}px`, pointerEvents: "none",
  });
  document.body.append(copy);
  const x = to.left + to.width / 2 - (from.left + from.width / 2);
  const y = to.top + to.height / 2 - (from.top + from.height / 2);
  copy.animate(
    [
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      { transform: `translate(${x}px, ${y}px) scale(0.1)`, opacity: 0 },
    ],
    { duration: 800, easing: "ease-in-out" },
  ).onfinish = () => copy.remove();
  setTimeout(onArrive, 700);   // change the number and pulse the icon here
}
```

**Line that draws itself** ([14:34](https://youtu.be/hZh-CiPt91w?t=874))

`pathLength="1"` makes the whole path one unit long. One dash of size 1 covers it. Move the dash from 1 (hidden) to 0 (visible). From 0 to 1, the line disappears again ([15:08](https://youtu.be/hZh-CiPt91w?t=908)). You do not need to write the path yourself: copy the SVG from Figma or from an icon site like Lucide ([13:52](https://youtu.be/hZh-CiPt91w?t=832)).

```html
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  <path class="draw" pathLength="1" d="M4 12.5 9.5 18 20 6" />
</svg>
```

```css
.draw { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 1s ease-in-out; }
.is-done .draw { stroke-dashoffset: 0; }
```

**More with SVG paths**

- Move an element along the edge of its parent box with `offset-path: content-box` and animate `offset-distance` from 0% to 100% ([13:01](https://youtu.be/hZh-CiPt91w?t=781)). For another shape, put a path there ([14:01](https://youtu.be/hZh-CiPt91w?t=841)).
- Inside an SVG, `<animateMotion>` with `<mpath>` lets a circle follow a path. It gets bigger together with the SVG ([14:07](https://youtu.be/hZh-CiPt91w?t=847)).
- Colors that run along a line: use a gradient as the stroke and rotate the gradient with `<animateTransform>`. The center is the middle of the viewBox: `12 12` for a 24 x 24 icon ([15:21](https://youtu.be/hZh-CiPt91w?t=921)). The same gradient as `fill` colors the whole shape ([15:57](https://youtu.be/hZh-CiPt91w?t=957)).

**Unlock sequence** ([16:06](https://youtu.be/hZh-CiPt91w?t=966))

| Step | What moves | Delay |
|---|---|---|
| 1 | a shine runs over the card | 0 |
| 2 | the icon draws itself (1s) | 0.3s ([16:47](https://youtu.be/hZh-CiPt91w?t=1007)) |
| 3 | the border of the icon glows | 0.6s ([16:52](https://youtu.be/hZh-CiPt91w?t=1012)) |
| 4 | the two doors open: `width` from 50% to 0 (1s) | 1s ([16:41](https://youtu.be/hZh-CiPt91w?t=1001)) |

The doors are `::before` and `::after` ([16:30](https://youtu.be/hZh-CiPt91w?t=990)). For a PIN field, use the same sequence on success and a shake on failure ([17:06](https://youtu.be/hZh-CiPt91w?t=1026)). The box for the next digit has a bright border ([17:13](https://youtu.be/hZh-CiPt91w?t=1033)):

```css
@keyframes shake {
  0%, 100% { translate: 0; }
  25%, 75% { translate: -4px; }
  50% { translate: 4px; }
}
```

**A button that morphs into a card** ([17:26](https://youtu.be/hZh-CiPt91w?t=1046))

1. Draw the frames as SVG paths: the small button, one to three frames in between, the big card. The middle frames give the soft, organic look ([18:16](https://youtu.be/hZh-CiPt91w?t=1096)).
2. **Every frame needs the same number of points.** Only their places change ([19:08](https://youtu.be/hZh-CiPt91w?t=1148)). For two different shapes, let the free tool Shape Shifter add the missing points ([19:26](https://youtu.be/hZh-CiPt91w?t=1166)).
3. Animate `d` with `element.animate()`: 600ms, the overshoot curve, `fill: "forwards"`. JavaScript makes the way back easier ([17:50](https://youtu.be/hZh-CiPt91w?t=1070)).
4. Hide the button text at the click. Show the card text when the motion ends ([18:31](https://youtu.be/hZh-CiPt91w?t=1111)).
5. On the next click, first call `cancel()` on the animation that still runs. Then play the same frames with `direction: "reverse"` ([18:00](https://youtu.be/hZh-CiPt91w?t=1080)).

**A panel that stands up when it scrolls into view** ([9:56](https://youtu.be/hZh-CiPt91w?t=596))

He builds it in Framer, with no code. The start and end values are from there ([10:28](https://youtu.be/hZh-CiPt91w?t=628) to [10:43](https://youtu.be/hZh-CiPt91w?t=643)). This CSS version, its time and its script are ours. He uses a spring, the overshoot curve is the nearest one here.

```css
.panel { transition: transform 1s var(--overshoot), opacity 1s ease-in-out; }
.panel.is-waiting { opacity: 0.5; transform: perspective(800px) translateY(50px) rotateX(90deg) scale(0.5); }
```

```js
const seen = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (!entry.isIntersecting) return;
  entry.target.firstElementChild.classList.remove("is-waiting");
  seen.unobserve(entry.target);
}), { threshold: 0.3 });
document.querySelectorAll(".panel-place").forEach((place) => {
  place.firstElementChild.classList.add("is-waiting");   // without JavaScript the panel is just there
  seen.observe(place);
});
```

Observe the parent (`.panel-place`), not the panel. The turned panel has nearly no height, so the browser may never see it.

A line of text can come in the same way, one letter after the other out of a blur ([10:56](https://youtu.be/hZh-CiPt91w?t=656)).

## Check before you finish

- You can say in one sentence what each animation tells the user.
- All hover effects use the same transition variable.
- Nothing jumps: watch each change once in slow motion.
- The number or text changes when the motion arrives, not before.
- It works with the keyboard and on a touch screen, and the page is still usable with reduced motion.
