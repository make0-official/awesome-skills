/**
 * Tool names a skill may list in `metadata.make0.requires`.
 *
 * Copied from gitchat: server/chatAgent/tools.ts (server tools) and
 * server/chatAgent/localTools.ts (LOCAL_TOOL_DEFINITIONS, Mac tools).
 * Skills are desktop-only, so tools the desktop app turns off are left out
 * (desktopWebOnlyPrompt in localTools.ts): social posting and app connectors.
 * When Make0 adds or renames a tool, update this file in the same PR as the
 * skill that needs it.
 */

export const SERVER_TOOLS = [
  "retrieve_memories",
  "add_or_update_memory",
  "get_brand_kit",
  "update_brand_kit",
  "web_search",
  "search_stock_media",
  "search_web_images",
  "spotlight_search",
  "get_file_signed_urls",
  "create_public_file_urls",
  "code_sandbox",
  "create_presentation",
  "edit_presentation",
  "create_document",
  "create_text",
  "create_web_app",
  "edit_web_app",
  "generate_image",
  "generate_speech",
  "get_account_usage",
  "manage_calendar_tasks",
  "send_email",
] as const;

/** Web-app only: listing one in `requires` is an error with this reason. */
export const WEB_ONLY_TOOLS: ReadonlyMap<string, string> = new Map([
  ["create_social_posts", "social posting is web-app only"],
  ["github_recent_commits", "app connectors are web-app only"],
  ["notion_search", "app connectors are web-app only"],
  ["figma_files", "app connectors are web-app only"],
  ["gmail_email", "app connectors are web-app only"],
  ["google_drive", "app connectors are web-app only"],
]);

export const LOCAL_TOOLS = [
  "load_skill",
  "install_skill",
  "list_files",
  "read_file",
  "search_files",
  "write_file",
  "run_command",
  "terminal_run",
  "terminal_keys",
  "terminal_read",
  "browser_open",
  "browser_read",
  "browser_screenshot",
  "browser_click",
  "browser_type",
  "browser_scroll",
  "browser_back",
] as const;

export const KNOWN_TOOLS: ReadonlySet<string> = new Set([...SERVER_TOOLS, ...LOCAL_TOOLS]);

/**
 * Make0 tools that Claude Code has an equivalent for (file and shell tools,
 * web search). A skill that requires only these is marked `worksInClaude`.
 */
export const CLAUDE_COMPATIBLE_TOOLS: ReadonlySet<string> = new Set([
  "list_files",
  "read_file",
  "search_files",
  "write_file",
  "run_command",
  "web_search",
]);
