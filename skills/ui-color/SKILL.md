---
name: ui-color
description: Choose colors for a UI and set up a palette with dark and light mode. Use when you pick background, text, border, primary or alert colors, write color variables, convert dark mode to light mode, choose between HEX, HSL and OKLCH, or when a UI looks like a rainbow, too gray, too harsh or has weak contrast. Gives lightness values for each role and a step by step way from gray to color.
---

# UI color

A UI needs only a few colors, in many shades ([0:34](https://youtu.be/vvPklRN0Tco?t=34)). The hard part is to stop playing and pick something that works ([0:14](https://youtu.be/vvPklRN0Tco?t=14)). The rules come from Sajid's videos. Each link opens the video at the right second.

## The colors you need

| Group | Use it for | Video |
|---|---|---|
| Neutral: `bg-dark`, `bg`, `bg-light`, `border`, `text`, `text-muted` | most of the UI | [0:21](https://youtu.be/vvPklRN0Tco?t=21) |
| One primary (brand) color | the main action, a bit of character. The second action stays neutral ([0:29](https://youtu.be/vvPklRN0Tco?t=29)) | [0:24](https://youtu.be/vvPklRN0Tco?t=24) |
| Semantic: `danger`, `warning`, `success`, `info` | to show a state. In his cards the heading has this color: "Payment failed" in red, "Plan expires soon" in yellow. The card and the text stay neutral ([0:31](https://youtu.be/vvPklRN0Tco?t=31)). A short alert on top of the page can also be filled with the color, with an icon, a bold title and light text ([7:34](https://youtu.be/vvPklRN0Tco?t=454)) | [0:30](https://youtu.be/vvPklRN0Tco?t=30) |

## The neutral palette

He starts with dark mode. Hue and saturation are 0, so only the lightness changes. The code is at [4:47](https://youtu.be/vvPklRN0Tco?t=287).

| Name | Dark | Light | Use it for |
|---|---|---|---|
| `--bg-dark` | `hsl(0 0% 0%)` | `hsl(0 0% 90%)` | page |
| `--bg` | `hsl(0 0% 5%)` | `hsl(0 0% 95%)` | cards and other surfaces |
| `--bg-light` | `hsl(0 0% 10%)` | `hsl(0 0% 100%)` | raised or most important parts |
| `--text` | `hsl(0 0% 95%)` | `hsl(0 0% 5%)` | headings, important text |
| `--text-muted` | `hsl(0 0% 70%)` | `hsl(0 0% 30%)` | the rest of the text |
| `--border` | `hsl(0 0% 30%)` | 53% lightness, see the next table | thin line, visible but not distracting ([5:34](https://youtu.be/vvPklRN0Tco?t=334)). For the edge of a card in light mode, see `ui-depth` |

These values are a start and not a law. In a dashboard he tints all grays a little with blue ([1:25](https://youtu.be/H0hhK4wP7pU?t=85)).

## Borders, primary and alert colors

These are the values of his finished palette, with a purple hue ([dark](https://youtu.be/vvPklRN0Tco?t=565), [light](https://youtu.be/vvPklRN0Tco?t=563)). Take your own hue for the first four. `--secondary` has the opposite hue of `--primary`. In his tool the primary button gets this color on hover ([7:32](https://youtu.be/vvPklRN0Tco?t=452)).

| Name | Dark | Light |
|---|---|---|
| `--border` | `hsl(253 11% 30%)` | `hsl(252 8% 53%)` |
| `--border-muted` | `hsl(254 16% 20%)` | `hsl(252 11% 65%)` |
| `--primary` | `hsl(254 63% 78%)` | `hsl(258 34% 35%)` |
| `--secondary` | `hsl(68 35% 58%)` | `hsl(64 100% 12%)` |
| `--danger` | `hsl(9 26% 64%)` | `hsl(9 21% 41%)` |
| `--warning` | `hsl(52 19% 57%)` | `hsl(52 23% 34%)` |
| `--success` | `hsl(146 17% 59%)` | `hsl(147 19% 36%)` |
| `--info` | `hsl(217 28% 65%)` | `hsl(217 22% 41%)` |

- The same colors in OKLCH show the system. Primary: lightness 0.76 in dark and 0.4 in light mode, chroma 0.1. All four alert colors: 0.7 and 0.5, chroma 0.05, and only the hue changes: 30, 100, 160, 260 ([light](https://youtu.be/vvPklRN0Tco?t=459), [dark](https://youtu.be/vvPklRN0Tco?t=567)).
- The label on a primary button is dark in dark mode and light in light mode ([7:25](https://youtu.be/vvPklRN0Tco?t=445), [7:31](https://youtu.be/vvPklRN0Tco?t=451)).

## Rules

1. **Design in gray first.** Add color only where it means something: the main action, data, or what is switched on. Color everywhere means nothing ([1:51](https://youtu.be/H0hhK4wP7pU?t=111), [2:04](https://youtu.be/H0hhK4wP7pU?t=124)).
2. **Grays plus one color that you chose beat a rainbow.** Two at most. For a website he counts at least four colors: black, white and two accents ([7:04](https://youtu.be/OjEg0IBR_ak?t=424)). Do not use the purple gradient that AI pages have ([2:45](https://youtu.be/DBJoepxxQdg?t=165), [3:14](https://youtu.be/DBJoepxxQdg?t=194)). Use the accent for about 5 or 10 percent of the page ([14:35](https://youtu.be/NJGLR5gl6m4?t=875)). On his own landing page the two accents are on buttons, borders, gradients and single words of a heading ([7:13](https://youtu.be/OjEg0IBR_ak?t=433)).
3. **Make shades with the lightness only.** Keep hue and saturation. For a button hover, change only the L value. In his button example the color gets lighter ([0:30](https://youtu.be/AmY3db_Qs94?t=30), [0:37](https://youtu.be/AmY3db_Qs94?t=37)). In the website palette below it gets darker. Hover and gradients are where you need shades most ([0:42](https://youtu.be/vvPklRN0Tco?t=42)).
4. **Do not write a palette in HEX or RGB.** Three grays that look related have codes that do not look related. In HSL or OKLCH you see the steps ([0:50](https://youtu.be/vvPklRN0Tco?t=50)).
5. **Lighter means closer to the user.** Use the lightest background only for important things, such as the active tab ([2:13](https://youtu.be/vvPklRN0Tco?t=133), [6:42](https://youtu.be/9-oefwZ6Z74?t=402)). This is true in light mode too: the page is the darkest and the top element is white, because light comes from above ([2:48](https://youtu.be/vvPklRN0Tco?t=168)).
6. **Use two text colors, not one.** High contrast for headings and important text, muted for the rest ([2:19](https://youtu.be/vvPklRN0Tco?t=139)). White on black cannot get stronger. So make the other text weaker, for example 60% lightness ([2:50](https://youtu.be/9-oefwZ6Z74?t=170), [3:00](https://youtu.be/9-oefwZ6Z74?t=180)).
7. **No 100% white for headings in dark mode.** It is too harsh. Take 95% ([2:31](https://youtu.be/vvPklRN0Tco?t=151)).
8. **Name backgrounds by lightness, text by role.** `bg-dark` is the darkest in both modes, so the name stays true. `text-light` would be wrong in one of the modes, so use `text` and `text-muted` ([2:57](https://youtu.be/vvPklRN0Tco?t=177), [3:07](https://youtu.be/vvPklRN0Tco?t=187)).
9. **Never show a state with color only.** About 1 in 12 men is colorblind. Add an icon and a message ([6:08](https://youtu.be/3OxMNHG4usM?t=368)).
10. **Offer light mode, or follow the system theme.** Most users use it ([6:57](https://youtu.be/H0hhK4wP7pU?t=417)).
11. **Check every color again in the other mode.** A yellow chart line is good on dark and hard to see on white. There he takes blue ([7:06](https://youtu.be/H0hhK4wP7pU?t=426)). An accent for text or buttons needs more lightness on dark: `hsl(229 100% 59%)` becomes `hsl(229 100% 79%)` ([2:36](https://youtu.be/AmY3db_Qs94?t=156)).
12. **Do not follow the psychology of colors.** The colors must be legible and must not overwhelm the user ([4:56](https://youtu.be/qyomWr_C_jA?t=296)). Two accents do not get the same space. In his sample, white text stands on a wide blue bar, and yellow is only a thin stripe at its left ([5:13](https://youtu.be/qyomWr_C_jA?t=313)).

## From dark mode to light mode

1. New lightness = 100 - old lightness. Hue and saturation stay ([2:39](https://youtu.be/vvPklRN0Tco?t=159), [11:30](https://youtu.be/9-oefwZ6Z74?t=690)). It works for tinted colors too: a blue card with 10 / 70 / 90% lightness (card, text, title) becomes 90 / 30 / 10% ([12:10](https://youtu.be/9-oefwZ6Z74?t=730)).
2. This is only the start. Now the page is the lightest and the top element is the darkest. Swap `bg-dark` and `bg-light` ([4:36](https://youtu.be/vvPklRN0Tco?t=276)).
3. Look at the result and fix by eye.
4. Copy every other variable into the light theme too (border, gradient, highlight). A missing one keeps the dark value, and you get a black card on a light page ([6:02](https://youtu.be/vvPklRN0Tco?t=362)).

## Add color

- **Tint the neutrals.** When contrast is right in gray, add a little saturation and pick one hue. Low saturation looks neutral, high saturation looks vibrant. The hue makes it warm or cool ([7:13](https://youtu.be/vvPklRN0Tco?t=433)). Change only the hue and keep the lightness ([8:20](https://youtu.be/OCgt_ESKHk4?t=500)).
- **A colored card** uses one hue in three lightness steps: `hsl(222 76% 10%)` card, `hsl(222 76% 70%)` text, `hsl(222 76% 90%)` title ([5:58](https://youtu.be/9-oefwZ6Z74?t=358) to [6:22](https://youtu.be/9-oefwZ6Z74?t=382)). If the smaller text is hard to read on the card, make it a bit lighter ([6:18](https://youtu.be/9-oefwZ6Z74?t=378)).
- **Four colors from one hue,** for a page with more personality ([0:53](https://youtu.be/AmY3db_Qs94?t=53)). He moves 60 degrees to both sides ([1:20](https://youtu.be/AmY3db_Qs94?t=80)):

| Color | Light mode | Dark mode |
|---|---|---|
| primary (background) | `hsl(H 50% 90%)` | `hsl(H 50% 10%)` |
| secondary (text) | `hsl(H 50% 10%)` | `hsl(H 50% 90%)` |
| tertiary (a bit of personality) | `hsl(H-60 80% 20%)` | `hsl(H-60 80% 80%)` |
| accent (important elements) | `hsl(H+60 80% 20%)` | `hsl(H+60 80% 80%)` |

- **A ready palette,** for a website. He takes one from the trending list on Coolors ([14:05](https://youtu.be/NJGLR5gl6m4?t=845)). Then each color gets a role. The example is a travel page with photos, because photos bring color too ([13:59](https://youtu.be/NJGLR5gl6m4?t=839)):

| Role | Example | Rule |
|---|---|---|
| primary | `#283618`, dark green | the default color for text ([14:15](https://youtu.be/NJGLR5gl6m4?t=855)) |
| secondary | `#FEFAE0`, cream | the background. A dark primary needs a light secondary ([14:23](https://youtu.be/NJGLR5gl6m4?t=863)) |
| accent | `#606C38`, olive | buttons, icons, graphics, about 5 or 10 percent ([14:35](https://youtu.be/NJGLR5gl6m4?t=875)). In the example one section also has it as background, with the colors the other way round: cream heading, and four equal cream cards in one row with only a title and two lines of text ([14:43](https://youtu.be/NJGLR5gl6m4?t=883)) |
| accent 2 | `#283618`, dark green | hover, a darker shade of the accent. The label stays white ([14:47](https://youtu.be/NJGLR5gl6m4?t=887), [14:57](https://youtu.be/NJGLR5gl6m4?t=897)) |

To try hues with your eyes, use the free color tools on [his site](https://www.iamsajid.com).

## Gradients

When a flat color is not enough, a gradient of two colors helps ([0:21](https://youtu.be/xyA-1YBXNB4?t=21)). You mostly need the linear one: an angle, then two colors with a start and an end ([0:34](https://youtu.be/xyA-1YBXNB4?t=34)). It works well on borders and buttons ([0:44](https://youtu.be/xyA-1YBXNB4?t=44)). His demo has it on the heading, the text and the border at once, and says "don't overuse it like this" ([0:30](https://youtu.be/xyA-1YBXNB4?t=30)). For cards, see `ui-depth`.

```css
/* a line in two colors: the first layer covers the inside, the second one shows at the border */
.gradient-line {
  border: 1px solid transparent; border-radius: 8px;
  background: linear-gradient(var(--bg), var(--bg)) padding-box, linear-gradient(45deg, var(--color-1), var(--color-2)) border-box;
}
/* text in two colors */
.gradient-text { background: linear-gradient(45deg, var(--color-1), var(--color-2)); background-clip: text; color: transparent; }
```

## HSL or OKLCH

| | HSL | OKLCH |
|---|---|---|
| Order | hue, saturation, lightness | lightness, chroma, hue |
| Hue | 0 to 360 | 0 to 360, but shifted by about 25 to 40 |
| Strength | 0 to 100% | 0 to 0.4. In a UI you rarely need more than 0.15 or 0.2 |
| Lightness | 0 to 100% | 0 to 1 |

- Ranges: [7:46](https://youtu.be/vvPklRN0Tco?t=466) to [8:20](https://youtu.be/vvPklRN0Tco?t=500).
- In HSL the very dark and very light shades lose their color. In OKLCH the steps look more natural ([8:36](https://youtu.be/vvPklRN0Tco?t=516)). Tailwind v4 uses OKLCH ([8:26](https://youtu.be/vvPklRN0Tco?t=506)).
- HSL is still fine ([9:20](https://youtu.be/vvPklRN0Tco?t=560)). His theme has both: HSL first as the fallback, then OKLCH with the same names ([9:25](https://youtu.be/vvPklRN0Tco?t=565)).
- Do not copy lightness numbers from HSL to OKLCH. The same number is darker in OKLCH: 10% is a dark gray in HSL, and 0.1 is nearly black in OKLCH (seen at [8:37](https://youtu.be/vvPklRN0Tco?t=517)).

## Before and after

**One gray for all, no theme.** The code after is from [4:47](https://youtu.be/vvPklRN0Tco?t=287) and [4:58](https://youtu.be/vvPklRN0Tco?t=298), shortened. The code before is ours.

```css
/* Before */
body { background: #000; color: #fff; }
.card { background: #0d0d0d; }
.card h2 { color: #fff; }

/* After */
:root {
  --bg-dark: hsl(0 0% 0%);  --bg: hsl(0 0% 5%);  --bg-light: hsl(0 0% 10%);
  --text: hsl(0 0% 95%);    --text-muted: hsl(0 0% 70%);
}
@media (prefers-color-scheme: light) {
  :root {
    --bg-dark: hsl(0 0% 90%);  --bg: hsl(0 0% 95%);  --bg-light: hsl(0 0% 100%);
    --text: hsl(0 0% 5%);      --text-muted: hsl(0 0% 30%);
  }
}
body { background: var(--bg-dark); color: var(--text-muted); }
.card { background: var(--bg); }
.card h2 { color: var(--text); }
.card button { background: var(--bg-light); color: var(--text); }
```

For a theme button, put the light values in `body.light` and switch the class with one line: `document.body.classList.toggle("light")` ([4:54](https://youtu.be/vvPklRN0Tco?t=294)).

**Dashboard with too much color** ([1:10](https://youtu.be/H0hhK4wP7pU?t=70) to [1:59](https://youtu.be/H0hhK4wP7pU?t=119))

- Before: the same blue on the export button, the active tab, the page numbers and the bars.
- After: blue only for the bars and the checked boxes. Button, tabs and page numbers are gray.

## Check before you finish

- Every color is a variable, in a format where you can read the lightness.
- The page works in gray. Each color that you added has a job.
- Page, card and raised element have three different lightness steps, and the raised one is the lightest in both modes.
- You looked at both modes, first of all at the primary color and the button hover ([7:28](https://youtu.be/vvPklRN0Tco?t=448)).
- No state is shown by color alone.
