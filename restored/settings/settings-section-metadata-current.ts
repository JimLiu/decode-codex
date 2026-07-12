// Restored from ref/webview/assets/app-initial~app-main~hotkey-window-thread-page~keyboard-shortcuts-settings~thread-app-shell~cf704xib-Do6EGhkP.js
// Settings-section identifiers and navigation metadata shared by current settings surfaces.

export const settingsSectionIds = [
  "general-settings",
  "import",
  "profile",
  "keyboard-shortcuts",
  "codex-micro",
  "appshots",
  "appearance",
  "voice",
  "pets",
  "agent",
  "git-settings",
  "data-controls",
  "cloud-settings",
  "cloud-environments",
  "code-review",
  "personalization",
  "usage",
  "debug",
  "browser-use",
  "computer-use",
  "local-environments",
  "worktrees",
  "environments",
  "mcp-settings",
  "hooks-settings",
  "connections",
  "plugins-settings",
  "skills-settings",
] as const;

export type SettingsSectionId = (typeof settingsSectionIds)[number];

export const defaultSettingsSection =
  "general-settings" satisfies SettingsSectionId;

export const SettingsSchemaValueType = {
  String: "string",
  Array: "array",
  Record: "record",
} as const;

export type SettingsSchemaValueType =
  (typeof SettingsSchemaValueType)[keyof typeof SettingsSchemaValueType];

export type SettingsNavigationSection = {
  slug: SettingsSectionId;
};

export const settingsNavigationSections = [
  { slug: "general-settings" },
  { slug: "import" },
  { slug: "profile" },
  { slug: "appearance" },
  { slug: "voice" },
  { slug: "pets" },
  { slug: "appshots" },
  { slug: "git-settings" },
  { slug: "connections" },
  { slug: "cloud-settings" },
  { slug: "cloud-environments" },
  { slug: "code-review" },
  { slug: "local-environments" },
  { slug: "worktrees" },
  { slug: "agent" },
  { slug: "personalization" },
  { slug: "keyboard-shortcuts" },
  { slug: "codex-micro" },
  { slug: "usage" },
  { slug: "debug" },
  { slug: "browser-use" },
  { slug: "computer-use" },
  { slug: "mcp-settings" },
  { slug: "hooks-settings" },
  { slug: "plugins-settings" },
  { slug: "skills-settings" },
  { slug: "data-controls" },
] as const satisfies readonly SettingsNavigationSection[];

export function initSettingsSectionMetadataChunk(): void {}
