---
name: ui-typography
description: Choose fonts, font sizes, weights and line heights for a UI or a web page, and save them as text styles. Use when you set up a type scale, style headings, lists, stat numbers or body text, fix text that is hard to read or all looks the same, or when a page has too many font sizes. Gives two ready scales (app UI and landing page) as CSS variables, and line heights for each size.
---

# UI typography

Most UIs are only text and buttons with some icons, so text styles give most of the result ([0:00](https://youtu.be/9-oefwZ6Z74?t=0)). The rules come from Sajid's videos. Each link opens the video at the right second.

## Scale for an app UI

Three sizes with weight and color are enough for a whole UI ([8:01](https://youtu.be/9-oefwZ6Z74?t=481)).

| Style | Size | Weight | Color | Use it for |
|---|---|---|---|---|
| `--h1` | 18px, 1.125rem | bold | `--text` | headings and key elements |
| `--h2` | 16px, 1rem | bold | `--text` | headings and key elements |
| `--p` | 16px, 1rem | regular | `--text` | default text |
| `--p` + muted color | 16px, 1rem | regular | `--text-muted` | secondary information |
| `--p2` + muted color | 14px, 0.875rem | regular | `--text-muted` | secondary information |

The two text colors are in the `ui-color` skill: 95% and 70% lightness in dark mode. In this video he takes 100% and 70%. In the color video he says that 100% is too harsh for headings ([2:31](https://youtu.be/vvPklRN0Tco?t=151)).

The five styles are at [9:14](https://youtu.be/9-oefwZ6Z74?t=554), the code at [10:05](https://youtu.be/9-oefwZ6Z74?t=605):

```css
:root {
  --ff: "Inter", sans-serif;
  /* weight, size / line height, family */
  --h1: bold 1.125rem/1.4em var(--ff);
  --h2: bold 1rem/1.4em var(--ff);
  --p:  1rem/1.4em var(--ff);
  --p2: 0.875rem/1.4em var(--ff);
}
.title { font: var(--h1); }
```

If you need more sizes, these six cover almost every app: 12, 14, 16, 18, 20, 24px ([7:56](https://youtu.be/9-oefwZ6Z74?t=476)).

**How to get your own scale** ([8:50](https://youtu.be/9-oefwZ6Z74?t=530) to [9:12](https://youtu.be/9-oefwZ6Z74?t=552)):

1. Pick a base: 14 or 16px, regular weight, strongest text color.
2. Design everything in the base size.
3. Only when you really need it, go 2px up or down.

For a website he works in the same order. All text starts at the body size ([13:00](https://youtu.be/NJGLR5gl6m4?t=780)). Then the most important text gets bigger, mostly the headings. Then the next one. Most text stays at the body size, and the least important parts get smaller ([13:06](https://youtu.be/NJGLR5gl6m4?t=786) to [13:18](https://youtu.be/NJGLR5gl6m4?t=798)).

## Scale for a landing page

A landing page needs much bigger headings. His example is on screen at [4:50](https://youtu.be/qyomWr_C_jA?t=290).

| Style | Size | Line height |
|---|---|---|
| h1, bold | 4rem | 1em |
| h2, bold | 3rem | 1.2em |
| h3, bold | 2.25rem | 1.2em |
| h4, bold | 1.5rem | 1.6em |
| big text | 1.25rem | 1.6em |
| text | 1rem | 1.6em |
| small text | 0.75rem | 2em |

Next to it he shows a smaller scale for UIs with big titles: headings of 3, 2.25, 1.5 and 1.12rem, text of 1, 0.8 and 0.75rem ([4:51](https://youtu.be/qyomWr_C_jA?t=291)). For most app screens the three sizes of the first scale are enough.

To make another scale from your body size, he uses a type scale website such as typescale.com ([12:43](https://youtu.be/NJGLR5gl6m4?t=763)).

## Rules

1. **Change weight and color before you add a size.** In a social post, the name, the handle and the text can all be 16px. Only the counters are 14px ([8:13](https://youtu.be/9-oefwZ6Z74?t=493), [8:21](https://youtu.be/9-oefwZ6Z74?t=501)).
2. **Define full styles, not a list of sizes.** A style is size plus weight plus lightness. A list with only sizes does not help much, and a list with every mix is too long ([8:28](https://youtu.be/9-oefwZ6Z74?t=508)).
3. **Bigger text needs a smaller line height, smaller text a bigger one.** Headings about 1.2, paragraphs about 1.6, small text about 2 ([5:22](https://youtu.be/qyomWr_C_jA?t=322)). The biggest heading of a landing page can go lower: 1 in the table above, about 1.1 in a simple hero (64px with 72px, [8:34](https://youtu.be/PgxT1wItu8M?t=514)). For the short texts of an app UI he takes 1.4 for all ([10:00](https://youtu.be/9-oefwZ6Z74?t=600)).
4. **Line height is the space under the text.** It grows with the font size. So look first, and add a margin only where the gap is still too small ([9:47](https://youtu.be/9-oefwZ6Z74?t=587), [5:34](https://youtu.be/qyomWr_C_jA?t=334)).
5. **Write sizes in rem.** Users must be able to make the text bigger. rem = px / 16 ([9:33](https://youtu.be/9-oefwZ6Z74?t=573)).
6. **An `h1` tag does not need the h1 style.** Use tags for the structure of the document. Use styles for what the eye must see first ([10:11](https://youtu.be/9-oefwZ6Z74?t=611)). In a stat card the amount gets the `--h1` style and the page title "Dashboard" gets `--h2` ([10:27](https://youtu.be/9-oefwZ6Z74?t=627)).
7. **If big and bold is too harsh, keep it big and lower the weight** ([10:50](https://youtu.be/9-oefwZ6Z74?t=650)).
8. **If small gray text is hard to read, make it a bit bolder.** Check this at real size, because you design zoomed in ([7:41](https://youtu.be/9-oefwZ6Z74?t=461)).
9. **A button with bulky text gets the size of the small text next to it** ([7:31](https://youtu.be/9-oefwZ6Z74?t=451)).
10. **Test numbers that can grow.** `$3,782.48` fits, `$1,633,782.48` touches the chart. Make the font a little smaller, so both fit ([10:57](https://youtu.be/9-oefwZ6Z74?t=657)).
11. **Do not center paragraphs and small text.** It is harder to read. Align it left ([5:14](https://youtu.be/qyomWr_C_jA?t=314)).
12. **All controls use the font of the page.** Dropdowns and buttons keep the browser font and size until you change it, and this looks unfinished ([1:00](https://youtu.be/H0hhK4wP7pU?t=60)).
13. **Break long text into headings and bullet points,** so people can scan it ([5:15](https://youtu.be/9zt__YPULm8?t=315)).

## Which font

- One font per website is the best choice. Two or at most three only with experience ([7:22](https://youtu.be/OjEg0IBR_ak?t=442)).
- Any popular font works. Google Fonts has them for free ([9:28](https://youtu.be/9-oefwZ6Z74?t=568)). He shows Inter, Lexend, Open Sans, Source Sans 3, Work Sans and DM Sans ([4:53](https://youtu.be/qyomWr_C_jA?t=293)). When you are not sure, his five for websites are Inter, Montserrat, DM Sans, Raleway and Roboto ([13:39](https://youtu.be/NJGLR5gl6m4?t=819)).
- **For a landing page that must stand out, pick a font with a job.** Inter for everything says nothing. Take one face with personality for headlines, and one for the body that is easy to read all day ([2:23](https://youtu.be/DBJoepxxQdg?t=143)). `landing-page-design` has two examples.

## Before and after

The code is written for this skill. The values are from the videos.

**Video card** ([0:39](https://youtu.be/9-oefwZ6Z74?t=39) to [3:04](https://youtu.be/9-oefwZ6Z74?t=184))

```css
/* Before: three lines that look the same */
.title, .channel, .views { font: var(--p2); color: var(--text); }

/* After: the title is bigger and bolder, the rest is weaker */
.title { font: var(--h2); color: var(--text); }
.channel, .views { font: var(--p2); color: var(--text-muted); }
```

**Stat card** ([10:21](https://youtu.be/9-oefwZ6Z74?t=621) to [10:27](https://youtu.be/9-oefwZ6Z74?t=627))

```css
/* Before: the style follows the tag */
h1 { font: var(--h1); }                  /* Dashboard */
.label, .amount { font: var(--p); }      /* Account balance, $3,782.48 */

/* After: the style follows what the user looks for */
h1 { font: var(--h2); }
.label { font: var(--p); color: var(--text-muted); }
.amount { font: var(--h1); }
```

**Controls** ([1:00](https://youtu.be/H0hhK4wP7pU?t=60)). The line of code is ours.

```css
button, input, select, textarea { font: inherit; }
```

Note for the code, not a rule of Sajid: a line height in `em` is calculated once and then inherited in px. So give each text its full `font` style. Do not change only `font-size` on a child.

## Check before you finish

- You use 3 to 5 text styles, and each one is a variable.
- One text is clearly the first to read.
- Sizes are in rem, and line heights fit the size.
- You read the smallest text at 100% zoom.
- You tried a long number and a title of two lines.
