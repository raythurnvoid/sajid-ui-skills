---
name: ui-spacing
description: Pick padding, margin and gap values for a UI, and group or separate elements with space. Use when you build or fix a layout, card, form, button, list or settings panel, or when a UI looks cramped, cluttered, uneven or random. Gives a rem spacing scale, start values, button padding rules and a step by step way to space a screen.
---

# UI spacing

Space has one main job: it shows what belongs together and what does not ([1:16](https://youtu.be/-O1ds-kPUZg?t=76)). The rules come from Sajid's videos. Each link opens the video at the right second.

## The scale

Take every padding, margin and gap from one scale. Do not invent values like 13px or 30px.

| rem | px (at 16px) | Use it for |
|---|---|---|
| 0.25 | 4 | an icon and its number, a title and its author line |
| 0.5 | 8 | small gap: closely related things, a heading and its description, top and bottom padding of a button |
| 0.75 | 12 | between closely related and medium |
| 1 | 16 | the most used one ([0:58](https://youtu.be/-O1ds-kPUZg?t=58)). Medium gap: rows of a form, cards next to each other, padding, buttons in one group |
| 1.25 | 20 | padding of a card |
| 1.5 | 24 | large gap: groups inside a panel, padding of a panel |
| 2 | 32 | big sections of the screen |

- The steps grow by 0.25rem, which is 4px ([0:50](https://youtu.be/-O1ds-kPUZg?t=50)). The scale is shown at [0:54](https://youtu.be/-O1ds-kPUZg?t=54).
- **Below 1rem groups, 1.5rem or 2rem separates, 1rem is in the middle** (padding, groups of buttons) ([7:10](https://youtu.be/-O1ds-kPUZg?t=430)). It is a tip and not a law. The context decides.
- If you want only three values, take 0.5, 1 and 1.5rem ([10:05](https://youtu.be/-O1ds-kPUZg?t=605)).
- For a whole web page you also need bigger steps. His longer list is 4, 8, 12, 16, 20, 28, 40, 60, 100, 160, 240px ([3:40](https://youtu.be/qyomWr_C_jA?t=220)). All values can be divided by 4. That is also his rule for widths ([8:20](https://youtu.be/NJGLR5gl6m4?t=500)).
- Use rem and not px, so space grows with the user's font size ([0:26](https://youtu.be/-O1ds-kPUZg?t=26)). rem = px / 16 ([4:31](https://youtu.be/qyomWr_C_jA?t=271)).
- Save the steps as variables, so you can try another value fast ([4:38](https://youtu.be/qyomWr_C_jA?t=278)).

## Rules

1. **Be consistent first.** The same kind of gap has the same value everywhere. Even a wrong number looks okay when it is the same on the whole screen. Random numbers never do ([6:20](https://youtu.be/-O1ds-kPUZg?t=380)). If two columns have a 20px gap, do not use 24px or 28px for other columns ([9:18](https://youtu.be/NJGLR5gl6m4?t=558)).
2. **Start too big, then go down.** Start with 1.5rem and make it smaller if needed. Do not start with 0.5rem and go up ([3:41](https://youtu.be/-O1ds-kPUZg?t=221)). You look at one element, but users see the whole screen first ([2:42](https://youtu.be/qyomWr_C_jA?t=162)). A little too much space is better than too little ([7:51](https://youtu.be/-O1ds-kPUZg?t=471)).
3. **The space inside a group is smaller than the space around it.** Equal gaps between all items make the user think about what belongs to what ([1:20](https://youtu.be/-O1ds-kPUZg?t=80)). Give a group the smallest gap that works. Then make the gap to the next group clearly bigger, for example 1rem, or 2rem if there is room ([1:31](https://youtu.be/-O1ds-kPUZg?t=91)).
4. **In a button, the gap between icon and text is never bigger than the side padding.** Good: gap 0.5rem, sides 1rem. Weak: both 0.5rem. Bad: gap 1rem, sides 0.5rem ([1:50](https://youtu.be/-O1ds-kPUZg?t=110)). A bigger inner gap is right only when the parts do different things, like the like and dislike halves of one control ([2:05](https://youtu.be/-O1ds-kPUZg?t=125)).
5. **Start with a side padding of 2 or 3 times the top and bottom padding of a button.** Example: `padding: 0.5rem 1rem`. The context decides ([3:04](https://youtu.be/-O1ds-kPUZg?t=184)). Bigger buttons can have a bit less at the sides: in other videos he takes 16px 28px and 12px 20px ([6:33](https://youtu.be/Kkjpvfwhv-c?t=393), [2:08](https://youtu.be/xyA-1YBXNB4?t=128)). The sides are always bigger. He calls the reason optical weight: letters have different widths, so the left and right sides look busy and need more room. With equal padding the button looks bloated ([2:39](https://youtu.be/-O1ds-kPUZg?t=159)). The same is true for dropdowns and input fields ([8:13](https://youtu.be/-O1ds-kPUZg?t=493)). On a landing page the main button is bigger. For top and bottom he tries 8, 12, 16 and 20px and looks which one fits ([8:54](https://youtu.be/NJGLR5gl6m4?t=534)).
6. **A box with many rows needs the same padding on all sides,** for example 1.25rem on a card ([3:12](https://youtu.be/-O1ds-kPUZg?t=192)).
7. **The gap between cards or buttons is the same as their padding,** in most cases. Cards with 1rem padding get a 1rem gap ([9:03](https://youtu.be/-O1ds-kPUZg?t=543)). Two buttons with 1rem side padding get a 1rem gap ([4:17](https://youtu.be/-O1ds-kPUZg?t=257)). This is for one row. For a grid with several rows, see `ui-cards`.
8. **A heading is not part of its list.** Give it a bigger gap than the list items have, for example 1.25rem above a list with 1rem gaps ([1:09](https://youtu.be/-O1ds-kPUZg?t=69)).
9. **Rows need the same height to look evenly spaced.** A toggle is shorter than a dropdown. With the same gap its row still looks different. Give its row the height of the others ([8:01](https://youtu.be/-O1ds-kPUZg?t=481)).
10. **Put label and control at the two ends of the row** with `justify-content: space-between` ([8:24](https://youtu.be/-O1ds-kPUZg?t=504)). Put the main button of the panel on the right, where people look for it ([8:28](https://youtu.be/-O1ds-kPUZg?t=508)).
11. **Cards in one row have the same width,** also when their texts are not the same length. Use grid, flex or a fixed width ([9:12](https://youtu.be/-O1ds-kPUZg?t=552)). A big icon above the heading of a card needs 1rem below it, not 0.5rem ([9:27](https://youtu.be/-O1ds-kPUZg?t=567)). A small button with only an icon is a real square ([9:40](https://youtu.be/-O1ds-kPUZg?t=580)).
12. **Line height is space too.** It works like a margin on text. Look at the real distance before you add another margin ([5:30](https://youtu.be/qyomWr_C_jA?t=330), [9:54](https://youtu.be/9-oefwZ6Z74?t=594)).
13. **Use real text, not lorem ipsum.** A gap that is right for one card can be wrong for a card with other content ([3:50](https://youtu.be/qyomWr_C_jA?t=230)).
14. **Check at real size.** Zoomed in, a good gap looks too big ([7:51](https://youtu.be/-O1ds-kPUZg?t=471)). If both values look fine and there is room, take the bigger one, like 1.25rem and not 1rem on a card ([3:30](https://youtu.be/-O1ds-kPUZg?t=210)).

## How to space a screen

He does this with a settings panel from [6:33](https://youtu.be/-O1ds-kPUZg?t=393) to [9:51](https://youtu.be/-O1ds-kPUZg?t=591).

1. Give the panel a generous padding: 2rem.
2. Break it into groups, for example: title and description, the options, the buttons ([6:45](https://youtu.be/-O1ds-kPUZg?t=405)).
3. Separate the groups: 1.5rem.
4. Set the gap inside each group: 0.5rem between title and description, 1rem between the option rows.
5. Fix rows with another height, add side padding to the controls (0.5rem to 1rem), align with `space-between`.
6. Look again at the outer padding. Here 2rem was too much in the end, and he takes 1.5rem ([8:38](https://youtu.be/-O1ds-kPUZg?t=518)).
7. Do the same with the other sections. Then separate the big sections with one equal gap: 2rem ([9:45](https://youtu.be/-O1ds-kPUZg?t=585)).

## Before and after

The code is written for this skill. The spacing values are from the video. `display`, `align-items` and class names are only setup, so that `gap` works.

**Settings panel** ([before and after, 9:57](https://youtu.be/-O1ds-kPUZg?t=597))

```css
/* Before: everything 0.5rem. Consistent, but nothing is grouped. */
.panel { padding: 0.5rem; display: grid; gap: 0.5rem; }
.row { display: flex; gap: 0.5rem; }

/* After */
.panel { padding: 1.5rem; display: grid; gap: 1.5rem; }      /* between the groups */
.panel-header { display: grid; gap: 0.5rem; }                /* title and description */
.panel-options { display: grid; gap: 1rem; }                 /* option rows */
.row { display: flex; justify-content: space-between; align-items: center; min-height: 2rem; }
.panel-actions { display: flex; justify-content: flex-end; gap: 1rem; }
```

`min-height: 2rem` gives the toggle row the height of the other rows. In the video the other rows are 2rem high (measured).

**Action row of a post** ([1:20](https://youtu.be/-O1ds-kPUZg?t=80))

```css
/* Before: the same gap between every icon and number */
.actions { display: flex; gap: 0.5rem; }

/* After: icon and number are one group */
.action { display: flex; gap: 0.25rem; }
.actions { display: flex; gap: 1rem; }    /* or 2rem if there is room */
```

**Button with an icon** ([1:47](https://youtu.be/-O1ds-kPUZg?t=107), padding at [3:00](https://youtu.be/-O1ds-kPUZg?t=180))

```html
<button class="button">
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M3 8.5 6.5 12 13 4.5" />
  </svg>
  Save
</button>
```

```css
/* Setup for this button, not a rule of Sajid: here, gap needs a flex box */
.button { display: inline-flex; align-items: center; justify-content: center; }

/* Before: the inner gap is bigger than the sides */
.button { padding: 0.5rem; gap: 1rem; }

/* Before: equal padding, the button looks bloated */
.button { padding: 1rem; gap: 0.5rem; }

/* After */
.button { padding: 0.5rem 1rem; gap: 0.5rem; }
```

**Text in a product card** ([3:53](https://youtu.be/-O1ds-kPUZg?t=233))

Start with 1rem between all rows. This is too much, so go down to 0.75rem. Then bring only title and author closer, down to 0.25rem, because they belong together. Leave the rest.

## Check before you finish

- Every value is on the scale.
- You can name the groups by looking only at the gaps.
- No gap inside a group is as big as the space around the group.
- The same kind of gap has the same value on the whole screen.
- You looked at the screen at 100% zoom with real content.

