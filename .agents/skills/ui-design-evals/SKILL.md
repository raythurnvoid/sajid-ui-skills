---
name: ui-design-evals
description: How to test a version of the ui-design skill in this repo and show the result. Use before you build test pages, compare versions or AI models, change a test request, or make or change a test overview. Also use when someone says that tests, screens or a model are missing.
---

# Test the ui-design skill

One question is behind every test: did the new text make the pages better or worse? You can only see that when nothing else changes. So the screens, the requests, the models and the layout of the overview stay the same from version to version.

## Visual only

This is a skill for layout and UI design, so a test page is only a picture of a UI. It is a static layout with sample data. Buttons, inputs, menus, players and links are only drawn and do nothing.

- Never build, test or score app features, sound, storage or other real actions. No script that clicks or types, and no result about it.
- If a request asks for a state, such as a search with no results, the page shows that state from the start.
- Responsive CSS and plain CSS hover styles are fine.
- Judge only what people see: layout, hierarchy, spacing, type and color.

The user had to say this more than once. In the V30 test, one AI built a music player that made real sound. Nobody needed it.

## The fixed pattern

Every full test has all screens from [references/screens.md](references/screens.md). Each screen shows these pictures, in this order:

| Row | Left | Right |
|---|---|---|
| 1 | Sajid's design. Local page: the video frame. Public page: only the link to the second. | |
| 2 | Older version, Claude Opus | New version, Claude Opus |
| 3 | Older version, GPT Astra | New version, GPT Astra |

- People see every screen and every picture by scrolling only. Each screen has its own section over the full width, one under the other.
- On a computer every screen has two columns: old at the left, new at the right, and both start at the same height. Only a phone has one column. People cannot compare two pages when they must scroll from one to the other.
- Left and right come from the same model and the same request. Only the skill text is different.
- The older page is the newest earlier version that has a finished page by both models for the same request. Read the model in the session log, not in the folder name. In V27 an account ran out, and Astra finished three pages in folders for Opus.
- If the older pages were made in another way, say so in their label, in words that are clear without an explanation, such as "the AI did not check this page". Pages up to V22 were built without the step where the AI looks at its own page and corrects it. Explain it in the closed part "How we tested".
- Above the pictures: the name, what the test checks and the request. Below them: what people can see, good and bad, for both models. All other text is closed.

Do not change this pattern on your own. If you think it must change, show the user one screen in the new form and ask. A comment about one screen is never a reason to change the pattern for all.

## Two kinds of rounds

| | Check round | Full test |
|---|---|---|
| When | While you work on the text | For each version that you publish |
| Screens | The ones that the change touches, and 2 or 3 that it could harm | All of them |
| Models | Both | Both |
| Result | A local draft | The overview in `tests/<version>/` |

- A check round is never the overview of a version. Say in the first line of your report: "This is a small check, X of Y screens."
- Before a full test, tell the user the number of builds: screens × 2 models. Reuse pages that already have the same skill text, request and model.
- If you cannot build all screens, say so before you start and name the ones that are missing. Never let the user find this out.

## Requests

- The request of a screen is frozen. Use it word for word, for both models and in every version.
- Change it only when the user asks for it, or agrees to it. Then build the older version again with the new request too, with both models. If you do not, you cannot know if the text or the request made the difference.
- A weak request is a finding. Write down what is missing, such as the brand color, and propose the new sentence to the user.
- A request can sound like a working app, for example “Let visitors change the base” in the request for Ratio. Do not change it. The brief for the builder says: draw it only. See step 3.
- Use only screens that Sajid shows as a design to follow. No invented screens, no slides, no "before" examples.

## Do a full test

1. Freeze the skill text. Save its hash. No text change until the test is finished.
2. Make a table: screen × model → build folder, model from the log, picture, checked. Every cell must be full at the end.
3. Give each builder one folder with the request, the skill and a script that takes screenshots of its own page. The builder only looks at these screenshots, in the window from the list of screens and at 390 px, and corrects the layout and the design up to three times. It does not use or test the controls. It must not see older pages, Sajid's design, our notes or what we hope to see. Put this text in its brief:

   ```text
   Draw the UI only. It is a static layout with sample data. Buttons, inputs, menus, players and links are only drawn and do nothing. Write no app logic, no sound, no storage, no real actions. If the request asks for a state, such as a search with no results, draw the page in that state. If the request or the skill asks for something that works, draw how it looks. Responsive CSS and plain CSS hover styles are fine.
   ```

4. Build each page one time. Build again only when a page is broken or a part of the request is missing, not because it looks weak. Say on the page which one you built again and why.
5. Look at screenshots of each page at 1440 and 390 px. Are all facts of the request there? Is anything cut off, or on top of something else? Do layout, hierarchy, spacing, type and color work? Check in the log which model and which skill text made it. Never change a built page by hand.
6. Write the texts in `tests/<version>/data.mjs`. Then run `node tests/overview.mjs tests/<version>`. It makes `README.md` and `overview.html`. Do not edit these two by hand. It writes nothing when a screen, a model or an older page is missing, or when a result is too long.
7. Count the screens and the pictures on the finished page yourself, at both sizes, with everything closed. Compare them with the table. Do not trust the report of a helper or an earlier count.
8. Let a fresh reader try the page. They get only the page.

Change the skill text only when a fault shows on several screens or with both models. One weak page can be luck, because the same model makes a different page each time.

## Pictures

- Show the whole page. Never cut off anything that the request or the result text names. Cut empty margins down to a small even one.
- All pictures of a screen have the same scale, so people can compare text sizes.
- Always two columns on a computer. Small text is no reason to put the pages one under the other: a click opens a picture in full size. Say this once at the top.
- `wide: true` only chooses the phone pictures: on a phone the open part then shows `<name>-phone` instead of the wide page. It does not change the columns.
- Show no extra pictures, such as a second state, and never one in place of a missing model.
- The public page has no video frames and no logos of other companies. See `AGENTS.md`.
- Keep `overview.html` under 4 MB. It must work offline and load nothing from outside. Never drop a screen to save space.

## Texts

- At most three short sentences stand before the first screen. Someone who knows nothing about our tests must understand the page in a few seconds.
- Label each picture with its text version and its AI model. A text version such as V28 is not an AI model. It is not a contest between two models.
- A result has at most 4 short sentences: what got better, what got worse, the main fault, and Sajid's design where it matters. `overview.mjs` stops when there are more. Other true details go into the closed notes. Leave out what nobody needs, but keep every fault that people clearly see.
- Name each fault that people can see. Call a page better only when the difference is larger than the normal difference between two builds.
- Count every number from the test files. Write "unknown" when there is no record.
- No scores and no folder names in the open part.

## When the user does not like the page

- "Too long", "bloated", "clean it up": shorten or close texts, tables, scores and notes. Never remove a screen, a model, an older page or Sajid's design.
- A comment on one screen: correct that screen and check the others for the same fault. All screens stay on the page.
- "Something is missing": compare the whole page with the pattern above, not only the place that the user names.
- If you get the second complaint about the same page, stop. Open the last version that the user liked, and compare it with yours before you change anything.

## Before you say that it is finished

- [ ] All screens from the list are on the page. Number on the page = number in the list.
- [ ] Each screen has four pictures from us, and Sajid's design or its link.
- [ ] Left and right have the same model and the same request.
- [ ] On a computer every screen has two columns, and both pictures of a row start at the same height.
- [ ] No extra pictures, and no second state in place of a model.
- [ ] The first line of the report says: screens on the page, screens in the list, models, builds.
- [ ] Everything that is missing, weak or not checked is in the report.

## What went wrong before

V20 had 20 screens with the full pattern, and it worked. Later we changed the pattern a little each time. The overview of V28 had 12 screens and one model, V29 had 4 screens and V30 had 2. Each round answered only the last comment and then replaced the overview. Each report was true in its details, but none said clearly that most screens were missing.
