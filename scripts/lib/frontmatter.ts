import { parse } from "yaml";

/** The app reads only the first 4 KB of SKILL.md for front matter (skillIndex.ts). */
export const MAX_FRONT_MATTER_BYTES = 4 * 1024;

export type FrontMatter = { data: Record<string, unknown>; bytes: number; body: string };

/**
 * Splits SKILL.md into its YAML front matter and body. Returns an error string
 * when there's no front matter or it isn't valid YAML.
 */
export function readFrontMatter(text: string): FrontMatter | { error: string } {
  const src = text.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  if (!src.startsWith("---\n")) return { error: "SKILL.md must start with --- front matter." };
  const end = src.indexOf("\n---", 3);
  if (end < 0) return { error: "SKILL.md front matter has no closing ---." };
  const yamlText = src.slice(4, end + 1);
  // Bytes up to and including the closing --- line, as the app reads them.
  const bytes = Buffer.byteLength(src.slice(0, end + 4), "utf8");
  let data: unknown;
  try {
    data = parse(yamlText);
  } catch (error) {
    return { error: `Front matter isn't valid YAML: ${(error as Error).message.split("\n")[0]}` };
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) return { error: "Front matter must be a YAML map." };
  const afterClose = src.indexOf("\n", end + 4);
  return { data: data as Record<string, unknown>, bytes, body: afterClose < 0 ? "" : src.slice(afterClose + 1) };
}
