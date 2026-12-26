# sajid-ui-skills

UI design skills for AI agents. They are made from the UI tips in the YouTube videos of [Sajid (@whosajid)](https://www.youtube.com/@whosajid), with his permission.

Each skill is a folder with a `SKILL.md`. It says when to use it, gives the rules with exact values, and shows short before and after examples. Each rule links to the second in the video where Sajid explains it.

## Skills

| Skill | What it does |
|---|---|
| [ui-spacing](skills/ui-spacing/SKILL.md) | Picks padding, margins and gaps from one scale, and groups things with space |
| [ui-typography](skills/ui-typography/SKILL.md) | Sets up a few text styles, with a scale for app UIs and one for landing pages |
| [ui-hierarchy](skills/ui-hierarchy/SKILL.md) | Decides what the user sees first and makes a crowded screen easy to scan |
| [ui-color](skills/ui-color/SKILL.md) | Sets up a small palette for dark and light mode, in gray first and then with one color |
| [ui-depth](skills/ui-depth/SKILL.md) | Fixes flat screens with color layers, shadows, highlights and gradients |
| [ui-cards](skills/ui-cards/SKILL.md) | Designs cards and card grids: radius, padding, what to show, cards or rows |
| [ui-states](skills/ui-states/SKILL.md) | Designs loading, empty, error, saving and overflow states |
| [responsive-layout](skills/responsive-layout/SKILL.md) | Builds layouts that work from phone to wide screen with flex, grid and few media queries |
| [web-animation](skills/web-animation/SKILL.md) | Adds motion with a purpose: hover, sliding tabs, card flip, fly to cart, SVG lines, morphing |

More skills are on the way.

## Install

The skills use the open `SKILL.md` format. Clone the repo, then copy the folders you want into the skills folder of your agent.

```sh
git clone https://github.com/raythurnvoid/sajid-ui-skills.git
```

| Agent | For all projects | For one project |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex | `~/.agents/skills/` | `.agents/skills/` |

Example for Claude Code, all skills (macOS, Linux, Git Bash):

```sh
mkdir -p ~/.claude/skills
cp -r sajid-ui-skills/skills/* ~/.claude/skills/
```

The same in PowerShell:

```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills"
Copy-Item -Recurse -Force sajid-ui-skills\skills\* "$HOME\.claude\skills\"
```

Start a new session after you copy them. The agent opens a skill by itself when the task fits. You can also ask for it by name, for example "use the ui-spacing skill on this page".

## Credit

All design tips are from Sajid. Please watch the videos: they show much more than text can.

- YouTube: https://www.youtube.com/@whosajid
- Website: https://www.iamsajid.com

The text and the code examples in the skills are written for this repo. They are not copied from his CodePens or his site.
