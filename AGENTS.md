# Rules for agents in this repo

## Push and publish

- Push every finished and checked update to `main`. Do not wait for a yes.
- When `skills/ui-design` changes, also publish a GitHub release. Attach a ZIP of the folder and the offline overview. Mark it as the latest release.
- After the push and the release, check both from outside: open the README and the overview on GitHub, download the files without a login, and compare the ZIP with `skills/ui-design`.

## One overview for each version

Each version has one overview in `tests/<version>/`. Someone who knows nothing about our tests must understand it in a few seconds.

- Write all texts and numbers in `data.mjs`. Then run `node tests/overview.mjs tests/<version>`. It makes `README.md` and `overview.html`. Do not edit these two by hand.
- The tests come first, after a title and at most three short sentences. People must see every test by scrolling only, without a click.
- Give each test its own section over the full width, one under the other. Never make a grid of tests.
- Show only screens that Sajid shows in a video. Give each one the link to the second. Do not add invented screens.
- Show these parts of each test open: its name and what it checks, the full request, the older page, the new page by each of the two AI models, and the result.
- From V29 on, every test shows one page by Claude Opus 5.6 and one page by GPT-6.3 Astra, from the same request, the same skill version and in the same state. If one of these pages is missing, the overview is not finished. Build the page, or ask. `overview.mjs` checks this and writes nothing when a page is missing. V28 is older and was tested with one model only.
- Show no extra pictures, such as a second state or an enlarged part, and never one in place of a missing model. Write in the notes what people can do there.
- Write in the result what people can see in the pictures, for both models. Name each fault.
- Never cut off anything that the request or the result text names. Cut empty margins down to a small even one. All pictures of a test have the same scale, so people can compare text sizes. If text gets too small side by side, set `wide: true`, so the pages stand one under the other. On a phone the open part then shows the phone picture of the same page, in full height (`<name>-phone`), so people can read it without a tap.
- Close only scores, repeated tests, phone pictures, notes and how we tested. Say why tests were repeated, with numbers that add up.
- Look at the page at 1440 and 390 px with everything closed before you publish it.
- If the request changed too, show the old and the new request, and say that a gain can come from either one.
- Label each page with its text version and its AI model. A text version such as V28 is not an AI model. Never make it look like a contest between two models.
- Do not use folder letters or scores in the open part.
- Call a page better only when the difference is larger than the normal difference between two builds.
- Count every number from the test files. Write "unknown" when there is no record.
- Keep `overview.html` under 1.5 MB. It must work offline and load nothing from outside.
- Let a fresh reader try the page before you publish it. They get only the page.

## Never put these in the repo

- Videos, frames from videos and transcripts. Link to the second in the video instead.
- Pictures, logos or fonts from other people. Use only our own screenshots, and only when everything in them is ours or free to use.
- Names of people who work on this, email addresses, account names, paths on a computer, chat links, logs and scratch files.

## Skills

`ui-design` is the newest skill. The 14 other folders in `skills/` are the first version. Keep them, and do not tell people to install both.
