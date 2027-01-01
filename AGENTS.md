# Rules for agents in this repo

## Push and publish

- Push every finished and checked update to `main`. Do not wait for a yes.
- When `skills/ui-design` changes, also publish a GitHub release. Attach a ZIP of the folder and the offline overview. Mark it as the latest release.
- After the push and the release, check both from outside: open the README and the overview on GitHub, download the files without a login, and compare the ZIP with `skills/ui-design`.

## Tests

- **Tests, benchmarks and evals of this skill are visual only.** We test layout and UI design. Pages do not have to work: static layout, sample data, controls that are only drawn. Never build, test or score app features, sound or other real actions. Show a needed state, such as an empty search, as a static picture.
- Read [.agents/skills/ui-design-evals/SKILL.md](.agents/skills/ui-design-evals/SKILL.md) before you run a test, build a test page, change a request or change an overview. It has all rules for tests and overviews.
- Each version has one overview in `tests/<version>/`. It shows every screen from the list in that skill. A smaller round is a draft and stays local.

## Never put these in the repo

- Videos, frames from videos and transcripts. Link to the second in the video instead.
- Pictures, logos or fonts from other people. Use only our own screenshots, and only when everything in them is ours or free to use.
- Names of people who work on this, email addresses, account names, paths on a computer, chat links, logs and scratch files.

## Skills

- `skills/` has the skills that we publish. `.agents/skills/` has the skills for agents who work in this repo. Do not put those in a release.
- `ui-design` is the newest skill. The 14 other folders in `skills/` are the first version. Keep them, and do not tell people to install both.
