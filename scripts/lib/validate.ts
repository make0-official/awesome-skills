/**
 * The rules every skill in the catalog must pass. They match the Make0 desktop
 * app's limits (gitchat desktop/main/skillIndex.ts and skillImport.ts), so
 * nothing listed here fails to install.
 */
import fs from "node:fs";
import path from "node:path";
import { CATEGORIES, guessCategory, type Category } from "./categories.ts";
import { MAX_FRONT_MATTER_BYTES, readFrontMatter } from "./frontmatter.ts";
import { CLAUDE_COMPATIBLE_TOOLS, KNOWN_TOOLS, WEB_ONLY_TOOLS } from "./tools.ts";

export const SKILL_NAME = /^[a-z0-9][a-z0-9-]{0,63}$/;
export const MAX_DESCRIPTION_CHARS = 300;
/** IMPORT_LIMITS in desktop/main/skillImport.ts. */
export const LIMITS = { maxFiles: 500, maxBytes: 20 * 1024 * 1024, maxFileBytes: 5 * 1024 * 1024 };
/** Advice, not a rule: long SKILL.md files should move detail into reference files. */
export const SKILL_MD_LINE_TARGET = 200;

export type SkillInfo = {
  name: string;
  description: string;
  category: Category;
  requires: string[];
  author: string;
  version: number | null;
  license: string | null;
  modelInvocable: boolean;
  worksInClaude: boolean;
  files: number;
  bytes: number;
};

export type Checked = { skill: SkillInfo | null; errors: string[]; warnings: string[] };

type Options = {
  /** Our own skills must carry metadata.make0; outside skills won't. */
  own: boolean;
  /** Folder name the skill must match (ours). */
  folderName?: string;
};

const IGNORED_FILES = new Set([".DS_Store"]);

export function checkSkill(dir: string, opts: Options): Checked {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Files: no links or special files, nothing over the limits, no install hooks.
  let files = 0;
  let bytes = 0;
  const walk = (d: string) => {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, entry.name);
      const rel = path.relative(dir, full).split(path.sep).join("/");
      if (entry.isSymbolicLink()) {
        errors.push(`${rel} is a symlink; skills can't contain links.`);
        continue;
      }
      if (entry.isDirectory()) {
        if (entry.name === ".git" || entry.name === "node_modules") {
          errors.push(`${rel}/ must not be committed in a skill.`);
          continue;
        }
        walk(full);
        continue;
      }
      if (!entry.isFile()) {
        errors.push(`${rel} isn't a plain file.`);
        continue;
      }
      if (IGNORED_FILES.has(entry.name)) continue;
      const size = fs.statSync(full).size;
      files += 1;
      bytes += size;
      if (size > LIMITS.maxFileBytes) errors.push(`${rel} is over ${LIMITS.maxFileBytes / 1024 / 1024} MB.`);
      if (rel === "hooks/hooks.json" || rel.startsWith(".claude-plugin/")) {
        errors.push(`${rel}: skills can't ship hooks or plugin manifests.`);
      }
      if (entry.name === "package.json") {
        try {
          const scripts = JSON.parse(fs.readFileSync(full, "utf8"))?.scripts ?? {};
          for (const hook of ["preinstall", "install", "postinstall", "prepare"]) {
            if (scripts[hook]) errors.push(`${rel} has an "${hook}" script; skills can't run install hooks.`);
          }
        } catch {
          errors.push(`${rel} isn't valid JSON.`);
        }
      }
    }
  };
  walk(dir);
  if (files > LIMITS.maxFiles) errors.push(`More than ${LIMITS.maxFiles} files (${files}).`);
  if (bytes > LIMITS.maxBytes) errors.push(`More than ${LIMITS.maxBytes / 1024 / 1024} MB (${(bytes / 1024 / 1024).toFixed(1)} MB).`);

  // SKILL.md and its front matter.
  const skillMd = path.join(dir, "SKILL.md");
  if (!fs.existsSync(skillMd) || !fs.lstatSync(skillMd).isFile()) {
    errors.push("No SKILL.md.");
    return { skill: null, errors, warnings };
  }
  const text = fs.readFileSync(skillMd, "utf8");
  const fm = readFrontMatter(text);
  if ("error" in fm) {
    errors.push(fm.error);
    return { skill: null, errors, warnings };
  }
  if (fm.bytes > MAX_FRONT_MATTER_BYTES) errors.push(`Front matter is ${fm.bytes} bytes; the limit is ${MAX_FRONT_MATTER_BYTES}.`);

  const { data } = fm;
  const name = typeof data.name === "string" ? data.name.trim() : "";
  if (!SKILL_NAME.test(name)) errors.push(`name "${String(data.name ?? "").slice(0, 80)}" must match ${SKILL_NAME}.`);
  if (opts.folderName !== undefined && name && name !== opts.folderName) {
    errors.push(`name "${name}" must equal the folder name "${opts.folderName}".`);
  }

  let description = typeof data.description === "string" ? data.description.replace(/\s+/g, " ").trim() : "";
  if (!description) errors.push("description is missing.");
  else if (description.length > MAX_DESCRIPTION_CHARS) {
    // Ours must fit. Outside skills still install (the app cuts the line), so
    // list them with the description cut the same way.
    if (opts.own) errors.push(`description is ${description.length} chars; the app cuts at ${MAX_DESCRIPTION_CHARS}.`);
    else {
      warnings.push(`description is ${description.length} chars; listed cut to ${MAX_DESCRIPTION_CHARS}, as the app shows it.`);
      description = description.slice(0, MAX_DESCRIPTION_CHARS);
    }
  }

  const disable = data["disable-model-invocation"];
  const modelInvocable = !(disable === true || /^(true|yes)$/i.test(String(disable ?? "")));

  let category: Category = "other";
  let requires: string[] = [];
  let author = "";
  let version: number | null = null;
  const make0 = (data.metadata as Record<string, unknown> | undefined)?.make0 as Record<string, unknown> | undefined;

  if (opts.own) {
    if (!make0 || typeof make0 !== "object") {
      errors.push("metadata.make0 is missing (category, requires, author, version).");
    } else {
      if (typeof make0.category === "string" && (CATEGORIES as readonly string[]).includes(make0.category)) {
        category = make0.category as Category;
      } else {
        errors.push(`metadata.make0.category must be one of: ${CATEGORIES.join(", ")}.`);
      }
      if (!Array.isArray(make0.requires) || !make0.requires.every((t) => typeof t === "string")) {
        errors.push("metadata.make0.requires must be a list of tool names ([] for none).");
      } else {
        requires = make0.requires as string[];
        for (const tool of requires) {
          const webOnly = WEB_ONLY_TOOLS.get(tool);
          if (webOnly) errors.push(`metadata.make0.requires: "${tool}" isn't available in the desktop app (${webOnly}).`);
          else if (!KNOWN_TOOLS.has(tool)) errors.push(`metadata.make0.requires: unknown tool "${tool}" (see scripts/lib/tools.ts).`);
        }
      }
      if (typeof make0.author !== "string" || !make0.author.trim()) errors.push("metadata.make0.author is missing.");
      else author = make0.author.trim();
      if (!Number.isInteger(make0.version) || (make0.version as number) < 1) errors.push("metadata.make0.version must be a whole number ≥ 1.");
      else version = make0.version as number;
    }
    const lines = fm.body.split("\n").length;
    if (lines > SKILL_MD_LINE_TARGET) warnings.push(`SKILL.md body is ${lines} lines; aim for under ${SKILL_MD_LINE_TARGET} and move detail into reference files.`);
  } else {
    category = guessCategory(name, description);
  }

  const license = typeof data.license === "string" ? data.license.trim() : null;
  const worksInClaude = requires.every((t) => CLAUDE_COMPATIBLE_TOOLS.has(t));

  if (errors.length) return { skill: null, errors, warnings };
  return {
    skill: { name, description, category, requires, author, version, license, modelInvocable, worksInClaude, files, bytes },
    errors,
    warnings,
  };
}
