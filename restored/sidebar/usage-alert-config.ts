// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
export type UsageAlertAudience =
  | "personal"
  | "workspace_owner"
  | "workspace_member";

export type UsageAlertConfig = {
  enabled: boolean;
  remainingThresholdPercent: number;
  ctaVariant: string;
};

export const DEFAULT_USAGE_ALERT_CONFIG: UsageAlertConfig = {
  enabled: false,
  remainingThresholdPercent: 20,
  ctaVariant: "default",
};

const CONFIG_ID_BY_AUDIENCE: Record<UsageAlertAudience, string> = {
  personal: "3605558075",
  workspace_owner: "1385051397",
  workspace_member: "2673725514",
};

type Account = {
  structure?: string | null;
  plan_type?: string | null;
  account_user_role?: string | null;
};

type DynamicConfig = { get<T>(key: string, fallback: T): T };
type DynamicConfigReader = {
  getDynamicConfig?(
    id: string,
    options: { disableExposureLog: boolean },
  ): DynamicConfig;
};

export function getUsageAlertAudience(
  account: Account | null | undefined,
): UsageAlertAudience | null {
  const plan = account?.plan_type;
  if (
    account?.structure === "personal" &&
    ["free", "go", "plus", "prolite", "pro"].includes(plan ?? "")
  ) return "personal";
  if (account?.structure === "workspace" && plan === "business") {
    return account.account_user_role === "account-owner"
      ? "workspace_owner"
      : "workspace_member";
  }
  return null;
}

export function getUsageAlertConfig(
  configReader: DynamicConfigReader,
  {
    currentAccount,
    disableExposureLog,
  }: { currentAccount: Account | null | undefined; disableExposureLog: boolean },
): { audience: UsageAlertAudience | null; config: UsageAlertConfig } {
  const audience = getUsageAlertAudience(currentAccount);
  if (audience == null) return { audience, config: DEFAULT_USAGE_ALERT_CONFIG };
  const dynamicConfig = configReader.getDynamicConfig?.(
    CONFIG_ID_BY_AUDIENCE[audience],
    { disableExposureLog },
  );
  if (dynamicConfig == null) return { audience, config: DEFAULT_USAGE_ALERT_CONFIG };
  return {
    audience,
    config: {
      enabled: dynamicConfig.get("enabled", DEFAULT_USAGE_ALERT_CONFIG.enabled),
      remainingThresholdPercent: dynamicConfig.get(
        "remaining_threshold_percent",
        DEFAULT_USAGE_ALERT_CONFIG.remainingThresholdPercent,
      ),
      ctaVariant: dynamicConfig.get(
        "cta_variant",
        DEFAULT_USAGE_ALERT_CONFIG.ctaVariant,
      ),
    },
  };
}

export function initUsageAlertConfigChunk(): void {}
