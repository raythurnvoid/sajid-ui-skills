# sajid-ui-skills

UI design skills for AI agents. A skill is a text that tells an AI how to do a job. These skills are made from the UI tips in the YouTube videos of [Sajid (@whosajid)](https://www.youtube.com/@whosajid), with his permission.

**Use [ui-design](skills/ui-design/SKILL.md).** It is the newest version (V30), and it covers everything in one skill: layout, color, type, cards, data, controls and motion. [How to install it](#install).

[<img src="tests/v30/pictures/week.webp" width="700" alt="Four cards of a weekly website report, built with ui-design V30 by Claude Opus 5.6">](tests/v30/README.md)

**[See the 2 tests of V30](tests/v30/README.md)**: text sizes that work better together on cards with a number. Claude Opus 5.6 and GPT-6.3 Astra each built both screens with V29 and with V30.

**[See the 4 tests of V29](tests/v29/README.md)**: clearer requests for three screens, and a new rule for cards with a lot of data. Each screen has one page by each of the two AI models.

**[See the 12 tests of V28](tests/v28/README.md)**: the request, the older page and the V28 page, and the result. We built 8 of these screens only with V28, not again with a newer version.

Rules from his videos link to the second where he explains or shows them. In `ui-design`, advice marked "Application check" or without a video link is our own.

## The first version: 14 separate skills

These are older and still available. Use them, or `ui-design`, but do not install both.

Not sure where to start? Take `ui-design-process`. It gives the order of work and names the skill for each problem.

| Skill | What it does |
|---|---|
| [ui-design-process](skills/ui-design-process/SKILL.md) | Plans UI work: main task, user flow, order of work, tests, and which skill comes next |
| [design-system](skills/design-system/SKILL.md) | Sets up variables, global styles and components, with a starter stylesheet |
| [landing-page-design](skills/landing-page-design/SKILL.md) | Turns a generic marketing page into one that fits the product, in six steps |
| [dashboard-design](skills/dashboard-design/SKILL.md) | Designs numbers, charts, filters and tables that answer questions fast |
| [ui-spacing](skills/ui-spacing/SKILL.md) | Picks padding, margins and gaps from one scale, and groups things with space |
| [ui-typography](skills/ui-typography/SKILL.md) | Sets up a few text styles, with a scale for app UIs and one for landing pages |
| [ui-hierarchy](skills/ui-hierarchy/SKILL.md) | Decides what the user sees first and makes a crowded screen easy to scan |
| [ui-color](skills/ui-color/SKILL.md) | Sets up a small palette for dark and light mode, in gray first and then with one color |
| [ui-depth](skills/ui-depth/SKILL.md) | Fixes flat screens with color layers, shadows, highlights and gradients |
| [ui-cards](skills/ui-cards/SKILL.md) | Designs cards and card grids: radius, padding, what to show, cards or rows |
| [ui-states](skills/ui-states/SKILL.md) | Designs loading, empty, error, saving and overflow states |
| [responsive-layout](skills/responsive-layout/SKILL.md) | Builds layouts that work from phone to wide screen with flex, grid and few media queries |
| [native-html-features](skills/native-html-features/SKILL.md) | Uses what the browser already has: dialog, details, datalist, picture, dark mode |
| [web-animation](skills/web-animation/SKILL.md) | Adds motion with a purpose: hover, sliding tabs, card flip, fly to cart, SVG lines, morphing |

## Tests of the 14 first skills

This part is only about the 14 first skills, not about `ui-design`. Two different AI models built these pages: Claude Opus 5.6 and GPT-6.3 Astra. The tests do not compare the two models.

New AI agents got a normal product request and these skills. They never saw Sajid's version. They had one try. Then three other agents compared each result with the frame of the video. The 3 invented requests have no frame, so there the agents gave scores from 1 to 5.

| | Tests | Pass | Close | Miss |
|---|---|---|---|---|
| UI designs from the 21 UI videos | 319 | 234 | 69 | 16 |
| Whole requests (9 from the videos, 3 invented) | 12 | 11 | 1 | 0 |

| | | | |
|---|---|---|---|
| [<img src="tests/examples/pictures/requests/bills-main.jpg" width="200" alt="App for monthly bills">](tests/examples/designs/bills-main.html) | [<img src="tests/examples/pictures/requests/topspot.jpg" width="200" alt="Landing page with a chart">](tests/examples/designs/topspot.html) | [<img src="tests/examples/pictures/requests/catalog.jpg" width="200" alt="Shoe catalog with filters">](tests/examples/designs/catalog.html) | [<img src="tests/examples/pictures/requests/ai-settings.jpg" width="200" alt="Settings page">](tests/examples/designs/ai-settings.html) |

These are four of the first tries, not changed. The most common mistake: the agent adds a drawing, a box or a bright button where Sajid has plain text.

**The tests do not prove that the skills are the reason.** Three requests were also built without the skills, and these pages were good too. Three graders picked the better page of each pair. Nobody told them which page had the skills. 5 votes went to the pages without the skills, 3 to the pages with them, and one said they are the same. [See the three pairs](tests/README.md#with-or-without-the-skills-which-page-is-better).

- **[All 319 tested designs with pictures, scores and differences](tests/DESIGNS.md)**. Three more designs from the videos [have no test yet](tests/DESIGNS.md#found-later-not-tested-yet).
- **Gallery with filters:** clone this repo and open `tests/gallery.html` in a browser. It filters by result and by video. (GitHub only shows [the code of this page](tests/gallery.html).)
- [All results, how the test works, and what it does not show](tests/README.md)
- [How to run a test yourself](tests/README.md#run-a-test-yourself)

## Install

The skills use the open `SKILL.md` format. Clone the repo, then copy the folder `ui-design` into the skills folder of your agent. You can also download `ui-design-v29.zip` from the [latest release](https://github.com/raythurnvoid/sajid-ui-skills/releases/latest) and unzip it there.

```sh
git clone https://github.com/raythurnvoid/sajid-ui-skills.git
```

| Agent | For all projects | For one project |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex | `~/.agents/skills/` | `.agents/skills/` |

Example for Claude Code (macOS, Linux, Git Bash):

```sh
mkdir -p ~/.claude/skills
cp -r sajid-ui-skills/skills/ui-design ~/.claude/skills/
```

The same in PowerShell:

```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills"
Copy-Item -Recurse -Force sajid-ui-skills\skills\ui-design "$HOME\.claude\skills\"
```

Start a new session after you copy it. The agent opens the skill by itself when the task fits. You can also ask for it by name, for example "use the ui-design skill on this page".

Do you have some of the 14 first skills installed? Remove them first. Both sets cover the same work, and the agent would read both.

<details>
<summary>Install only the 14 first skills</summary>

macOS, Linux, Git Bash:

```sh
mkdir -p ~/.claude/skills
for s in sajid-ui-skills/skills/*; do
  [ "$(basename "$s")" = ui-design ] || cp -r "$s" ~/.claude/skills/
done
```

PowerShell:

```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills"
Get-ChildItem sajid-ui-skills\skills -Directory | Where-Object Name -ne ui-design | Copy-Item -Recurse -Force -Destination "$HOME\.claude\skills\"
```

</details>

## Credit

The design tips are from Sajid, except for the advice that is marked as our own. Please watch the videos: they show much more than text can.

- YouTube: https://www.youtube.com/@whosajid
- Website: https://www.iamsajid.com

The text and the code examples in the skills are written for this repo. They are not copied from his CodePens or his site.
