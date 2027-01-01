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
- Show these parts of each test open: its name and what it checks, the full request, the older page and the new page side by side, and the result.
- Write in the result what people can see in the two pictures. Show both in the same framing.
- Never cut off anything that the request or the result text names. You may cut only empty space. If text gets too small, set `wide: true`, so the two whole pages stand one under the other. If it is still too small, add an enlarged part next to the whole page, never in its place.
- Say which AI models tested this version. If only one did, say so at the top.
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
