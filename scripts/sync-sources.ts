/**
 * Resolves each outside repo in sources.json to a pinned commit and lists the
 * skills in it, writing sources.lock.json. Outside skills are never copied
 * here: the catalog points at their own repo and SHA.
 *
 *   npm run sync                 # all sources
 *   npm run sync -- anthropic    # one source by id
 *
 * Uses GITHUB_TOKEN or GH_TOKEN when set (Actions sets GITHUB_TOKEN).
 * In Actions it writes `changed` and `auto_merge` to $GITHUB_OUTPUT and a PR
 * body to .tmp/sync-pr-body.md.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { discoverSkills } from "./lib/discover.ts";
import { checkSkill } from "./lib/validate.ts";
import type { Category } from "./lib/categories.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCES_FILE = path.join(ROOT, "sources.json");
const LOCK_FILE = path.join(ROOT, "sources.lock.json");

export type Source = { id: string; label: string; repo: string; ref: string; autoMerge: boolean; exclude: string[] };
export type LockedSkill = {
  name: string;
  description: string;
  path: string;
  category: Category;
  license: string | null;
  modelInvocable: boolean;
};
export type LockedSource = {
  id: string;
  label: string;
  repo: string;
  ref: string;
  sha: string;
  autoMerge: boolean;
  skills: LockedSkill[];
  skipped: Array<{ path: string; reason: string }>;
};
export type Lock = { version: 1; sources: LockedSource[] };

const SOURCE_ID = /^[a-z0-9][a-z0-9-]{0,31}$/;
const REPO = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

export function readSources(): Source[] {
  const raw = JSON.parse(fs.readFileSync(SOURCES_FILE, "utf8")) as { sources?: unknown };
  if (!Array.isArray(raw.sources)) throw new Error("sources.json: `sources` must be a list.");
  const ids = new Set<string>(["make0"]);
  return raw.sources.map((s: Record<string, unknown>, i: number) => {
    const where = `sources.json sources[${i}]`;
    if (typeof s.id !== "string" || !SOURCE_ID.test(s.id)) throw new Error(`${where}: bad id.`);
    if (ids.has(s.id)) throw new Error(`${where}: id "${s.id}" is taken.`);
    ids.add(s.id);
    if (typeof s.repo !== "string" || !REPO.test(s.repo)) throw new Error(`${where}: repo must be "owner/name".`);
    return {
      id: s.id,
      label: typeof s.label === "string" && s.label ? s.label : s.id,
      repo: s.repo,
      ref: typeof s.ref === "string" && s.ref ? s.ref : "main",
      autoMerge: s.autoMerge === true,
      exclude: Array.isArray(s.exclude) ? s.exclude.filter((e): e is string => typeof e === "string") : [],
    };
  });
}

export function readLock(): Lock {
  try {
    return JSON.parse(fs.readFileSync(LOCK_FILE, "utf8")) as Lock;
  } catch {
    return { version: 1, sources: [] };
  }
}

function headers(): Record<string, string> {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  return {
    Accept: "application/vnd.github+json",
    "User-Agent": "make0-awesome-skills-sync",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function github<T>(url: string): Promise<T> {
  const res = await fetch(`https://api.github.com${url}`, { headers: headers() });
  if (!res.ok) throw new Error(`GitHub ${url}: ${res.status} ${res.statusText}`);
  return (await res.json()) as T;
}

async function repoLicense(repo: string): Promise<string | null> {
  try {
    const data = await github<{ license?: { spdx_id?: string } }>(`/repos/${repo}/license`);
    const id = data.license?.spdx_id;
    return id && id !== "NOASSERTION" ? id : null;
  } catch {
    return null;
  }
}

/** Downloads and unpacks the repo at `sha`; returns the checkout folder. */
async function download(repo: string, sha: string, into: string): Promise<string> {
  const res = await fetch(`https://api.github.com/repos/${repo}/tarball/${sha}`, { headers: headers(), redirect: "follow" });
  if (!res.ok || !res.body) throw new Error(`Download ${repo}@${sha}: ${res.status} ${res.statusText}`);
  const tarball = path.join(into, "repo.tar.gz");
  fs.writeFileSync(tarball, Buffer.from(await res.arrayBuffer()));
  const out = path.join(into, "src");
  fs.mkdirSync(out);
  // --no-same-owner: plain files only matter; links are caught by checkSkill.
  const tar = spawnSync("tar", ["-xzf", tarball, "-C", out, "--no-same-owner"], { encoding: "utf8" });
  if (tar.status !== 0) throw new Error(`Unpack ${repo}: ${tar.stderr}`);
  const [top] = fs.readdirSync(out);
  return path.join(out, top);
}

function folderLicense(dir: string): string | null {
  const file = fs.readdirSync(dir).find((f) => /^(LICENSE|LICENCE|COPYING)(\.(md|txt))?$/i.test(f));
  return file ? `See ${file}` : null;
}

export async function syncSource(source: Source): Promise<LockedSource> {
  const { sha } = await github<{ sha: string }>(`/repos/${source.repo}/commits/${encodeURIComponent(source.ref)}`);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `awesome-skills-${source.id}-`));
  try {
    const checkout = await download(source.repo, sha, tmp);
    const repoLic = await repoLicense(source.repo);
    const skills: LockedSkill[] = [];
    const skipped: LockedSource["skipped"] = [];
    const seen = new Set<string>();
    for (const rel of discoverSkills(checkout).sort()) {
      const dir = path.join(checkout, rel);
      const checked = checkSkill(dir, { own: false });
      if (!checked.skill) {
        skipped.push({ path: rel, reason: checked.errors.join(" ") });
        continue;
      }
      const { name, description, category, license, modelInvocable } = checked.skill;
      if (source.exclude.includes(name) || source.exclude.includes(rel)) {
        skipped.push({ path: rel, reason: "Excluded in sources.json." });
        continue;
      }
      if (seen.has(name)) {
        skipped.push({ path: rel, reason: `Another skill in this repo is also named "${name}".` });
        continue;
      }
      seen.add(name);
      skills.push({
        name,
        description,
        path: rel,
        category,
        license: license ?? folderLicense(dir) ?? repoLic,
        modelInvocable,
      });
    }
    return { id: source.id, label: source.label, repo: source.repo, ref: source.ref, sha, autoMerge: source.autoMerge, skills, skipped };
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

async function main() {
  const only = process.argv.slice(2).filter((a) => !a.startsWith("-"));
  const sources = readSources();
  const before = readLock();
  const prior = new Map(before.sources.map((s) => [s.id, s]));
  const next: LockedSource[] = [];

  for (const source of sources) {
    if (only.length && !only.includes(source.id)) {
      const kept = prior.get(source.id);
      if (kept) next.push(kept);
      continue;
    }
    process.stdout.write(`Syncing ${source.id} (${source.repo}@${source.ref})… `);
    const locked = await syncSource(source);
    console.log(`${locked.sha.slice(0, 7)}: ${locked.skills.length} skills, ${locked.skipped.length} skipped`);
    for (const s of locked.skipped) console.log(`  skipped ${s.path}: ${s.reason}`);
    next.push(locked);
  }

  const lock: Lock = { version: 1, sources: next };
  const text = `${JSON.stringify(lock, null, 2)}\n`;
  const changedIds = next
    .filter((s) => JSON.stringify(s) !== JSON.stringify(prior.get(s.id)))
    .map((s) => s.id)
    .concat(before.sources.filter((s) => !next.some((n) => n.id === s.id)).map((s) => s.id));
  const changed = changedIds.length > 0;
  if (changed) fs.writeFileSync(LOCK_FILE, text);
  console.log(changed ? `sources.lock.json updated: ${changedIds.join(", ")}` : "sources.lock.json unchanged.");

  // A sync PR merges itself only if every changed source allows it.
  const autoMerge = changed && changedIds.every((id) => next.find((s) => s.id === id)?.autoMerge === true);
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `changed=${changed}\nauto_merge=${autoMerge}\n`);
  }
  if (changed) {
    const lines = ["Weekly sync of outside skill repos (`sources.json`).", ""];
    for (const id of changedIds) {
      const now = next.find((s) => s.id === id);
      const was = prior.get(id);
      if (!now) {
        lines.push(`- **${id}**: removed`);
        continue;
      }
      const wasNames = new Set(was?.skills.map((s) => s.name) ?? []);
      const nowNames = new Set(now.skills.map((s) => s.name));
      const added = [...nowNames].filter((n) => !wasNames.has(n));
      const removed = [...wasNames].filter((n) => !nowNames.has(n));
      const compare = was ? `https://github.com/${now.repo}/compare/${was.sha}...${now.sha}` : `https://github.com/${now.repo}/tree/${now.sha}`;
      lines.push(`- **${id}** (${now.repo}): ${was ? was.sha.slice(0, 7) : "new"} → [${now.sha.slice(0, 7)}](${compare}), ${now.skills.length} skills`);
      if (added.length) lines.push(`  - added: ${added.join(", ")}`);
      if (removed.length) lines.push(`  - removed: ${removed.join(", ")}`);
      if (now.skipped.length) lines.push(`  - skipped: ${now.skipped.map((s) => s.path).join(", ")}`);
    }
    lines.push("", autoMerge ? "All changed sources allow auto-merge; this PR merges once `validate` passes." : "Needs review: a changed source has `autoMerge: false`.");
    fs.mkdirSync(path.join(ROOT, ".tmp"), { recursive: true });
    fs.writeFileSync(path.join(ROOT, ".tmp", "sync-pr-body.md"), `${lines.join("\n")}\n`);
  }
}

if (process.argv[1]?.endsWith("sync-sources.ts")) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
