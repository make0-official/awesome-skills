/**
 * Validates every skill and writes the generated files:
 *   catalog.json                      the contract with the Make0 desktop app
 *   .claude-plugin/marketplace.json   makes our skills installable in Claude Code
 *   README.md                         skill tables between the skills markers
 *
 *   npm run build            write them
 *   npm run build -- --check fail if a rule breaks or a generated file is stale (CI)
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { CATEGORY_LABELS, type Category } from "./lib/categories.ts";
import { checkSkill, type SkillInfo } from "./lib/validate.ts";
import { readLock, readSources } from "./sync-sources.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const SKILLS_DIR = path.join(ROOT, "skills");
const CATALOG_FILE = path.join(ROOT, "catalog.json");
const MARKETPLACE_FILE = path.join(ROOT, ".claude-plugin", "marketplace.json");
const README_FILE = path.join(ROOT, "README.md");
const REPO = process.env.CATALOG_REPO || "make0-official/awesome-skills";
const README_START = "<!-- skills:start -->";
const README_END = "<!-- skills:end -->";
const CATALOG_VERSION = 1;

export type CatalogSkill = {
  name: string;
  description: string;
  section: string;
  category: Category;
  requires: string[];
  author: string;
  repo: string;
  path: string;
  sha: string;
  url: string;
  worksInClaude: boolean;
  license: string | null;
};

export type Catalog = {
  version: number;
  generatedAt: string;
  sections: Array<{ id: string; label: string }>;
  skills: CatalogSkill[];
  skipped: Array<{ name: string; section: string; path: string; reason: string }>;
};

const check = process.argv.includes("--check");

function git(args: string[]): string | null {
  const out = spawnSync("git", args, { cwd: ROOT, encoding: "utf8" });
  return out.status === 0 ? out.stdout.trim() || null : null;
}

/** The last commit that touched a skill's folder, so a skill's SHA only moves when it changes. */
function skillSha(rel: string): string {
  return git(["log", "-1", "--format=%H", "--", rel]) ?? git(["rev-parse", "HEAD"]) ?? "main";
}

function readJson<T>(file: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as T;
  } catch {
    return null;
  }
}

function json(value: unknown): string {
  return `${JSON.stringify(value, null, 2)}\n`;
}

const errors: string[] = [];
const warnings: string[] = [];

// 1. Our skills.
const own: Array<SkillInfo & { rel: string }> = [];
const folders = fs.existsSync(SKILLS_DIR)
  ? fs.readdirSync(SKILLS_DIR, { withFileTypes: true }).filter((e) => !e.name.startsWith(".")).sort((a, b) => a.name.localeCompare(b.name))
  : [];
for (const entry of folders) {
  const rel = `skills/${entry.name}`;
  if (entry.isSymbolicLink() || !entry.isDirectory()) {
    errors.push(`${rel}: only skill folders belong in skills/.`);
    continue;
  }
  const result = checkSkill(path.join(SKILLS_DIR, entry.name), { own: true, folderName: entry.name });
  for (const e of result.errors) errors.push(`${rel}: ${e}`);
  for (const w of result.warnings) warnings.push(`${rel}: ${w}`);
  if (result.skill) own.push({ ...result.skill, rel });
}

// 2. Outside skills from sources.lock.json.
const sources = readSources();
const lock = readLock();
for (const s of sources) {
  if (!lock.sources.some((l) => l.id === s.id)) warnings.push(`sources.json: "${s.id}" isn't synced yet; run npm run sync.`);
}
for (const l of lock.sources) {
  const s = sources.find((x) => x.id === l.id);
  if (!s) errors.push(`sources.lock.json: "${l.id}" is no longer in sources.json; run npm run sync.`);
  else if (s.repo !== l.repo || s.ref !== l.ref) errors.push(`sources.lock.json: "${l.id}" is out of date with sources.json; run npm run sync.`);
}

const skills: CatalogSkill[] = [];
const skipped: Catalog["skipped"] = [];
const taken = new Map<string, string>();

for (const s of own) {
  const sha = skillSha(s.rel);
  skills.push({
    name: s.name,
    description: s.description,
    section: "make0",
    category: s.category,
    requires: s.requires,
    author: s.author,
    repo: REPO,
    path: s.rel,
    sha,
    url: `https://github.com/${REPO}/tree/${sha}/${s.rel}`,
    worksInClaude: s.worksInClaude,
    license: "MIT",
  });
  taken.set(s.name, "make0");
}

// Sources in sources.json order; on a name clash the earlier one (ours first) wins.
for (const source of sources) {
  const locked = lock.sources.find((l) => l.id === source.id);
  if (!locked) continue;
  for (const s of locked.skills) {
    const owner = taken.get(s.name);
    if (owner) {
      skipped.push({ name: s.name, section: source.id, path: s.path, reason: `Name taken by a skill in "${owner}".` });
      continue;
    }
    taken.set(s.name, source.id);
    skills.push({
      name: s.name,
      description: s.description,
      section: source.id,
      category: s.category,
      requires: [],
      author: locked.repo.split("/")[0],
      repo: locked.repo,
      path: s.path,
      sha: locked.sha,
      url: `https://github.com/${locked.repo}/tree/${locked.sha}/${s.path}`,
      worksInClaude: true,
      license: s.license,
    });
  }
}

const sections = [{ id: "make0", label: "From Make0" }, ...sources.filter((s) => lock.sources.some((l) => l.id === s.id)).map((s) => ({ id: s.id, label: s.label }))];

// 3. catalog.json. generatedAt only moves when something else changed.
const previous = readJson<Catalog>(CATALOG_FILE);
const body = { version: CATALOG_VERSION, sections, skills, skipped };
const sameAsBefore = previous && json({ ...previous, generatedAt: undefined }) === json({ ...body, generatedAt: undefined });
const catalog: Catalog = {
  version: CATALOG_VERSION,
  generatedAt: sameAsBefore ? previous.generatedAt : new Date().toISOString().replace(/\.\d+Z$/, "Z"),
  sections,
  skills,
  skipped,
};

// 4. .claude-plugin/marketplace.json: one plugin holding all our skills.
const marketplace = {
  name: "make0-awesome-skills",
  owner: { name: "make0" },
  metadata: {
    description: "Skills for Make0 and Claude. Most need the Make0 Mac app's tools; see the README for which also work in Claude Code.",
    version: "1",
  },
  plugins: [
    {
      name: "make0-skills",
      description: "Make0's skills: video, brand, social, automation, memory, canvas and Mac recipes.",
      source: "./",
      strict: false,
      skills: own.map((s) => `./${s.rel}`),
    },
  ],
};

// 5. README tables.
function escapeCell(text: string): string {
  return text.replace(/\|/g, "\\|").replace(/\n/g, " ");
}

function readmeTables(): string {
  const out: string[] = [];
  for (const section of sections) {
    const inSection = skills.filter((s) => s.section === section.id);
    const source = lock.sources.find((l) => l.id === section.id);
    out.push(`### ${section.label} (${inSection.length})`, "");
    if (source) out.push(`From [${source.repo}](https://github.com/${source.repo}/tree/${source.sha}) at \`${source.sha.slice(0, 7)}\`, synced weekly.`, "");
    if (!inSection.length) {
      out.push("_None yet._", "");
      continue;
    }
    const categories = [...new Set(inSection.map((s) => s.category))].sort((a, b) =>
      CATEGORY_LABELS[a].localeCompare(CATEGORY_LABELS[b]),
    );
    for (const category of categories) {
      out.push(`#### ${CATEGORY_LABELS[category]}`, "");
      if (section.id === "make0") {
        out.push("| Skill | What it does | Also in Claude Code |", "|---|---|---|");
      } else {
        out.push("| Skill | What it does |", "|---|---|");
      }
      for (const s of inSection.filter((x) => x.category === category).sort((a, b) => a.name.localeCompare(b.name))) {
        const link = section.id === "make0" ? s.path : s.url;
        const row = `| [\`${s.name}\`](${link}) | ${escapeCell(s.description)} |`;
        out.push(section.id === "make0" ? `${row} ${s.worksInClaude ? "Yes" : "No"} |` : row);
      }
      out.push("");
    }
  }
  return out.join("\n").trimEnd();
}

let readme = fs.existsSync(README_FILE) ? fs.readFileSync(README_FILE, "utf8") : "";
const start = readme.indexOf(README_START);
const end = readme.indexOf(README_END);
if (start < 0 || end < start) {
  errors.push(`README.md needs ${README_START} and ${README_END} markers.`);
} else {
  readme = `${readme.slice(0, start + README_START.length)}\n${readmeTables()}\n${readme.slice(end)}`;
}

// 6. Report, then write or check.
for (const w of warnings) console.warn(`warning: ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`error: ${e}`);
  console.error(`\n${errors.length} problem(s). See CONTRIBUTING.md for the rules.`);
  process.exit(1);
}

const outputs: Array<[string, string]> = [
  [CATALOG_FILE, json(catalog)],
  [MARKETPLACE_FILE, json(marketplace)],
  [README_FILE, readme],
];

const summary = `${own.length} Make0 skills, ${skills.length - own.length} from outside sources, ${skipped.length} skipped.`;

if (check) {
  // A skill's SHA and URL depend on commits (a squash merge changes them), and
  // build.yml rewrites them on main; compare everything else.
  const normalize = (text: string) => {
    const data = JSON.parse(text) as Catalog;
    return json({ ...data, generatedAt: "", skills: data.skills.map((s) => ({ ...s, sha: s.section === "make0" ? "" : s.sha, url: s.section === "make0" ? "" : s.url })) });
  };
  const stale = outputs
    .filter(([file, text]) => {
      if (!fs.existsSync(file)) return true;
      const current = fs.readFileSync(file, "utf8");
      if (file === CATALOG_FILE) {
        try {
          return normalize(current) !== normalize(text);
        } catch {
          return true;
        }
      }
      return current !== text;
    })
    .map(([file]) => path.relative(ROOT, file));
  if (stale.length) {
    console.error(`error: generated files are out of date: ${stale.join(", ")}. Run npm run build and commit the result.`);
    process.exit(1);
  }
  console.log(`OK: ${summary}`);
} else {
  for (const [file, text] of outputs) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) fs.writeFileSync(file, text);
  }
  console.log(`Built: ${summary}`);
}
