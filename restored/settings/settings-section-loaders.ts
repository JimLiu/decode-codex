// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js

export const SETTINGS_SECTION_SLUGS = [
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
  "code-review",
  "cloud-settings",
  "cloud-environments",
  "personalization",
  "usage",
  "debug",
  "computer-use",
  "browser-use",
  "local-environments",
  "worktrees",
  "environments",
  "mcp-settings",
  "hooks-settings",
  "connections",
  "plugins-settings",
  "skills-settings",
] as const;

export type SettingsSectionSlug = (typeof SETTINGS_SECTION_SLUGS)[number];
export type SettingsSectionLoader = () => Promise<unknown>;

export function createRetryablePrefetcher(loader: SettingsSectionLoader) {
  let pending: Promise<void> | undefined;
  return () =>
    (pending ??= Promise.resolve()
      .then(loader)
      .then(() => undefined)
      .catch((error: unknown) => {
        pending = undefined;
        throw error;
      }));
}

const rawSettingsSectionLoaders: Record<
  SettingsSectionSlug,
  SettingsSectionLoader
> = {
  "general-settings": () => import("./general-settings-page"),
  import: () => import("./import-settings"),
  profile: () => import("./general-settings-current"),
  "keyboard-shortcuts": () => import("./keyboard-shortcuts-settings"),
  "codex-micro": () => import("./general-settings-current"),
  appshots: () => import("./appshots-settings"),
  appearance: () => import("./appearance-settings"),
  voice: () => import("./general-settings-current"),
  pets: () => import("./pets-settings"),
  agent: () => import("./agent-settings"),
  "git-settings": () => import("./git-settings"),
  "data-controls": () => import("./data-controls"),
  "code-review": () => import("./code-review-settings"),
  "cloud-settings": () => import("./cloud-preferences-settings"),
  "cloud-environments": () => import("./cloud-environments-settings-page"),
  personalization: () => import("./personalization-settings"),
  usage: () => import("./usage-settings"),
  debug: () => import("./general-settings-current"),
  "computer-use": () => import("./computer-use-settings"),
  "browser-use": () => import("./computer-use-settings"),
  "local-environments": () => import("./local-environments-settings-page"),
  worktrees: () => import("./worktrees-settings-page"),
  environments: () => import("./settings-external-section"),
  "mcp-settings": () => import("./mcp-settings"),
  "hooks-settings": () => import("./hooks-settings-page"),
  connections: () => import("./remote-connections-page"),
  "plugins-settings": () => import("./plugins-settings"),
  "skills-settings": () => import("./skills-settings"),
};

export const settingsSectionPrefetchers = Object.fromEntries(
  SETTINGS_SECTION_SLUGS.map((slug) => [
    slug,
    createRetryablePrefetcher(rawSettingsSectionLoaders[slug]),
  ]),
) as Record<SettingsSectionSlug, () => Promise<void>>;

export async function prefetchSettingsSection(
  section: SettingsSectionSlug,
): Promise<void> {
  await settingsSectionPrefetchers[section]();
}

export function initSettingsSectionLoaderRegistryChunk(): void {}
