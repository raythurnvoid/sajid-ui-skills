// Makes the folder for one builder: the brief, and the skills if you want them.
// node tests/new-trial.mjs <case id or request> <new folder> [--no-skills] [--commit <git revision>]
// These tests are for the 14 first skills, so the folder ui-design stays out.
// Case ids are in cases.mjs (for example c2), requests are in designs.mjs (for example menus).
import { readFileSync, writeFileSync, mkdirSync, existsSync, cpSync, rmSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { cases } from "./cases.mjs";
import { briefs } from "./designs.mjs";

const here = dirname(fileURLToPath(import.meta.url)), repo = dirname(here);
const args = process.argv.slice(2), at = args.indexOf("--commit"), commit = at < 0 ? null : args.splice(at, 2)[1];
const [id, folder] = args.filter((a) => !a.startsWith("--")), withSkills = !args.includes("--no-skills");
const c = cases.find((x) => x.id === id), design = !c && briefs[id];
if (!(c || design) || !folder) { console.log("Usage: node tests/new-trial.mjs <case or request> <new folder> [--no-skills] [--commit <rev>]\nCases:", cases.map((x) => `${x.id} ${x.name}`).join(", "), "\nRequests:", Object.keys(briefs).join(", ")); process.exit(1); }
const dir = resolve(folder);
if (existsSync(dir)) throw new Error(`${dir} is there already. Take a new folder for each build.`);
if (dir.startsWith(repo)) throw new Error("Take a folder outside of this repo. The builder must not see the checks.");

const skills = "- The folder `skills/` holds design skills for this project, one folder for each skill. Read the name and description at the top of every `SKILL.md` first. Then read in full the skills that fit this task, before you design, and follow them. The links in them are only sources, do not open them.\n";
const rules = readFileSync(join(here, c ? "prompts/_rules.md" : "prompts/_rules-designs.md"), "utf8").replace(/\r/g, "")
  .replace("{{SKILLS}}\n", withSkills ? skills : "").replace("{{READ}}", withSkills ? ", the skill files you read in full" : "");
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "brief.md"), readFileSync(join(here, c ? `prompts/${c.id}-${c.name}.md` : `prompts/designs/${id}.md`), "utf8") + "\n" + rules);

const first = { recursive: true, filter: (from) => basename(from) !== "ui-design" };
if (withSkills && !commit) cpSync(join(repo, "skills"), join(dir, "skills"), first);
if (withSkills && commit) {
  const tmp = mkdtempSync(join(tmpdir(), "skills-"));
  execFileSync("git", ["-C", repo, "worktree", "add", "--detach", join(tmp, "repo"), commit], { stdio: "ignore" });
  cpSync(join(tmp, "repo/skills"), join(dir, "skills"), first);
  execFileSync("git", ["-C", repo, "worktree", "remove", "--force", join(tmp, "repo")], { stdio: "ignore" });
  rmSync(tmp, { recursive: true, force: true });
}
console.log(`Ready: ${dir}`);
if (design) console.log(`Main size ${design.size.join("x")}. Designs on this page: ${design.parts.join(", ")}`);
(c?.pictures ?? []).forEach((p) => console.log(`Add ${p.file}: a screenshot of https://youtu.be/${c.video}?t=${Math.floor(p.t)} (second ${p.t}). ${p.what}`));
console.log(`\nGive the agent this task, in a fresh session:\n\nYour folder: ${dir}\nRead brief.md in that folder and do exactly what it says. Pictures in the folder belong to the brief: open them. Do not read other folders.`);
