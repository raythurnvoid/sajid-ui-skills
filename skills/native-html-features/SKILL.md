---
name: native-html-features
description: Use what the browser already has before you write your own component. Use when you need a popup, modal, accordion, FAQ, autocomplete, progress bar, tooltip, mobile keyboard, responsive image, icon, thumbnail grid, dark mode or a disabled form area, or when you review custom JavaScript that HTML or one line of CSS can replace. Gives short code for each case.
---

# Native HTML features

Before you build a component or add a library, look if HTML or one line of CSS does the job. The tips come from Sajid's videos. Each link opens the video at the right second.

## Find the right feature

| You need | Use | Instead of | Video |
|---|---|---|---|
| Popup or modal | `<dialog>` and `showModal()` | own overlay and script | [3:52](https://youtu.be/AmY3db_Qs94?t=232) |
| FAQ, text that opens | `<details>` and `<summary>` | button and script | [5:17](https://youtu.be/AmY3db_Qs94?t=317) |
| Text field with suggestions | `<datalist>` | autocomplete library | [6:59](https://youtu.be/AmY3db_Qs94?t=419) |
| Progress bar | `<progress value="60" max="100">` | nested divs | [7:41](https://youtu.be/AmY3db_Qs94?t=461) |
| Bar for one value | `<meter value="0.3">` | nested divs | [7:54](https://youtu.be/AmY3db_Qs94?t=474) |
| More info on hover | the `title` attribute, for example on `<abbr>` | own tooltip | [6:43](https://youtu.be/AmY3db_Qs94?t=403) |
| The right phone keyboard | `inputmode` | default keyboard | [4:39](https://youtu.be/AmY3db_Qs94?t=279) |
| Switch off a whole area | `inert` | `disabled` on each field | [3:23](https://youtu.be/AmY3db_Qs94?t=203) |
| Text the user can edit in place | `contenteditable` | a second edit view | [3:08](https://youtu.be/AmY3db_Qs94?t=188) |
| Smaller image on phones | `<picture>` and `<source media>` | one big image for all | [1:56](https://youtu.be/AmY3db_Qs94?t=116) |
| Box that keeps its shape | `aspect-ratio: 16/9` | fixed height | [3:39](https://youtu.be/AmY3db_Qs94?t=219) |
| Dark mode from the system | `prefers-color-scheme` | script | [2:30](https://youtu.be/AmY3db_Qs94?t=150) |
| Own list markers | `list-style: "😎 "` | pseudo elements | [4:27](https://youtu.be/AmY3db_Qs94?t=267), [1:56](https://youtu.be/xyA-1YBXNB4?t=116) |
| Code or text with exact spaces | `<pre>` | line break tags | [7:15](https://youtu.be/AmY3db_Qs94?t=435) |
| Small text above a word | `<ruby>` and `<rt>` | positioned spans | [7:29](https://youtu.be/AmY3db_Qs94?t=449) |

He says that `progress` and `meter` are for different things, but he does not explain it. In the HTML standard, `progress` shows how far a task is, and `meter` shows a value in a known range, like disk use.

`showModal()` opens in the middle and blocks the page. For a small panel at a button, like a menu or a list of messages, the `popover` attribute fits better. This is our note, it is not in the videos.

An area with `inert` looks the same as before, but its buttons, links and fields do nothing, and screen readers skip it ([3:29](https://youtu.be/AmY3db_Qs94?t=209)). Our note: make it paler, so users see that it is off.

## Rules

1. **Write the content first, then wrap it.** For a popup: write everything that is in it, put it in `<dialog>`, add a button that opens it ([3:52](https://youtu.be/AmY3db_Qs94?t=232)).
2. **A popup from `showModal()` closes with the Escape key by itself.** You can also add a button that calls `close()` ([4:15](https://youtu.be/AmY3db_Qs94?t=255)). Our note: always add the button, because a phone has no Escape key.
3. **Every phone input gets an `inputmode`** that fits: `email` for a mail address, `numeric` for numbers ([4:39](https://youtu.be/AmY3db_Qs94?t=279)).
4. **Hover effects go into `@media (hover: hover)`.** They can cause problems on touch screens, so touch gets its own version ([5:00](https://youtu.be/AmY3db_Qs94?t=300)). There is an example below.
5. **Images are WebP,** with the same quality at about half the size ([1:42](https://youtu.be/AmY3db_Qs94?t=102)). For phones, crop the image too ([1:51](https://youtu.be/AmY3db_Qs94?t=111)).
6. **Icons and illustrations are SVG.** They are light, you can style them like other elements, and they can change color in dark mode ([2:09](https://youtu.be/AmY3db_Qs94?t=129)). An icon that reacts to the mouse is SVG code inside the link. A PNG stays black on hover ([9:42](https://youtu.be/OjEg0IBR_ak?t=582)).
7. **Colors are variables, and dark mode only changes the variables.** Swap text and background, and make the accent color lighter for contrast: 59% becomes 79% ([2:36](https://youtu.be/AmY3db_Qs94?t=156)).
8. **Move underlines away from the text** with `text-underline-offset: 4px` ([4:51](https://youtu.be/AmY3db_Qs94?t=291)).
9. **Put a `favicon.ico` in the root or public folder.** Browsers ask for it also without a link in the HTML ([2:51](https://youtu.be/AmY3db_Qs94?t=171)).

## Code

The features and values are from the video. The texts and names are examples of this skill.

**Popup** ([4:05](https://youtu.be/AmY3db_Qs94?t=245))

```html
<!-- Before: <div class="overlay hidden">, a script for open, close and Escape -->

<!-- After -->
<button type="button" onclick="deletePopup.showModal()">Delete project</button>
<dialog id="deletePopup">
  <h2>Delete this project?</h2>
  <p>All 12 files are deleted too.</p>
  <button type="button" onclick="deletePopup.close()">Close</button>
</dialog>
```

If your CSS has a reset with `* { margin: 0; }`, the popup opens in the top left corner. Add `dialog { margin: auto; }` after the reset. This is our note.

**FAQ** ([5:21](https://youtu.be/AmY3db_Qs94?t=321))

```html
<details>
  <summary>Can I cancel at any time?</summary>
  <p>Yes. You can use your plan until the end of the month.</p>
</details>
```

**Field with suggestions and the right keyboard** ([7:02](https://youtu.be/AmY3db_Qs94?t=422), [4:39](https://youtu.be/AmY3db_Qs94?t=279))

```html
<label for="city">City</label>
<input id="city" list="cities">
<datalist id="cities">
  <option value="Lisbon"></option>
  <option value="Berlin"></option>
</datalist>

<label for="phone">Phone</label>
<input id="phone" type="text" inputmode="numeric">
```

**Smaller image up to 900px screen width** ([2:02](https://youtu.be/AmY3db_Qs94?t=122))

```html
<picture>
  <source media="(max-width: 900px)" srcset="/team-small.webp">
  <img src="/team.webp" alt="The team at work">
</picture>
```

**Dark mode with variables** ([2:30](https://youtu.be/AmY3db_Qs94?t=150))

```css
:root { --bg: hsl(0, 0%, 90%); --fg: hsl(0, 0%, 10%); --btn: hsl(229, 100%, 59%); }
@media (prefers-color-scheme: dark) {
  :root { --bg: hsl(0, 0%, 10%); --fg: hsl(0, 0%, 90%); --btn: hsl(229, 100%, 79%); }
}
```

**Icon with text: one version for touch, one for the mouse** ([5:08](https://youtu.be/AmY3db_Qs94?t=308))

```css
/* Touch: the icon is always bright */
.contact svg { fill: hsl(0, 0%, 90%); }

/* Mouse: gray, and bright with its text on hover */
@media (hover: hover) {
  .contact svg { fill: hsl(0, 0%, 60%); }
  .contact span { opacity: 0; }
  .contact:hover svg { fill: hsl(0, 0%, 90%); }
  .contact:hover span { opacity: 1; }
}
```

In his code the text is hidden on touch screens too, and only the icon is bright. Here the text stays visible there, because nobody can hover (our change).

**Thumbnails with the same shape** ([3:39](https://youtu.be/AmY3db_Qs94?t=219))

```css
.thumb { width: 100%; aspect-ratio: 16/9; object-fit: cover; }   /* object-fit is ours: it cuts a photo and does not squeeze it */
```

## Check before you finish

- No custom popup, accordion or progress bar is left where a native element is enough.
- Every popup closes with Escape and with a button (the button is our rule).
- On a phone, each field opens the right keyboard.
- The page follows the color scheme of the system, or it has a theme button.
- Nothing important is visible only on hover (our rule).
