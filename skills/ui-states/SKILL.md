---
name: ui-states
description: Design the loading, empty, error, overflow and saving states of a screen that loads or sends data. Use when you build or review a list, table, dashboard, search, form, sync or detail panel, when a page shows a full page spinner, "No data", "Something went wrong", NaN or undefined, when content jumps after loading, or when long names break the layout. Gives timings, texts and CSS fixes.
---

# UI states

A screen that loads data has five versions: **loading, empty, error, overflow and loaded**. Users see all of them, and loading always comes first ([7:46](https://youtu.be/3OxMNHG4usM?t=466)). Do not build only the loaded one. The rules come from Sajid's videos. Each link opens the video at the right second.

## Loading

1. **Keep the page. Swap only the box that holds the data.** Sidebar, title and search are already known, so they stay ([0:44](https://youtu.be/3OxMNHG4usM?t=44)).
2. **Wait 0.5 seconds before you show a spinner** ([1:04](https://youtu.be/3OxMNHG4usM?t=64)). **Then keep it for at least 200ms** ([1:14](https://youtu.be/3OxMNHG4usM?t=74)). Most requests are back in a third of a second, and a spinner that blinks looks broken ([0:52](https://youtu.be/3OxMNHG4usM?t=52)).
3. **For a long wait, say what happens and how far it is.** Example from the screen: "Syncing your accounts", a progress bar, "2 of 5 done. Now syncing Meme Stocks" ([1:25](https://youtu.be/3OxMNHG4usM?t=85)). Another one: "Verifying with your bank…", "Reconciling 214 of 340 transactions" ([5:58](https://youtu.be/OCgt_ESKHk4?t=358)).
4. **Build the skeleton from the real content.** The card keeps its size, and each gray row has the height and the columns of a real row. A few generic bars make the page jump when the data comes. This is layout shift, and Google measures it (CLS) ([1:37](https://youtu.be/3OxMNHG4usM?t=97)).
5. **Do not gray out what you know.** Title, sidebar and labels stay as real text ([2:00](https://youtu.be/3OxMNHG4usM?t=120)).
6. **On a refresh, keep the old rows, faded, until the new ones are here.** A skeleton would take away something the user already had ([2:30](https://youtu.be/3OxMNHG4usM?t=150)).
7. **Small actions that almost never fail: show the result at once and save in the background** (optimistic update). If it fails, undo it and tell the user: "Couldn't mark AWS Free Tier paid", with the reason and "Try again" ([2:24](https://youtu.be/3OxMNHG4usM?t=144)). Never do this for payments or deletes ([2:08](https://youtu.be/3OxMNHG4usM?t=128)).

## Empty

8. **Find out why the box is empty. Each reason gets its own text** ([2:47](https://youtu.be/3OxMNHG4usM?t=167)). A blank screen with "No data" is correct, but it does not help ([5:42](https://youtu.be/OCgt_ESKHk4?t=342)).

| Reason | Text on the screen | Button |
|---|---|---|
| New user ([3:11](https://youtu.be/3OxMNHG4usM?t=191)) | "No bills yet". "Copilot finds repeat charges in your transactions, or you can add one yourself." | "Add a bill" |
| Search found nothing ([3:18](https://youtu.be/3OxMNHG4usM?t=198)) | "No bills match "gym"", with the word they typed | "Clear search" |
| All done ([3:23](https://youtu.be/3OxMNHG4usM?t=203)) | "All paid for December". Let it feel good. | "Show all bills" |
| Nothing in this period (our note, not in the video) | "Nothing due in November", and one sentence that says why. Not "All paid", because nobody paid anything. | - |

9. **The form of an empty state has three parts.** First a headline of 3 or 4 words. Then one sentence of about 13 words: what goes here, and how does it get here? Then one main button that does exactly that. He counted this on 16 real empty states, and 14 of them have one main button ([3:01](https://youtu.be/3OxMNHG4usM?t=181)).
   - The look is calm: centered text on the plain page, with no drawing and no box. The headline is white, the sentence is gray ([3:19](https://youtu.be/3OxMNHG4usM?t=199)).
   - "Clear search" and "Show all bills" are dark gray buttons. The blue accent is only for a button that moves the work forward, like "Add a bill" or "Try again" ([4:18](https://youtu.be/3OxMNHG4usM?t=258)). In a small box inside a panel, "Try again" is dark gray too ([4:41](https://youtu.be/3OxMNHG4usM?t=281)).
   - "All paid" has one small violet check mark above the headline ([3:25](https://youtu.be/3OxMNHG4usM?t=205)).
   - In another video "No invoices yet" has one simple gray icon above the headline. Beside the filled "Create invoice" stands a second, quiet button with a thin line: "Import from CSV" ([5:53](https://youtu.be/OCgt_ESKHk4?t=353)).
   - A side panel with nothing selected needs even less: one gray icon and one gray line, "Select to view details" ([0:14](https://youtu.be/3OxMNHG4usM?t=14)).
10. **After a typing mistake, offer the right word.** "0 results found. Did you mean "wire transfer"?" and a few related pages. Do not make the user type again ([4:26](https://youtu.be/OCgt_ESKHk4?t=266)).
11. **Start the data as `null`, not as an empty array.** `null` means "still loading". `[]` means "the server said zero". If you start with `[]`, every returning user first reads that they have nothing ([3:27](https://youtu.be/3OxMNHG4usM?t=207)). After a failed request do not set `[]` either ([3:49](https://youtu.be/3OxMNHG4usM?t=229)).

## Error

12. **Say what failed, in plain words, and whose fault it is.** "Couldn't load your bills. Copilot's servers didn't answer. Your accounts are fine, this one's on us." ([4:10](https://youtu.be/3OxMNHG4usM?t=250))
13. **Give a "Try again" button.** All 12 error screens he looked at had one ([4:17](https://youtu.be/3OxMNHG4usM?t=257)). If that does not help either, add an error ID with a copy button below it, for the support chat ([4:21](https://youtu.be/3OxMNHG4usM?t=261)).
14. **Break only the box that broke.** If the price chart fails, the price and the rules stay ([4:28](https://youtu.be/3OxMNHG4usM?t=268)).
15. **If a part fails, say which part.** Not "Sync failed", but "Couldn't sync Chase Checking. 4 of 5 accounts are up to date. Chase needs you to sign in again." with a "Reconnect" button ([4:43](https://youtu.be/3OxMNHG4usM?t=283)).
16. **A toast goes away, the problem does not.** Leave a small warning icon on the item itself, for example in the sidebar ([4:56](https://youtu.be/3OxMNHG4usM?t=296)).

## Forms and buttons that send

17. **While sending: same button width, spinner inside the button, ignore more clicks.** If not, users click again and get three gym memberships ([5:18](https://youtu.be/3OxMNHG4usM?t=318)).
18. **If saving fails, keep everything they typed** and show the error at the top of the form ([5:28](https://youtu.be/3OxMNHG4usM?t=328)).
19. **Check a field when the user leaves it, not while they type.** No red field before the first letter. Remove the error at the moment it is fixed ([5:41](https://youtu.be/3OxMNHG4usM?t=341)).
20. **Never show an error only with color.** Add an icon and a message, like "Enter an amount above $0". About 1 in 12 men is colorblind ([5:59](https://youtu.be/3OxMNHG4usM?t=359)).

## Overflow and missing values

Break the design on purpose with bad data ([6:15](https://youtu.be/3OxMNHG4usM?t=375)).

21. **Missing icon:** use the icon of the category. **Missing price:** write "Not set", and add up only the prices you have. The user never sees `undefined` or `NaN` ([6:25](https://youtu.be/3OxMNHG4usM?t=385)).
22. **Very long number:** show the exact number below 1,000 and round above it, so 1,302,447,016 is 1.3B ([6:43](https://youtu.be/3OxMNHG4usM?t=403)). In the same screen $4,179 still stands in full. So do this where the number takes the place of the name.
23. **Long word with no space, like a domain:** `overflow-wrap: anywhere`. Then cut it after two lines ([7:02](https://youtu.be/3OxMNHG4usM?t=422)).
24. **The ellipsis does nothing in a flex row?** The box around the text does not shrink below its text. Give that box `min-width: 0` ([7:18](https://youtu.be/3OxMNHG4usM?t=438)). A card in a grid with `1fr` columns needs the same line (our test). Two lines are for a title in a panel. In a list, each name stays on one line and ends with "...", so category and price keep their place ([6:41](https://youtu.be/3OxMNHG4usM?t=401)).
25. **"One results":** write own words for zero, one and many: "No bills match", "1 bill", "7 bills" ([7:35](https://youtu.be/3OxMNHG4usM?t=455)).

## Loaded

He does not explain this version, but the app in the video shows how quiet it can be:

- **List:** short rows on the plain page, with no box and no lines between them. Date in gray, small icon, name in white with "Monthly" in gray beside it, the category as a small colored pill, the price at the right edge, then a check mark if it is paid ([0:14](https://youtu.be/3OxMNHG4usM?t=14)).
- **Tools above it:** the title at the left. At the right a small gray plus and the search field, not a big colored button ([0:14](https://youtu.be/3OxMNHG4usM?t=14)).
- **A new bill** opens in the right panel and already looks like a bill. "Create" and a close icon are in the header. Name and amount are the biggest text. Below them are quiet rows: label in gray, value as a pill ([5:20](https://youtu.be/3OxMNHG4usM?t=320)).

## Before and after

**Which state to show** (code on screen at [3:27](https://youtu.be/3OxMNHG4usM?t=207) and [3:41](https://youtu.be/3OxMNHG4usM?t=221))

```js
// Before: the empty screen flashes for every returning user
let bills = [];
if (bills.length === 0) showEmpty();
```

```js
// After
let bills = null;
if (bills === null) showGrayRows();
else if (bills.length === 0) showEmpty();
// failed? show the error, never []
```

**Spinner that does not blink** (written for this skill, his timings)

```js
// Before
if (loading) showOnlySpinner();   // the whole page is gone
```

```js
// After: show after 500ms, then keep it for at least 200ms
async function withSpinner(request, show, hide) {
  let shownAt = 0;
  const timer = setTimeout(() => { shownAt = Date.now(); show(); }, 500);
  try {
    return await request;
  } finally {
    clearTimeout(timer);
    if (shownAt) {
      const left = 200 - (Date.now() - shownAt);
      if (left > 0) await new Promise((done) => setTimeout(done, left));
      hide();
    }
  }
}
```

**Long names** (CSS on screen at [7:09](https://youtu.be/3OxMNHG4usM?t=429), [7:15](https://youtu.be/3OxMNHG4usM?t=435) and [7:30](https://youtu.be/3OxMNHG4usM?t=450))

```css
/* A name that can wrap: break anywhere, stop after two lines */
.name {
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

/* A name on one line, next to a number in a flex row */
.row-text { min-width: 0; }        /* the box around the title, without it no ellipsis */
.row-title {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
```

**Error text**

| Before | After |
|---|---|
| Something went wrong. | Couldn't load your bills. Copilot's servers didn't answer. Your accounts are fine, this one's on us. [Try again] |
| Sync failed. Please try again later. | Couldn't sync Chase Checking. 4 of 5 accounts are up to date. Chase needs you to sign in again. [Reconnect] |
| No data | No bills yet. Copilot finds repeat charges in your transactions, or you can add one yourself. [Add a bill] |

## Check before you finish

- You looked at all five versions: loading, empty, error, overflow, loaded.
- Slow request, failed request and a request that is back in 0.3 seconds: nothing blinks and nothing jumps.
- New user, search with no result and "all done" show three different texts.
- One very long name, one word with no space, one missing icon and one missing number do not break the row.
- Click the send button three times: one request.
