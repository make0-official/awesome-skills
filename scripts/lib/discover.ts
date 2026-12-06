/**
 * Finds skill folders in a repo the same way the Make0 desktop app does
 * (pluginSkillDirs, findSkillFolders and listStagedSkills in gitchat
 * desktop/main/skillImport.ts): folders a Claude plugin or marketplace
 * manifest lists first, then any SKILL.md up to 4 folders deep.
 */
import fs from "node:fs";
import path from "node:path";

const SKIP_DIRS = new Set([".git", "node_modules", "__MACOSX", "__pycache__", ".venv", "venv"]);

/** Folders under `root` with a SKILL.md (not inside another skill), up to `maxDepth` deep. */
export function findSkillFolders(root: string, maxDepth = 4): string[] {
  const found: string[] = [];
  const walk = (dir: string, depth: number) => {
    if (fs.existsSync(path.join(dir, "SKILL.md"))) {
      found.push(dir);
      return;
    }
    if (depth >= maxDepth) return;
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      if (entry.isDirectory() && !entry.name.startsWith(".") && !SKIP_DIRS.has(entry.name)) {
        walk(path.join(dir, entry.name), depth + 1);
      }
    }
  };
  walk(root, 0);
  return found;
}

/** Folders a Claude Code plugin or marketplace repo says hold skills. Relative to `root`. */
export function pluginSkillDirs(root: string): string[] {
  const readJson = (file: string): Record<string, unknown> | null => {
    try {
      return JSON.parse(fs.readFileSync(path.join(root, file), "utf8")) as Record<string, unknown>;
    } catch {
      return null;
    }
  };
  const safe = (rel: string) => {
    const clean = path.posix.normalize(rel.replace(/^\.\//, ""));
    return clean && !clean.startsWith("..") && !path.posix.isAbsolute(clean) ? clean : null;
  };
  const skillsOf = (pluginDir: string, manifest: Record<string, unknown> | null): string[] => {
    const listed = manifest?.skills;
    const paths = Array.isArray(listed) ? listed : typeof listed === "string" ? [listed] : ["skills"];
    return paths
      .filter((p): p is string => typeof p === "string")
      .map((p) => safe(path.posix.join(pluginDir, p)))
      .filter((p): p is string => !!p);
  };
  const out = new Set<string>();
  const market = readJson(".claude-plugin/marketplace.json");
  if (Array.isArray(market?.plugins)) {
    for (const plugin of market!.plugins as Array<Record<string, unknown>>) {
      const source = typeof plugin?.source === "string" ? safe(plugin.source) : null;
      if (source === null) continue;
      const own = readJson(path.posix.join(source, ".claude-plugin/plugin.json"));
      for (const dir of skillsOf(source, plugin.skills !== undefined ? plugin : own)) out.add(dir);
    }
  }
  const plugin = readJson(".claude-plugin/plugin.json");
  if (plugin) for (const dir of skillsOf("", plugin)) out.add(dir);
  return [...out].filter((dir) => fs.existsSync(path.join(root, dir)));
}

/** Every skill folder in a repo checkout, as paths relative to `root` ("/"-separated). */
export function discoverSkills(root: string): string[] {
  const folders = new Set<string>();
  for (const dir of pluginSkillDirs(root)) {
    for (const f of findSkillFolders(path.join(root, dir), 2)) folders.add(f);
  }
  for (const f of findSkillFolders(root)) folders.add(f);
  return [...folders].map((f) => path.relative(root, f).split(path.sep).join("/"));
}
