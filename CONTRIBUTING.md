# Contributing a skill

## 1. Make the folder

```
skills/<name>/
├── SKILL.md
└── reference/…      # optional: longer material SKILL.md points to
```

`SKILL.md` starts with front matter:

```yaml
---
name: launch-video
description: Make a 30–60s product launch video with narration, stock footage and motion graphics, rendered as MP4.
metadata:
  make0:
    category: video            # video | voice | image | brand | social | research | automation | memory | canvas | mac
    requires: [code_sandbox, generate_speech, search_stock_media]
    author: Make0
    version: 1
---
```

- **name**: lowercase letters, digits and `-`, up to 64 characters, and the same as the folder name. It must be unique across the whole catalog, outside sources included.
- **description**: up to 300 characters (the app cuts the rest). The model sees only this line when it decides whether to use the skill, so start with what the skill does and when to use it.
- **metadata.make0.requires**: the Make0 tools the recipe relies on, from [`scripts/lib/tools.ts`](scripts/lib/tools.ts). Use `[]` for none. A skill that needs only file, shell and web search tools is marked as also working in Claude Code.
- **metadata.make0.version**: a whole number. Bump it when you change the skill in a way users should update for.
- Optional: `disable-model-invocation: true` if only the user should start the skill (as `/name`).

Skills run only in the Make0 desktop app, which doesn't have social posting (`create_social_posts`) or app connectors (GitHub, Notion, Figma, Gmail, Google Drive). Don't write skills that post or schedule to social networks or depend on a connector; the validator rejects them in `requires`. Writing a caption for the user to copy is fine.

## 2. Write the recipe, not the tool manual

Make0's tool descriptions already explain *how* each tool works. A skill holds the *recipe*:

- the order of steps, and which tools to use in which order
- the quality bar: what to check before handing the result back
- house style, and the pitfalls you've seen

Don't copy tool instructions into the skill. Keep `SKILL.md` under about 200 lines, and move long reference material (style guides, examples, templates) into files it points to, e.g. `reference/style.md`. The agent reads those only when needed.

## 3. Rules CI enforces

These match the Make0 app's limits, so nothing in the catalog fails to install:

- front matter ≤ 4 KB, valid YAML
- per skill: ≤ 500 files, ≤ 20 MB total, ≤ 5 MB per file
- no symlinks, no `.git` or `node_modules`, no hooks (`hooks/hooks.json`, `.claude-plugin/`), no `package.json` install scripts
- `category` from the fixed list; every `requires` entry is a known tool

## 4. Build and test

```bash
npm install
npm run build
```

This validates every skill and regenerates `catalog.json`, `.claude-plugin/marketplace.json` and the README tables. Commit those too; the PR check fails if they're out of date.

Then test it in the Make0 Mac app: push your branch, use Settings → Skills → Install from GitHub with `make0-official/awesome-skills/tree/<your-branch>/skills/<name>`, run two or three real prompts, and check that the app shows the skill was loaded and the agent gets the result. Mention what you tried in the PR.

## Outside sources

To list skills from another repo, add it to `sources.json` with `"autoMerge": false`, then run `npm run sync` and `npm run build`. The weekly sync opens a PR when a source moves; sources with `autoMerge: true` merge themselves once `validate` passes, others wait for review.
