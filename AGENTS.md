# Rules for agents in this repo

## Push and publish

- Push every finished and checked update to `main`. Do not wait for a yes.
- When `skills/ui-design` changes, also publish a GitHub release. Attach a ZIP of the folder and the offline overview. Mark it as the latest release.
- After the push and the release, check both from outside: open the README and the overview on GitHub, download the files without a login, and compare the ZIP with `skills/ui-design`.

## One overview for each version

Each version has one overview in `tests/<version>/`. Someone who knows nothing about our tests must understand it in a few seconds.

- Write all texts and numbers in `data.mjs`. Then run `node tests/overview.mjs tests/<version>`. It makes `README.md` and `overview.html`. Do not edit these two by hand.
- Show this first, in this order: what we tested, which AI built the pages, one clear before and after, what changed in the text, what is still weak, and one picture for each screen.
- Put requests, older pages, scores and repeated tests in closed details. Say why tests were repeated, with numbers that add up.
- Label each page with its text version and its AI model. A text version such as V28 is not an AI model. Never make it look like a contest between two models.
- Do not use case numbers, folder letters or scores in the open part.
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
