---
name: responsive-layout
description: Build layouts that work from a phone to a very wide screen with Flexbox, Grid and few media queries. Use when you build or fix a page layout, dashboard shell, sidebar, header, card grid or hero, when content overflows, leaves empty space or breaks on a narrow screen, or when you must choose between flex and grid. Gives ready CSS patterns with exact values.
---

# Responsive layout

A responsive layout is mostly about moving boxes into other rows and columns when the screen gets wider or narrower ([3:01](https://youtu.be/l04dDYW-QaI?t=181)). The rules come from Sajid's videos. Each link opens the video at the right second.

## Which tool

| You want | Use | Video |
|---|---|---|
| Boxes in a row, each with its own size | Flexbox on the parent | [5:44](https://youtu.be/l04dDYW-QaI?t=344) |
| Equal boxes in straight columns | Grid with `repeat()` and `minmax()` | [6:22](https://youtu.be/l04dDYW-QaI?t=382) |
| One box in the middle of its parent | `display: grid; place-items: center` on the parent | [1:45](https://youtu.be/PgxT1wItu8M?t=105) |
| You are not sure | Flexbox. Take grid only when you want a strict grid | [11:46](https://youtu.be/l04dDYW-QaI?t=706) |
| Change what is shown, or move a part to another place | A media query | [10:44](https://youtu.be/l04dDYW-QaI?t=644) |

## Plan first

1. **Sketch before you code.** Draw simple boxes for each width. It does not need to be exact or pretty ([7:11](https://youtu.be/l04dDYW-QaI?t=431)). Without a sketch it is easy to keep a layout that is only good enough ([7:33](https://youtu.be/l04dDYW-QaI?t=453)).
2. **Decide the middle size too.** Three price cards are 3 columns on desktop and 1 on a phone. What happens on a tablet? He shows two answers: the third card keeps its half width, or it takes the full row ([7:17](https://youtu.be/l04dDYW-QaI?t=437)).
3. **Decide what the sidebar does on a phone:** open and close it with a button, or show another UI ([7:26](https://youtu.be/l04dDYW-QaI?t=446)). The other UI in his sketch is a bar with icons at the bottom.
4. **Break the page into rows and columns.** Wider screens get more and wider columns ([2:49](https://youtu.be/l04dDYW-QaI?t=169)). Going down in size, move the last column to the next row on a tablet, then the second column on a phone ([7:18](https://youtu.be/NJGLR5gl6m4?t=438)). A heading stays with its cards ([7:10](https://youtu.be/NJGLR5gl6m4?t=430)).
5. **Write the boxes as a family tree,** from top to bottom, before the HTML: which box is the parent, which are its children ([14:31](https://youtu.be/l04dDYW-QaI?t=871)). Content that belongs together gets its own parent box ([0:43](https://youtu.be/l04dDYW-QaI?t=43)).
6. **Give each box a unique name that describes it,** like `header-left` or `main-bottom`. It is easier to debug and names do not clash ([9:42](https://youtu.be/l04dDYW-QaI?t=582)).
7. **While you build, make the boxes visible:** one border color for the parent, another one for its children ([10:02](https://youtu.be/l04dDYW-QaI?t=602)). Remove the borders at the end.

## Rules for the build

1. **Flex row that fits every width:** `display: flex; gap: 1rem; flex-wrap: wrap` on the parent and `flex: 1 1 auto` on the children. The boxes start at their own size, then grow or shrink ([4:26](https://youtu.be/l04dDYW-QaI?t=266)). Without `wrap` all boxes stay in one row ([3:21](https://youtu.be/l04dDYW-QaI?t=201)). Without grow the rows end with ugly empty spaces ([3:32](https://youtu.be/l04dDYW-QaI?t=212)).
2. **Do not set `flex-shrink: 0`** on boxes with text. They stop shrinking also when there is no more room ([3:58](https://youtu.be/l04dDYW-QaI?t=238)).
3. **Grid of equal cards in three lines:** `display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr))` ([5:53](https://youtu.be/l04dDYW-QaI?t=353)). Fixed columns like `1fr 1fr` do not change with the screen ([5:25](https://youtu.be/l04dDYW-QaI?t=325)).
4. **Protect the minimum width on small screens:** `minmax(min(400px, 100%), 1fr)`. Only `400px` can overflow a phone ([16:20](https://youtu.be/l04dDYW-QaI?t=980)).
5. **To make columns equal, give them a fixed start size.** With `flex: 1 1 auto` the box with the most content takes nearly all free space ([15:04](https://youtu.be/l04dDYW-QaI?t=904)). `flex: 1 1 300px` on all of them makes them equal ([15:28](https://youtu.be/l04dDYW-QaI?t=928)).
6. **Give the most important column a bigger grow number.** `flex: 3 1 300px` for the chart, `flex: 1 1 300px` for the others ([15:42](https://youtu.be/l04dDYW-QaI?t=942)). Ratios work better than pixel widths, which look odd on other screens ([1:31](https://youtu.be/xyA-1YBXNB4?t=91)). `flex: 1`, `flex: 2` and `flex: 3` share the free width of one row as 1:2:3 ([1:39](https://youtu.be/xyA-1YBXNB4?t=99)). Free means without the gaps, the padding and the borders (our note). His boxes have `padding: 20px`, so the full widths are not exactly 1:2:3 ([1:23](https://youtu.be/xyA-1YBXNB4?t=83)).
7. **Header:** three children in a flex row with `justify-content: space-between` ([10:25](https://youtu.be/l04dDYW-QaI?t=625)). The search in the middle may grow, but only to `max-width: 25%` ([10:35](https://youtu.be/l04dDYW-QaI?t=635)).
8. **Sidebar and main part:** a flex parent with two children. Only the main part gets `flex-grow: 1` ([12:07](https://youtu.be/l04dDYW-QaI?t=727)).
9. **Sticky header and sidebar:** `top: 0` for the header and `top: 80px` for the sidebar, to leave room for the header ([13:25](https://youtu.be/l04dDYW-QaI?t=805)). In a flex parent the sticky box also needs `align-self: flex-start` ([13:31](https://youtu.be/l04dDYW-QaI?t=811)).
10. **On tablets and phones the open sidebar lies over the page.** It must not push the page away ([12:23](https://youtu.be/l04dDYW-QaI?t=743)). Use `position: absolute` with a background and padding, so the text stays readable ([13:40](https://youtu.be/l04dDYW-QaI?t=820)). Give the parent `position: relative` ([14:14](https://youtu.be/l04dDYW-QaI?t=854)).
11. **On a small screen, make the header simpler:** hide the search field, push its icon to the right with `margin-left: auto`, and hide the text of the button ([11:07](https://youtu.be/l04dDYW-QaI?t=667)). The links of a website go behind a menu icon. The code is below.
12. **Put the media queries at the end of the CSS file.** If not, later rules overwrite them ([14:00](https://youtu.be/l04dDYW-QaI?t=840)).
13. **Limit the page width and center it:** `max-width: 1280px` and `margin: auto` on the sides ([12:24](https://youtu.be/PgxT1wItu8M?t=744)). Long lines of text are hard to read ([2:35](https://youtu.be/l04dDYW-QaI?t=155)). On two other sites he takes 1080px. Take one width for the whole site.
14. **Every image gets `width: 100%`,** so it fills its box and does not leave the screen ([10:54](https://youtu.be/PgxT1wItu8M?t=654)). Keep a fixed shape with `aspect-ratio`, for example `16/9` ([3:39](https://youtu.be/AmY3db_Qs94?t=219)). Add `object-fit: cover`, so a photo is cut and not squeezed (our note). Load a smaller picture on phones with `<picture>` ([1:56](https://youtu.be/AmY3db_Qs94?t=116)).
15. **Let big headings grow with the screen.** `font-size: max(36px, 4vw)` never gets smaller than 36px. The line height grows too: `max(48px, 5vw)` ([9:27](https://youtu.be/OjEg0IBR_ak?t=567)). `clamp(24px, 5vw, 72px)` also sets an upper limit ([1:25](https://youtu.be/xyA-1YBXNB4?t=85)).
16. **Tables get `width: 100%`,** so they fill their column ([15:50](https://youtu.be/l04dDYW-QaI?t=950)).
17. **Follow the color scheme of the user,** or add a theme button ([17:12](https://youtu.be/l04dDYW-QaI?t=1032)).

## Patterns

The property values are from the videos, but the `z-index` numbers are ours. The class names and the short comments are written for this skill.

**Dashboard shell with sidebar** ([built from 11:52](https://youtu.be/l04dDYW-QaI?t=712))

```html
<header class="page-header">
  <div class="header-left">…</div>
  <div class="header-middle">…</div>
  <div class="header-right">…</div>
</header>
<div class="container">
  <aside>…</aside>
  <div class="main-layout">
    <main>…</main>
    <section class="stats">…</section>
    <section class="cards">…</section>
  </div>
</div>
```

```css
.page-header {
  display: flex; justify-content: space-between; position: sticky; top: 0;
  z-index: 10; background: var(--bg-dark);   /* setup: or the page scrolls over the header */
}
.header-middle { flex-grow: 1; max-width: 25%; }

.container { display: flex; gap: 4rem; position: relative; }
aside { position: sticky; top: 80px; align-self: flex-start; }

.main-layout { flex-grow: 1; display: flex; flex-wrap: wrap; gap: 2rem; }
main { flex: 3 1 300px; }              /* the chart is the most important part */
.stats, .cards { flex: 1 1 300px; }

/* last in the file */
@media (max-width: 50rem) {
  .search-field, .button-text { display: none; }
  .header-middle { flex-grow: 0; margin-left: auto; margin-right: 1.5rem; }
  aside {                              /* closed. The menu button switches the class is-open */
    display: none; position: absolute; top: 0; left: -2.5%; height: 100vh; z-index: 5;
    padding: 0 5% 0 2.5%; background: var(--bg-dark);
  }
  aside.is-open { display: block; }
}
```

- `left: -2.5%` and the padding belong to his page, which has a side space of 2.5%. Change them to the side space of your page.
- On a wide screen the sidebar is open. The same button can hide it with `display: none` ([12:15](https://youtu.be/l04dDYW-QaI?t=735)).
- On a long page, the user may open the sidebar after scrolling. Then it is above the visible part. Take `position: fixed; top: 80px; left: 0` for this case (our note).

**Links of a website behind a menu icon** ([7:18](https://youtu.be/-uyI0TjhXdk?t=438), [7:22](https://youtu.be/-uyI0TjhXdk?t=442))

Below 800px the links are hidden and the icon is there. A click opens a column in the accent color, below the header at the right. While it is open, the icon is a cross ([7:26](https://youtu.be/-uyI0TjhXdk?t=446)). A click on the icon or on a link closes it. It is closed when the page opens ([17:51](https://youtu.be/-uyI0TjhXdk?t=1071)). The values are his. The button, its label and the script are ours. In his script a click on a link switches the menu. Here it only closes it, because on a wide screen the menu is not open and must stay closed. The header has `position: relative`.

```html
<button class="menu-icon" aria-expanded="false" aria-controls="menu" aria-label="Menu">☰</button>
<nav id="menu"><a href="#services">Services</a> <a href="#prices">Prices</a> <a class="button" href="#contact">Hire us</a></nav>
```

```css
nav { display: flex; align-items: center; gap: 2.5rem; }
.menu-icon { display: none; }

@media (max-width: 800px) {
  .menu-icon { display: block; }
  nav { display: none; }
  nav.show {
    display: flex; flex-direction: column; gap: 1.25rem; padding: 1.25rem;
    position: absolute; top: 5rem; right: 0; z-index: 5;
    background: var(--accent); border-radius: 0.5rem;
  }
}
```

```js
const icon = document.querySelector(".menu-icon"), nav = document.querySelector("nav");
function setMenu(open) {
  nav.classList.toggle("show", open);
  icon.setAttribute("aria-expanded", open);
  icon.textContent = open ? "✕" : "☰";
}
icon.addEventListener("click", () => setMenu(!nav.classList.contains("show")));
nav.addEventListener("click", () => setMenu(false));
```

**Cards or tables that go from one to many columns** ([16:03](https://youtu.be/l04dDYW-QaI?t=963))

```css
/* Before: always two columns, also on a phone */
.cards-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

/* After: as many columns as fit, all the same width */
.cards-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
}
```

He uses 300px for small cards and 400px for tables. Both are on screen at [16:36](https://youtu.be/l04dDYW-QaI?t=996).

**Two columns that become one** ([12:52](https://youtu.be/PgxT1wItu8M?t=772))

```css
/* Before: two narrow columns on a phone */
.hero { display: flex; gap: 40px; }

/* After: a column that has no room goes to the next row */
.hero {
  display: flex; flex-wrap: wrap; gap: 40px; align-items: center;
  width: 90%; max-width: 1280px; margin: 100px auto;
}
.hero > * { flex: 1; min-width: min(500px, 90vw); }
```

`90vw` is there because the page is 90% wide. For price cards he uses `flex: 1; min-width: 200px` ([9:38](https://youtu.be/OjEg0IBR_ak?t=578)).

**Page that snaps to its sections** ([10:14](https://youtu.be/OjEg0IBR_ak?t=614), [1:45](https://youtu.be/xyA-1YBXNB4?t=105)): an extra for landing pages.

```css
html { scroll-snap-type: y mandatory; }
.section { min-height: 100vh; scroll-snap-align: start; max-width: 1080px; margin: 0 auto; }
```

In the video it is `height`. With `min-height`, a long section on a phone does not run over the next one.

## Check before you finish

- Look at a phone (about 375px), a tablet (about 768px), a laptop and a very wide screen. These widths are only common sizes. Sajid does not give a list.
- There is no horizontal scrollbar at any width.
- No row ends with a big empty space, and no column is only a few words wide.
- The sidebar covers the page on a phone and can be closed.
- The most important part is still the biggest, and it comes first on a phone.
