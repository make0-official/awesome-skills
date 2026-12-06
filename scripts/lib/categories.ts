/** Categories a skill can have. `other` is only for synced outside skills. */
export const CATEGORIES = ["video", "voice", "image", "brand", "social", "research", "automation", "memory", "canvas", "mac"] as const;
export type Category = (typeof CATEGORIES)[number] | "other";

export const CATEGORY_LABELS: Record<Category, string> = {
  video: "Video",
  voice: "Voice",
  image: "Images",
  brand: "Brand",
  social: "Social",
  research: "Research",
  automation: "Automation",
  memory: "Memory",
  canvas: "Docs, decks & canvas",
  mac: "Mac",
  other: "Other",
};

/**
 * Outside skills have no Make0 metadata: guess a category from words in the
 * name and description. First match wins; no match is `other`.
 */
const KEYWORDS: Array<[Category, RegExp]> = [
  ["video", /\b(video|animation|gif|motion|film|reel|remotion|hyperframes)\b/i],
  ["voice", /\b(voice|voiceover|narrat\w*|speech|dub\w*|audio|podcast)\b/i],
  ["image", /\b(image|images|photo\w*|illustration|thumbnail|banner|art)\b/i],
  ["brand", /\b(brand|logo|theme|guidelines?|style guide|colou?rs?|typography)\b/i],
  ["social", /\b(social|linkedin|twitter|tweet|instagram|tiktok|slack|post)\b/i],
  ["canvas", /\b(pptx?|docx?|xlsx?|pdf|slides?|deck|presentation|document|spreadsheet|canvas|artifact|poster|design)\b/i],
  ["research", /\b(research|investigat\w*|sources|citations?|literature)\b/i],
  ["memory", /\b(memory|memories|notes?|knowledge|recall)\b/i],
  ["automation", /\b(automat\w*|workflow|schedule|report|email|mcp|server)\b/i],
  ["mac", /\b(mac|macos|browser|webapp|playwright|terminal|shell)\b/i],
];

export function guessCategory(name: string, description: string): Category {
  const text = `${name.replace(/-/g, " ")} ${description}`;
  for (const [category, re] of KEYWORDS) if (re.test(text)) return category;
  return "other";
}
