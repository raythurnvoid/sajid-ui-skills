---
name: ui-cards
description: Design cards and grids of cards, such as product cards, pricing plans, booking forms, stat cards and blog posts. Use when you build or fix a card, choose a border radius, nest a box in a box, make a whole card clickable, line up pricing cards, or choose between cards and rows. Gives the radius and padding rules, the CSS for each detail, and a test for what belongs on the card.
---

# UI cards

A card is everything about one thing, grouped together ([0:16](https://youtu.be/FAGDMbL5SHQ?t=16)). The rules come from Sajid's videos. Each link opens the video at the right second.

## Is it a card?

- **It must make sense alone.** Move it to another page in your head. If it is still clear, it is a card. A menu is not a card, even with a box, border and shadow ([0:52](https://youtu.be/FAGDMbL5SHQ?t=52)).
- **Take the box away.** If the content falls apart without the box, fix the layout first. A box makes any content look organized, so it can hide a bad layout ([0:21](https://youtu.be/FAGDMbL5SHQ?t=21), [0:34](https://youtu.be/FAGDMbL5SHQ?t=34)). His bad example is a list of labels like "Price: $91 per night", all with the same size and gap. In the good one the title and "$91" are big and bold. "a night", the rating and the bed are small, gray and close together. The button takes the full width ([0:22](https://youtu.be/FAGDMbL5SHQ?t=22)).
- **A box is not always needed.** An image with its own edge and neat text under it already reads as a card. Without the box the text also gets more room ([0:40](https://youtu.be/FAGDMbL5SHQ?t=40), [5:18](https://youtu.be/FAGDMbL5SHQ?t=318)). A radius and a shadow on the image already make a big difference ([4:32](https://youtu.be/xyA-1YBXNB4?t=272)).

**Cards or rows?** Ask what the user is doing right now ([7:19](https://youtu.be/FAGDMbL5SHQ?t=439)).

| The user | Use | Example |
|---|---|---|
| picks with the eyes | cards | video thumbnails, album covers |
| compares numbers or reads names | rows, with the numbers in one column | flights by price, songs, search results |

The same content can need both: YouTube has a grid when you browse and rows when you search ([7:11](https://youtu.be/FAGDMbL5SHQ?t=431)). The rule is at [7:30](https://youtu.be/FAGDMbL5SHQ?t=450). The flight example is at [6:58](https://youtu.be/FAGDMbL5SHQ?t=418). As rows, each flight has the time at the left in bold, the airline and the duration in gray, and the price at the right edge ([7:04](https://youtu.be/FAGDMbL5SHQ?t=424)). A list of songs has a quiet number, the name, and the length at the right edge ([7:24](https://youtu.be/FAGDMbL5SHQ?t=444)).

## Radius and padding

| Case | Value | Video |
|---|---|---|
| Radius of a card | A brand choice, not a question of size. Sharp looks serious, round looks friendly. He shows Vercel 6px, Stripe 8px, Apple 28px. | [1:32](https://youtu.be/FAGDMbL5SHQ?t=92) |
| Padding of a card | Start with at least the radius. Radius 48 with padding 8 lets the content poke out of the corner. | [3:15](https://youtu.be/FAGDMbL5SHQ?t=195) |
| Box in a box, small gap | inner radius = outer radius - padding | [2:18](https://youtu.be/FAGDMbL5SHQ?t=138) |
| Box in a box, big gap | The formula gives 0 or less. Use 8px, 12px or what looks right. | [2:38](https://youtu.be/FAGDMbL5SHQ?t=158) |
| Image or panel in a card | outer 1.5rem, padding 1rem, inner 0.5rem | [10:24](https://youtu.be/-O1ds-kPUZg?t=624) |

One line does both cases, because `max()` takes the bigger number ([2:57](https://youtu.be/FAGDMbL5SHQ?t=177)):

```css
.card { --radius: 0.75rem; --pad: 1.5rem; border-radius: var(--radius); padding: var(--pad); }
.card .field { border-radius: max(0.75rem, calc(var(--radius) - var(--pad))); }
```

For softer corners like app icons there is a new property: `corner-shape: squircle;` next to `border-radius` ([3:21](https://youtu.be/FAGDMbL5SHQ?t=201)).

## Rules

1. **The strongest card is for the most interactive element.** On a detail page the booking form gets the lighter fill and the shadow. An info box gets only a thin border ([1:14](https://youtu.be/FAGDMbL5SHQ?t=74), [1:27](https://youtu.be/FAGDMbL5SHQ?t=87)).
2. **Delete every field that does not help the click.** For each one ask: would users still click without this? On a listing card only photo, title, price, rating and one badge are left. Host, description and amenities stay on the detail page ([4:46](https://youtu.be/FAGDMbL5SHQ?t=286), [5:02](https://youtu.be/FAGDMbL5SHQ?t=302)).
3. **Answer the worry right beside the button.** People get nervous before a click. Write "You won't be charged yet", "All fees included", "Cancel anytime" or "No card needed", if it is true for the product ([3:54](https://youtu.be/FAGDMbL5SHQ?t=234), [4:17](https://youtu.be/FAGDMbL5SHQ?t=257)).
4. **Keep the main form in view on a long page** with `position: sticky` ([4:27](https://youtu.be/FAGDMbL5SHQ?t=267)). On the same page a long list shows only its first items, with icons, and a quiet button "Show all 9 amenities" ([4:24](https://youtu.be/FAGDMbL5SHQ?t=264)).
5. **Do not put padding around the photo.** It makes the photo smaller. Put the padding only on the text ([5:12](https://youtu.be/FAGDMbL5SHQ?t=312)).
6. **Plan for missing and long content.** Cut a long title with "…", so the rating keeps its place. For this the card needs `min-width: 0`. Without it a long title makes the card wider and the "…" never comes. He shows it in a flex row ([7:18](https://youtu.be/3OxMNHG4usM?t=438)). In a grid with `1fr` columns it is the same (our test). Show a placeholder of the same size when there is no image. Show "New" and not "0.0" when there is no rating ([5:30](https://youtu.be/FAGDMbL5SHQ?t=330) to [5:49](https://youtu.be/FAGDMbL5SHQ?t=349)). The `ui-states` skill has more on this.
7. **An icon on a photo must work on bright and dark photos.** Give it a dark fill and a white edge, or the other way round, or put it in a circle ([5:58](https://youtu.be/FAGDMbL5SHQ?t=358)).
8. **Whole card clickable plus a button on it: lay the button on top.** A button cannot be inside a link ([6:07](https://youtu.be/FAGDMbL5SHQ?t=367)).
9. **In a grid of cards like the YouTube home page, the gap between rows is bigger than the gap between columns.** He usually takes exactly double ([6:17](https://youtu.be/FAGDMbL5SHQ?t=377)).
10. **On a stat card, show one number big** ([6:30](https://youtu.be/FAGDMbL5SHQ?t=390)). A small gray label stands above it, the change beside it. All other parts stay quieter than this number:
    - the trend is one thin gray line with a dot at the end, with no axes, bars or color ([6:39](https://youtu.be/FAGDMbL5SHQ?t=399))
    - the other numbers are in columns, with a small label above each one and thin lines between them, not in boxes ([6:34](https://youtu.be/FAGDMbL5SHQ?t=394))
    - the last row has the time of the update, small on the left, and the only filled button on the right ([6:43](https://youtu.be/FAGDMbL5SHQ?t=403))
    - the polish comes last: gradient, light top edge, rounder corners, more padding ([6:41](https://youtu.be/FAGDMbL5SHQ?t=401))
11. **Mark one plan as the chosen one.** Use a filled button, then a colored border, then a lighter fill. The other plans keep outline buttons ([7:43](https://youtu.be/FAGDMbL5SHQ?t=463)).
12. **Line up prices and buttons of all cards.** If the button is the last thing, `margin-top: auto` pushes it to the bottom of its card. For this the card must be a column: `display: flex; flex-direction: column`. If the features are under the button, use `subgrid` ([8:06](https://youtu.be/FAGDMbL5SHQ?t=486), [8:15](https://youtu.be/FAGDMbL5SHQ?t=495)).
13. **Four equal cards give no place to start. Make one bigger.** A bigger card can also change its layout: in the video the photo goes from above the text to beside it when the card is 416px wide ([8:20](https://youtu.be/FAGDMbL5SHQ?t=500), [8:36](https://youtu.be/FAGDMbL5SHQ?t=516)).
14. **Equal padding can look unequal at the top.** A text line is taller than its letters, and that adds to the padding. `text-box: trim-both cap alphabetic;` cuts the line down to the letters ([3:28](https://youtu.be/FAGDMbL5SHQ?t=208), [3:44](https://youtu.be/FAGDMbL5SHQ?t=224)).
15. **Options to pick from can be cards.** Put them side by side, give each one a lighter fill and an icon that fits the meaning, like a shield for "Safe" ([7:23](https://youtu.be/wcZ6jSlZqDc?t=443), [7:29](https://youtu.be/wcZ6jSlZqDc?t=449)). Make the number or name easy to spot, and mark the selected one ([8:36](https://youtu.be/qyomWr_C_jA?t=516)).
16. **When something becomes a card, arrange its content again.** Use the free corners. He moves the avatar to the top right and removes the row with the name ([6:29](https://youtu.be/wcZ6jSlZqDc?t=389)). Cards in one column get the same width ([7:54](https://youtu.be/wcZ6jSlZqDc?t=474)). A button that feels out of place goes to the right end of its row, and the row gets the same lighter fill as the options above it ([7:38](https://youtu.be/wcZ6jSlZqDc?t=458)).
17. **Small extras for plain cards:** a soft gradient in place of one flat color, a bit lighter at the top left ([8:25](https://youtu.be/qyomWr_C_jA?t=505)). His six "Why choose us?" cards have a thin blue icon, a bold title, one small line and a gray underlined "Learn more" ([8:30](https://youtu.be/qyomWr_C_jA?t=510)). Another extra is a fitting emoji for each line of a list in place of the same dot ([8:32](https://youtu.be/qyomWr_C_jA?t=512)).

A card does not make a design better by itself. Layout and hierarchy inside the card do that ([6:50](https://youtu.be/FAGDMbL5SHQ?t=410)).

## Before and after

The code is written for this skill, from what the video shows. Class names are free.

**Clickable card with a save button** ([6:12](https://youtu.be/FAGDMbL5SHQ?t=372)). The three CSS rules are on screen at [6:13](https://youtu.be/FAGDMbL5SHQ?t=373).

```html
<!-- Before: a button inside a link is not valid HTML -->
<a href="/rooms/1"><img src="room.jpg" alt=""><h3>Room in Asheville</h3><button>Save</button></a>

<!-- After: link and button are neighbors -->
<article class="card">
  <img src="room.jpg" alt="">
  <h3><a href="/rooms/1">Room in Asheville</a></h3>
  <button type="button" class="save">Save</button>
</article>
```

```css
.card { position: relative; }
.card a::after { content: ""; position: absolute; inset: 0; }   /* the link covers the card */
.card button { position: relative; z-index: 1; }                /* the button is above the link */
```

To put the button in the corner of the photo, use `position: absolute` with `top` and `right`. The `z-index` stays.

**Photo and missing photo** ([5:36](https://youtu.be/FAGDMbL5SHQ?t=336))

```css
/* Before: no photo, and the text jumps up */
.photo { width: 100%; }

/* After: the box has its size before the image is there */
.photo { width: 100%; aspect-ratio: 20 / 19; object-fit: cover; background: var(--bg-light); }
```

**Grid gap** ([6:21](https://youtu.be/FAGDMbL5SHQ?t=381))

```css
/* Before */
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }

/* After: row gap is double the column gap */
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem 1rem; }
```

**Pricing cards with the features under the button** ([8:15](https://youtu.be/FAGDMbL5SHQ?t=495)). He names `subgrid` and shows the result. The code is ours.

```css
.plans { display: grid; grid-template-columns: repeat(3, 1fr); column-gap: 1rem; }
.plan {
  display: grid;
  grid-row: span 5;              /* title, description, price, button, features */
  grid-template-rows: subgrid;   /* all plans share the same rows */
  row-gap: 1rem;
}
```

Each plan needs the same number of children as the span.

## Check before you finish

- Without the box, the content still reads as one group.
- Radius and padding fit together, also for a box in a box.
- You removed every field that users do not need for the click.
- You tried a long title, no image, no rating, a very bright and a very dark photo.
- One card or one plan is clearly the first to look at, if the user must choose.
