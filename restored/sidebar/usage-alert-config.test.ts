import { describe, expect, test } from "bun:test";
import { getUsageAlertConfig } from "./usage-alert-config";

describe("getUsageAlertConfig", () => {
  test("selects workspace owner audience and reads its dynamic config", () => {
    let selectedId = "";
    const result = getUsageAlertConfig(
      { getDynamicConfig(id) { selectedId = id; return { get: (_key, fallback) => fallback }; } },
      { currentAccount: { structure: "workspace", plan_type: "business", account_user_role: "account-owner" }, disableExposureLog: true },
    );
    expect(selectedId).toBe("1385051397");
    expect(result.audience).toBe("workspace_owner");
  });

  test("returns defaults for unsupported accounts", () => {
    expect(getUsageAlertConfig({}, { currentAccount: { structure: "workspace", plan_type: "enterprise" }, disableExposureLog: false })).toEqual({
      audience: null,
      config: { enabled: false, remainingThresholdPercent: 20, ctaVariant: "default" },
    });
  });
});
