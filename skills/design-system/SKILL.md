---
name: design-system
description: Set up a small design system for a site or app - CSS variables for color, type and spacing, a reset, global styles, a few utility classes and reusable components. Use when you start a project, when styles are repeated or full of fixed values, when the same section is copied by hand, or when a UI looks different from page to page. Gives a starter stylesheet and rules for components.
---

# Design system

A design system is a collection of elements that repeat ([3:57](https://youtu.be/Kkjpvfwhv-c?t=237)). With it the UI looks consistent and is easier to build ([3:27](https://youtu.be/Kkjpvfwhv-c?t=207)). The rules come from Sajid's videos. Each link opens the video at the right second.

## Order of work

From [19:18](https://youtu.be/-uyI0TjhXdk?t=1158):

0. **Design first,** at least a sketch of the page.
1. **List the parts that repeat.** Buttons, cards, sections, header, footer.
2. **CSS variables:** colors, fonts, spacing.
3. **Global styles:** reset, body, headings, links, buttons.
4. **Utility classes:** only the few you really use.
5. **Components:** build and style them, then fill them with content.

## How much do you need?

| Project | What the system needs | Video |
|---|---|---|
| Simple website | A type scale, colors, two button types and two link types, spacing, a few components | [3:19](https://youtu.be/qyomWr_C_jA?t=199) |
| Complex app | The same, plus sizes, states (hover, active, disabled) and variants of each component | [3:24](https://youtu.be/qyomWr_C_jA?t=204) |

Start with the basic styles. Add more only when you need them ([5:53](https://youtu.be/-uyI0TjhXdk?t=353)).

## Rules

1. **Find the repeating elements first.** On a product page he finds two types of buttons, three colors, one font, and one kind of section: heading, subheading, two buttons and an image ([4:03](https://youtu.be/Kkjpvfwhv-c?t=243)). In a video app it is the sidebar button, the text button and the card ([4:55](https://youtu.be/Kkjpvfwhv-c?t=295)).
2. **Never write a fixed value like `black` or `40px` in a style.** Use the variables ([5:45](https://youtu.be/-uyI0TjhXdk?t=345)). Later you change one value, and the whole site follows ([7:43](https://youtu.be/OjEg0IBR_ak?t=463)). A dark mode button is also much easier ([8:04](https://youtu.be/OjEg0IBR_ak?t=484)).
3. **One variable holds the complete text style:** weight, size, line height and font ([5:12](https://youtu.be/-uyI0TjhXdk?t=312)).
4. **Make two types of buttons and two types of links:** one for the primary action and one for the secondary action ([5:46](https://youtu.be/qyomWr_C_jA?t=346)). Use the body text size and the accent color for them ([5:43](https://youtu.be/qyomWr_C_jA?t=343)). A marketing page also needs each text style and button in two sizes: big for main sections, small for the others ([4:31](https://youtu.be/Kkjpvfwhv-c?t=271)).
5. **Start the CSS with a reset:** no margin, no padding, `box-sizing: border-box` ([4:55](https://youtu.be/-uyI0TjhXdk?t=295)). Then style headings, links and buttons one time for the whole site ([5:38](https://youtu.be/-uyI0TjhXdk?t=338)).
6. **Keep the utility classes few and name them yourself,** for example container, text align, flex, padding and margin ([6:15](https://youtu.be/-uyI0TjhXdk?t=375)).
7. **Do not copy the same HTML for each section.** Each copy lives on its own. To add one link to the header of ten pages you must edit ten files ([7:50](https://youtu.be/-uyI0TjhXdk?t=470), [8:19](https://youtu.be/-uyI0TjhXdk?t=499)). Make it a component.
8. **Only the things that change are inputs of the component:** heading, details, link, link text, picture. The rest is fixed inside ([9:30](https://youtu.be/-uyI0TjhXdk?t=570)). A footer that is always the same has no inputs ([11:23](https://youtu.be/-uyI0TjhXdk?t=683)).
9. **One component can give more than one look.** A section with text and picture gets one class that turns the direction around for the next section ([7:37](https://youtu.be/-uyI0TjhXdk?t=457)). In a bento grid all cards are the same component with another width ([2:32](https://youtu.be/-uyI0TjhXdk?t=152)). For a before and after comparison, use the same card two times and change icon and text ([2:56](https://youtu.be/-uyI0TjhXdk?t=176)).
10. **Keep the order inside a card the same,** for example heading, details, media ([2:44](https://youtu.be/-uyI0TjhXdk?t=164)).
11. **Repeat layout, fonts, colors and gaps on every page.** People expect things to repeat ([11:03](https://youtu.be/NJGLR5gl6m4?t=663)). Few colors are enough. His example is Netflix with black, white and red ([11:24](https://youtu.be/NJGLR5gl6m4?t=684)).
12. **Put the CSS of a component next to the component.** Only the global styles stay in the shared file. So names do not clash ([14:04](https://youtu.be/-uyI0TjhXdk?t=844)). For a small site, one file for all CSS is simpler ([6:44](https://youtu.be/-uyI0TjhXdk?t=404)).
13. **The content must show without JavaScript.** If a site draws its text with JavaScript only, it is empty without it. That is bad for search and speed ([11:54](https://youtu.be/-uyI0TjhXdk?t=714)). For a mostly static site take a tool that makes static HTML. For a big app take what the team knows ([12:20](https://youtu.be/-uyI0TjhXdk?t=740)).
14. **With Tailwind, set your own colors and fonts first** in `@theme`. It already has a spacing scale ([17:17](https://youtu.be/-uyI0TjhXdk?t=1037)). Put the styles for body, headings, links and buttons in the base layer, so components need fewer classes ([17:44](https://youtu.be/-uyI0TjhXdk?t=1064)).
15. **Use variables and components in the design file too,** not only in the code ([19:09](https://youtu.be/-uyI0TjhXdk?t=1149)).

## Starter stylesheet

The variable values, the reset, the container and the flex row are from the code in the video, which starts at [4:55](https://youtu.be/-uyI0TjhXdk?t=295) and ends at [6:30](https://youtu.be/-uyI0TjhXdk?t=390). The names are from this skill. Change the hue and the fonts to fit your product. For an app, take the sizes from the `ui-typography` and `ui-spacing` skills, and the colors from `ui-color`.

```css
:root {
  /* one hue, only the lightness changes */
  --text: hsl(31, 80%, 10%);
  --text-hover: hsl(31, 80%, 30%);
  --accent: hsl(31, 80%, 70%);
  --page: hsl(31, 80%, 90%);
  --surface: hsl(31, 80%, 100%);

  --font-body: "Noto Sans JP", sans-serif;
  --font-heading: "Fira Sans", sans-serif;
  --type-h1: 600 3rem/1.2em var(--font-heading);
  --type-h2: 600 2rem/1.2em var(--font-heading);
  --type-body: 1rem/1.5em var(--font-body);

  --space-1: 4px;  --space-2: 8px;  --space-3: 16px;  --space-4: 20px;
  --space-5: 40px; --space-6: 80px; --space-7: 160px;
}

* { margin: 0; padding: 0; box-sizing: border-box; }
body { font: var(--type-body); color: var(--text); background: var(--page); }
h1 { font: var(--type-h1); }
h2 { font: var(--type-h2); margin: var(--space-2) 0; }
p { margin: var(--space-2) 0; }
a { color: var(--text); text-decoration: none; }
a:hover { color: var(--text-hover); }

.container { width: 90%; max-width: 1080px; margin: 0 auto; }
.row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-4); }
.row > * { flex: 1; min-width: min(400px, 100%); }
.row.reverse { flex-direction: row-reverse; }
.center { text-align: center; }
```

In the video the row has `min-width: 400px`. `min(400px, 100%)` is added here, so it does not overflow a phone. He uses the same trick in a grid ([16:20](https://youtu.be/l04dDYW-QaI?t=980)).

**Two buttons** ([6:33](https://youtu.be/Kkjpvfwhv-c?t=393)). Both have the same padding, radius and font. The main one is filled. The second one has the page color, and a line and text in the accent color. On hover the main one gets lighter, and the second one gets filled ([6:34](https://youtu.be/Kkjpvfwhv-c?t=394)). The padding and the radius are from the video, the variables are new:

```css
:root { --accent-hover: hsl(31, 80%, 80%); }   /* the accent, 10% lighter */
.button {
  display: inline-block; padding: 16px 28px; border-radius: 30px;
  border: 1px solid var(--accent); font: var(--type-body);
}
.button.small { padding: 12px 20px; }
.button, .button:hover { color: var(--text); }   /* wins over a:hover */
.button-primary { background: var(--accent); }
.button-primary:hover { background: var(--accent-hover); }
.button-secondary { background: var(--page); }
.button-secondary:hover { background: var(--accent); }
```

In the video the text of the second button is blue, like its line. The accent of this starter is too light for text, so the text uses `--text`. With a dark or strong accent, give the second button `color: var(--accent)`, and white text on hover.

**A button with more character** ([2:08](https://youtu.be/xyA-1YBXNB4?t=128)). All buttons share `padding: 12px 20px`, `border-radius: 8px`, font and transition. Then each kind gets one effect of its own:

| Effect | Value | Video |
|---|---|---|
| Glow | `box-shadow: 0 0 16px` in the accent color, `24px` on hover | [2:13](https://youtu.be/xyA-1YBXNB4?t=133) |
| Line in two colors | the border gradient of `ui-color`, 2px. On hover the line gets one color | [2:20](https://youtu.be/xyA-1YBXNB4?t=140) |
| Thicker bottom line | a thin line around the button that is stronger at the bottom | [2:08](https://youtu.be/xyA-1YBXNB4?t=128) |

## Before and after

**Fixed values and variables** ([5:45](https://youtu.be/-uyI0TjhXdk?t=345))

```css
/* Before */
.promo { padding: 40px; background: #efb476; color: black; }
.promo-link { padding: 9px 15px; background: white; }

/* After */
.promo { padding: var(--space-5); background: var(--accent); color: var(--text); }
.promo-link { padding: var(--space-2) var(--space-3); background: var(--surface); }
```

**Copied sections and one component** ([9:30](https://youtu.be/-uyI0TjhXdk?t=570))

```jsx
// Before: the same 12 lines of HTML, four times on the page

// After: one component. The order in the HTML is always text, then picture.
function MediaSection({ heading, details, link, linkText, image, alt, reverse }) {
  return (
    <section className={`container row ${reverse ? "reverse" : ""}`}>
      <div>
        <h2>{heading}</h2>
        <p>{details}</p>
        <a href={link}>{linkText}</a>
      </div>
      <img src={image} alt={alt} />
    </section>
  );
}
```

Because the text comes first in the HTML, it also comes first on a phone, in both directions.

## Check before you finish

- Search the styles for hex codes and px values. They are only in the variables.
- Change the accent color in one place. The whole page follows.
- Each repeated part exists one time in the code.
- There are at most two button styles and two link styles, or each extra one has a reason.
- The page shows its text with JavaScript switched off.
