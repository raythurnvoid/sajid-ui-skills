---
name: ui-depth
description: Add depth to a flat or boring UI with color layers, shadows, a top highlight and gradients. Use when a screen looks flat, dull or all on one level, when you need shadow variables, a raised selected card, a sunken table or progress bar, a hover shadow, or when shadows do not show in dark mode. Gives three ready shadow levels and the order of work for dark and light mode.
---

# UI depth

Depth is the easy way from an average design to a good one ([8:19](https://youtu.be/wcZ6jSlZqDc?t=499)). It takes two steps: make three or four shades of one color, then make a few shadows ([1:00](https://youtu.be/wcZ6jSlZqDc?t=60)). The rules come from Sajid's videos. Each link opens the video at the right second.

## Step 1: layers

Put a lighter shade on top of a darker one. In dark mode, each step is 0.1 lighter in OKLCH ([0:11](https://youtu.be/wcZ6jSlZqDc?t=11)). In light mode a step of 0.04 is enough.

| Layer | Dark | Light | Example |
|---|---|---|---|
| `--bg-dark`, bottom | `oklch(0.1 0 264)` | `oklch(0.92 0 264)` | page |
| `--bg`, middle | `oklch(0.2 0 264)` | `oklch(0.96 0 264)` | nav bar, card |
| `--bg-light`, top | `oklch(0.3 0 264)` | `oklch(1 0 264)` | search field, selected tab, button |
| `--text` | `oklch(0.96 0 264)` | `oklch(0.15 0 264)` | headings |
| `--text-muted` | `oklch(0.76 0 264)` | `oklch(0.4 0 264)` | the rest of the text |

The values are on screen at [0:32](https://youtu.be/wcZ6jSlZqDc?t=32). The second number is 0, so these are plain grays. You can also use the HSL values of the `ui-color` skill. Do not mix the two sets.

- **You already have a background?** Keep it as the middle layer. Make one darker and one lighter shade from it ([5:51](https://youtu.be/wcZ6jSlZqDc?t=351)).
- **Want color? Do it at the end.** Take tones of one color in place of the grays, in the same order from dark to light, also for the shadows ([5:31](https://youtu.be/wcZ6jSlZqDc?t=331)).

## Step 2: shadows

Each level has three parts: a light line inside the top edge, a dark short shadow and a soft long shadow. Soft and dark together look more real than one shadow ([0:35](https://youtu.be/wcZ6jSlZqDc?t=35)). The full code is on screen at [0:50](https://youtu.be/wcZ6jSlZqDc?t=50).

```css
:root {
  --shadow-s:
    inset 0 1px 2px #ffffff30,  /* top highlight */
    0 1px 2px #00000030,        /* dark shadow */
    0 2px 4px #00000015;        /* soft shadow */
  --shadow-m:
    inset 0 1px 2px #ffffff50,
    0 2px 4px #00000030,
    0 4px 8px #00000015;
  --shadow-l:
    inset 0 1px 2px #ffffff70,
    0 4px 6px #00000030,
    0 6px 10px #00000015;
}
```

- The small and the medium one are enough for most cases ([0:44](https://youtu.be/wcZ6jSlZqDc?t=44)).
- Try them and choose per element. On a nav bar the small one looks the most natural ([0:54](https://youtu.be/wcZ6jSlZqDc?t=54)).
- A shadow color needs transparency ([6:45](https://youtu.be/vvPklRN0Tco?t=405)).

## Rules

1. **Raise what is important, lower what is not.** What feels closer gets more attention ([5:10](https://youtu.be/wcZ6jSlZqDc?t=310), [8:14](https://youtu.be/qyomWr_C_jA?t=494)). In a card, the header and the icon buttons get the lighter shade ([1:18](https://youtu.be/wcZ6jSlZqDc?t=78)). If every block is white with a shadow, all of them ask for attention. Take some back to a darker shade ([4:40](https://youtu.be/wcZ6jSlZqDc?t=280)). A small card can have the small shadow and a big card the big one. In another context it is the other way round ([4:58](https://youtu.be/wcZ6jSlZqDc?t=298)). The accent color can also bring one part forward: one summary card on a dashboard gets a blue line at its edge ([8:19](https://youtu.be/qyomWr_C_jA?t=499)).
2. **Raise the selected option.** Give it a lighter fill plus the small shadow. The other options stay darker ([2:46](https://youtu.be/wcZ6jSlZqDc?t=166)). If the options sit on a card, the three layers are used up. In dark mode, add a fourth shade: his page, card, option and selected option are about 0, 5, 10 and 15% lightness ([3:02](https://youtu.be/wcZ6jSlZqDc?t=182)). In light mode all options are white, and a filled check mark shows the choice ([7:30](https://youtu.be/wcZ6jSlZqDc?t=450)). In another video he shows three ways to mark a card: an outline in the accent color with a dark tint of it as fill, only a white outline, or a small check mark in the top right corner ([4:46](https://youtu.be/-O1ds-kPUZg?t=286)). The other cards stay plain.
3. **When a background gets lighter, make its text and icons lighter too.** If you do not, they look muted ([1:54](https://youtu.be/wcZ6jSlZqDc?t=114)). This is for dark mode.
4. **Remove borders where the color already makes the layer** ([4:52](https://youtu.be/wcZ6jSlZqDc?t=292)). A shadow can also replace a solid border ([8:11](https://youtu.be/qyomWr_C_jA?t=491)), or a thin light line at the top edge plus a dark shadow below ([8:03](https://youtu.be/OCgt_ESKHk4?t=483)). A small tag like "PRO" needs only a lighter fill ([6:33](https://youtu.be/wcZ6jSlZqDc?t=393)).
5. **Light comes from above.** So the top edge is light, the shadow is at the bottom, and a gradient is lighter at the top ([2:16](https://youtu.be/wcZ6jSlZqDc?t=136)).
6. **To push something into the page, turn it around:** a dark inset shadow at the top and a light inset shadow at the bottom, on a slightly darker fill. He does this with a table and with the track of a progress bar. The bar in the track is raised ([5:12](https://youtu.be/wcZ6jSlZqDc?t=312), [5:21](https://youtu.be/wcZ6jSlZqDc?t=321), [6:44](https://youtu.be/wcZ6jSlZqDc?t=404)). Tabs work the same way: the container is pushed in, and the active tab is a raised pill in it ([2:45](https://youtu.be/OCgt_ESKHk4?t=165)). On a click the pill slides to the new tab ([2:38](https://youtu.be/OCgt_ESKHk4?t=158)). `web-animation` has the code.
7. **In dark mode, shadows are weak.** Use a lighter shade for the depth ([1:37](https://youtu.be/H0hhK4wP7pU?t=97)). A bigger shadow on hover works best in light mode ([1:26](https://youtu.be/wcZ6jSlZqDc?t=86)).
8. **Make the gradient from two background shades you already have:** `linear-gradient(0deg, var(--bg), var(--bg-light))`. If it is too much, show only a thin part at rest and all of it on hover ([5:38](https://youtu.be/vvPklRN0Tco?t=338), [5:41](https://youtu.be/vvPklRN0Tco?t=341)).
9. **Test both themes.** Light mode is what most people use, so do not skip it ([1:33](https://youtu.be/wcZ6jSlZqDc?t=93)).

## The other way: border, gradient, highlight, shadow

In the color video he builds the same look with a border in place of the inset line ([5:28](https://youtu.be/vvPklRN0Tco?t=328) to [6:51](https://youtu.be/vvPklRN0Tco?t=411)). Do not use this border and the inset line of `--shadow-s` together. The gradient fits both ways.

| Variable | Dark | Light | Video |
|---|---|---|---|
| `--border-card` | `solid 1px hsl(0 0% 30%)` | `solid 1px` in the card color, so the line is gone | [6:34](https://youtu.be/vvPklRN0Tco?t=394) |
| `--highlight` (top border) | `hsl(0 0% 60%)` | `hsl(0 0% 100%)` | [5:50](https://youtu.be/vvPklRN0Tco?t=350), [6:15](https://youtu.be/vvPklRN0Tco?t=375) |
| `--gradient` | `linear-gradient(0deg, var(--bg) 95%, var(--bg-light))` | the same line | [5:42](https://youtu.be/vvPklRN0Tco?t=342) |
| `--shadow` | `0 2px 2px hsla(0, 0%, 0%, 0.07), 0 4px 4px hsla(0, 0%, 0%, 0.15)` | the same line | [6:51](https://youtu.be/vvPklRN0Tco?t=411) |

```css
.card, .card button {
  border: var(--border-card);
  border-top: 1px solid var(--highlight);   /* after border, or it is lost */
  box-shadow: var(--shadow);
}
.card { background: var(--gradient); }
.card button { background: var(--bg-light); }
```

In light mode, a dark border next to a white highlight looks ugly. That is why the border takes the color of the card there ([6:22](https://youtu.be/vvPklRN0Tco?t=382)).

## Before and after

The code is written for this skill. Class names are free.

**Nav bar with a search field** ([0:00](https://youtu.be/wcZ6jSlZqDc?t=0), code at [0:53](https://youtu.be/wcZ6jSlZqDc?t=53))

```css
/* Before: one color, only outlines */
.nav, .search { background: transparent; border: 1px solid #444; }

/* After */
body    { background: var(--bg-dark); }
.nav    { background: var(--bg);       box-shadow: var(--shadow-s); }
.search { background: var(--bg-light); box-shadow: var(--shadow-s); }
```

**Radio list** ([2:31](https://youtu.be/wcZ6jSlZqDc?t=151) to [3:05](https://youtu.be/wcZ6jSlZqDc?t=185))

- Before: four outlined rows on black.
- First step: the group is on a card. Each option has a lighter fill, a gap and no outline. The selected option is one step lighter ([2:35](https://youtu.be/wcZ6jSlZqDc?t=155)).
- Second step: he splits the text of each option, and the four rows become four cards side by side ([2:41](https://youtu.be/wcZ6jSlZqDc?t=161)). "Medium - 18 pixels (Laptops)" is now "Medium", small and gray, with the radio button beside it. Below it "18px", big and bold with a smaller "px". Then "Laptops", muted.
- Last step: the selected card gets the small shadow ([2:49](https://youtu.be/wcZ6jSlZqDc?t=169)).

**Progress bar** ([6:44](https://youtu.be/wcZ6jSlZqDc?t=404)). He also fixes the text under the bar: "$3,847 remaining of $10,000" becomes a big "$3,847" and a small, muted line below ([6:50](https://youtu.be/wcZ6jSlZqDc?t=410)). He shows the bar without code. The numbers are ours.

```css
.track {
  background: var(--bg-dark);
  padding: 0.25rem;
  border-radius: 99px;
  box-shadow: inset 0 1px 2px #00000030, inset 0 -1px 2px #ffffff70;
}
.track .bar { height: 0.5rem; background: var(--bg-light); border-radius: 99px; box-shadow: var(--shadow-s); }
```

## Check before you finish

- You can name the layers: bottom, middle, top.
- Only the important elements are on the top layer.
- Highlights are at the top and shadows at the bottom, everywhere on the screen. Only sunken elements are the other way round.
- No border is left where the fill already separates the element.
- It works in light and dark mode.
