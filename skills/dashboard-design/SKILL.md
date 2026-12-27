---
name: dashboard-design
description: Design or fix a dashboard, analytics page, admin panel or any screen with numbers, charts, tables and filters. Use when stat numbers have no context, a chart has no scale, filters hide the data, tables are hard to compare, or the whole page looks like browser defaults. Gives an order of work, stat card, chart, filter and table rules, and the parts users expect from a real app.
---

# Dashboard design

People open a dashboard to get an answer, for example how many visitors they had this week ([0:20](https://youtu.be/H0hhK4wP7pU?t=20)). Every rule here makes that answer faster to find. The rules come from Sajid's videos. Each link opens the video at the right second.

## Order of work

Fix one problem at a time. Start with what hurts the user most ([0:12](https://youtu.be/H0hhK4wP7pU?t=12)).

1. **Places:** the data comes first, the filters beside it.
2. **One look:** the same font, radius and grays for everything.
3. **Numbers:** the main ones get something to compare to.
4. **Charts:** scale, exact value, last period.
5. **Controls:** remove the ones that do the same job.
6. **Real app parts:** hover, icons, search, profile, light mode.

## Rules

### Layout

1. **Fix where things go before you fix how they look** ([0:50](https://youtu.be/H0hhK4wP7pU?t=50)). The numbers must be the first thing on the page.
2. **Put the filters in a column on the right, beside the data.** Above the data, they push it down. Below it, the user must scroll down to change a filter and up again to see the result ([0:33](https://youtu.be/H0hhK4wP7pU?t=33)). When the middle scrolls, the sidebar and the filters stay in place ([6:19](https://youtu.be/H0hhK4wP7pU?t=379)).
3. **Put related tables next to each other,** so almost all of the dashboard fits on one screen ([6:52](https://youtu.be/H0hhK4wP7pU?t=412)). Each one has "View all" at the right of its title ([6:55](https://youtu.be/H0hhK4wP7pU?t=415)).

### Look

4. **One font and clear text sizes for the whole page, also in controls.** The browser gives buttons and dropdowns their own font. Then the numbers look cheap, and users trust them less ([0:55](https://youtu.be/H0hhK4wP7pU?t=55)).
5. **Design in gray first.** Then add color only where it has a job: the data and everything that is switched on. Buttons, tabs and page numbers stay gray ([1:54](https://youtu.be/H0hhK4wP7pU?t=114), [2:04](https://youtu.be/H0hhK4wP7pU?t=124)).
6. **In dark mode, make cards one step lighter than the page.** Shadows are weak there ([1:34](https://youtu.be/H0hhK4wP7pU?t=94)). A thin border is enough. Use space instead of thick borders to separate things ([1:30](https://youtu.be/H0hhK4wP7pU?t=90)).
7. **In light mode, make the page darker and the main cards white** ([4:30](https://youtu.be/wcZ6jSlZqDc?t=270)). Then make some parts quieter, for example the table with a darker shade and the chart between table and cards ([4:42](https://youtu.be/wcZ6jSlZqDc?t=282)).
8. **One radius for all controls and a bigger one for cards** ([1:47](https://youtu.be/H0hhK4wP7pU?t=107)).

### Numbers

9. **The number is the biggest text. The label is small and gray** ([2:27](https://youtu.be/H0hhK4wP7pU?t=147)). The page title is only medium ([10:21](https://youtu.be/9-oefwZ6Z74?t=621)).
10. **A main number alone means nothing. Is 24k visitors good or bad? Add something to compare to:** the change, "vs last week", and a small line ([2:16](https://youtu.be/H0hhK4wP7pU?t=136), [4:01](https://youtu.be/H0hhK4wP7pU?t=241)). The numbers in a table do not need this. There, people compare the rows.
11. **Say if the change is good, not only if it goes up.** Lower bounce rate is good, lower visit time is bad. The arrow shows the direction, a brighter or dimmer gray shows good or bad ([2:37](https://youtu.be/H0hhK4wP7pU?t=157)). With color it works too: the same +100% is green for views and red for bounces ([3:24](https://youtu.be/H0hhK4wP7pU?t=204)).
12. **Test long values.** $3,782.48 can become $1,633,782.48. Leave space, or take a smaller size ([10:57](https://youtu.be/9-oefwZ6Z74?t=657)). If a big bold number is too loud, keep the size and lower the weight ([10:50](https://youtu.be/9-oefwZ6Z74?t=650)).

### Charts

13. **A chart answers a question in one second** ([4:53](https://youtu.be/H0hhK4wP7pU?t=293)). Test it with a real one: how many visitors on Sunday?
14. **Add three things:** an axis with soft grid lines, a tooltip with the exact number, and the last period as a dashed gray line ([4:25](https://youtu.be/H0hhK4wP7pU?t=265)). Beside the title, a filled dot names this period and an empty circle the last one ([4:27](https://youtu.be/H0hhK4wP7pU?t=267)).
15. **Color the current period, keep the last period gray.** A thin blue line has weak contrast in dark mode, so he takes yellow there ([4:43](https://youtu.be/H0hhK4wP7pU?t=283)). In light mode it is blue, because yellow is hard to see on white ([7:06](https://youtu.be/H0hhK4wP7pU?t=426)). Below the line, the color fades out to the bottom ([4:29](https://youtu.be/H0hhK4wP7pU?t=269)).
16. **Do not show a wall of numbers where a chart is easier.** The clean version is easy to design, the one with axes and context is easy to use ([3:46](https://youtu.be/OCgt_ESKHk4?t=226)).

### Controls

17. **Remove each control that does the same job as another one.** A device filter next to a Devices tab, three ways to pick a date ([5:03](https://youtu.be/H0hhK4wP7pU?t=303)). Each extra control is one more thing to read ([5:18](https://youtu.be/H0hhK4wP7pU?t=318)).
18. **Changes work at once.** Then you do not need an Apply button ([5:29](https://youtu.be/H0hhK4wP7pU?t=329)). Do not offer a chart type picker when you can pick the right chart yourself ([5:08](https://youtu.be/H0hhK4wP7pU?t=308)).
19. **Take the right kind of control.** A toggle is for on or off. A small line under its name says what it does: "Compare period, vs. previous 7 days" ([5:42](https://youtu.be/H0hhK4wP7pU?t=342)). Checkboxes are for more than one choice. A slider gets words at both ends, like "Faster" and "Accurate", and the value between them, like "82%" ([5:39](https://youtu.be/H0hhK4wP7pU?t=339), [5:49](https://youtu.be/H0hhK4wP7pU?t=349)). Style them all. No browser defaults ([5:14](https://youtu.be/H0hhK4wP7pU?t=314)).

### Tables

20. **Numbers go to the right side of their column,** so people can compare them from top to bottom ([6:22](https://youtu.be/H0hhK4wP7pU?t=382)).
21. **Rows get a hover state,** so the user does not lose the place ([6:19](https://youtu.be/H0hhK4wP7pU?t=379)). In another list the row gets a soft gray background and bold text ([3:47](https://youtu.be/OCgt_ESKHk4?t=227)). Below the table: "1 to 5 of 42 pages", and "…" for page numbers that you leave out, like 1 2 3 … 9 ([6:25](https://youtu.be/H0hhK4wP7pU?t=385)).
22. **Use rows, not cards, for things people compare** ([6:55](https://youtu.be/FAGDMbL5SHQ?t=415)).
23. **Add the logo of known sites or brands.** People find Google faster by its logo ([6:47](https://youtu.be/H0hhK4wP7pU?t=407)). A filled header row and thin lines between the rows are enough. Use a color for the status and tags for the types ([8:34](https://youtu.be/qyomWr_C_jA?t=514)). In his dark example only the amounts are bold. The other cells are regular, and a second line in a cell is small and gray ([11:12](https://youtu.be/9-oefwZ6Z74?t=672)).
24. **A short list of counts is not a table.** "Upcoming 06, Open 58, Closed 69": one row for each, a small dot in its own shade, the word in gray, the number at the right edge ([10:36](https://youtu.be/9-oefwZ6Z74?t=636)).

### What a real app has

25. **Hover state on everything you can click** ([6:13](https://youtu.be/H0hhK4wP7pU?t=373)).
26. **Sidebar:** workspace switcher and search with its shortcut (⌘K) at the top, links with icons in groups with a small label ([6:44](https://youtu.be/H0hhK4wP7pU?t=404)), then settings and a profile with photo at the bottom, where most people look for them ([6:26](https://youtu.be/H0hhK4wP7pU?t=386), [6:40](https://youtu.be/H0hhK4wP7pU?t=400)).
27. **Breadcrumbs,** so people know where they are ([6:31](https://youtu.be/H0hhK4wP7pU?t=391)).
28. **Light and dark mode,** or at least follow the system ([7:03](https://youtu.be/H0hhK4wP7pU?t=423)).

## Example: the page from the video

The finished page is at [7:03](https://youtu.be/H0hhK4wP7pU?t=423) in dark mode and at [7:08](https://youtu.be/H0hhK4wP7pU?t=428) in light mode. The first version is at [0:25](https://youtu.be/H0hhK4wP7pU?t=25). Colors and widths are measured on the frames, so they are about right.

| Part | Dark | Light |
|---|---|---|
| Page | `#020308` | `#E3EBF5` |
| Cards, sidebar, filter column | `#0C1016` | `#F6FCFE` |
| Active link in the sidebar | `#23292F` | `#D6DEE8` |
| Main button (Export) | nearly white, dark text | nearly black, white text |
| Data and switched on controls | yellow | blue |

| Area | Width | Content |
|---|---|---|
| Sidebar | about 17% | workspace, search, two groups of links, settings, profile |
| Middle | about 64% | breadcrumb, title with one line of text, date button, Export, tabs, 4 stat cards, chart, 2 tables side by side |
| Filter column | about 19% | 2 dropdowns, 1 toggle, 4 checkboxes, 1 slider |

## Before and after

The code is written for this skill. It shows the structure from the video. Sizes are examples from the app scale in `ui-typography`. The color variables are the ones of `ui-color`.

**Stat** ([before](https://youtu.be/H0hhK4wP7pU?t=25), [after](https://youtu.be/H0hhK4wP7pU?t=147))

```html
<!-- Before -->
<p>Bounce Rate: 38.4%</p>

<!-- After -->
<article class="stat">
  <h3>Bounce rate</h3>
  <p class="stat-value">38.4%</p>
  <p class="stat-change is-good"><span aria-hidden="true">▼</span> 2.4% <small>vs last week</small></p>
  <svg class="stat-line" viewBox="0 0 100 20" aria-hidden="true"><path d="M0 6 20 8 40 5 60 11 80 13 100 16" /></svg>
</article>
```

```css
.stat { padding: 1.25rem; border: 1px solid var(--border); border-radius: 0.75rem; background: var(--bg); }
.stat h3 { font-size: 0.75rem; font-weight: 500; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-muted); }
.stat-value { font-size: 1.5rem; font-weight: 700; color: var(--text); }
.stat-change { font-size: 0.75rem; color: var(--text-muted); }      /* bad: dim */
.stat-change.is-good { color: var(--text); }                        /* good: bright */
.stat-change small { font-size: inherit; color: var(--text-muted); }
.stat-line { width: 100%; fill: none; stroke: var(--text-muted); }
```

**Filters** ([before](https://youtu.be/H0hhK4wP7pU?t=25), [after](https://youtu.be/H0hhK4wP7pU?t=354))

- Before: nine filters above the data, three ways to pick a date, a chart type picker, Apply and Reset.
- After: one date button at the top right of the page. In the right column only environment, country, compare, metrics and sampling. Every change works at once.

**Numbers in a table** ([6:22](https://youtu.be/H0hhK4wP7pU?t=382))

```css
th.number, td.number { text-align: right; font-variant-numeric: tabular-nums; }
tbody tr:hover { background: var(--bg-light); }
```

`tabular-nums` is added here. It gives all digits the same width.

## Check before you finish

- The first thing you see is a number, not a filter.
- For each main number you can say if it is good or bad.
- You can read the exact value of one day from the chart.
- No two controls do the same job, and nothing waits for Apply.
- With all colors removed, the page still has a clear order.
- Dropdowns, checkboxes and sliders do not look like browser defaults.
