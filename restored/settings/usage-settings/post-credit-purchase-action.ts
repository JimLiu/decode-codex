// Restored from ref/webview/assets/app-initial~app-main~hotkey-window-thread-page~keyboard-shortcuts-settings~thread-app-shell~cf704xib-Do6EGhkP.js
// Validates the optional action carried through the credit-purchase return route.

export const creditPurchaseSources = [
  "auto_top_up_failure_banner",
  "usage_settings_purchase_cta",
  "usage_settings_auto_reload_cta",
  "sidebar_usage_alert",
  "rate_limit_upsell_banner",
  "rate_limit_reset_modal",
] as const;

export type CreditPurchaseSource = (typeof creditPurchaseSources)[number];

export type EnableAutoReloadPayload = {
  recharge_threshold: string;
  recharge_target: string;
  recharge_monthly_limit?: string | null;
  enroll_in_auto_reload_discount?: boolean;
  supress_immediate_topup?: boolean;
};

export type PostCreditPurchaseAction = {
  kind: "enable-auto-reload";
  payload: EnableAutoReloadPayload;
  source: CreditPurchaseSource;
};

type PurchaseReturnState = {
  postCreditPurchaseAction?: unknown;
};

export function parsePostCreditPurchaseAction(
  value: unknown,
): PostCreditPurchaseAction | null {
  if (!isRecord(value)) return null;
  return parseEnableAutoReloadAction(
    (value as PurchaseReturnState).postCreditPurchaseAction,
  );
}

function parseEnableAutoReloadAction(
  value: unknown,
): PostCreditPurchaseAction | null {
  if (!isRecord(value) || value.kind !== "enable-auto-reload") return null;
  if (!isCreditPurchaseSource(value.source) || !isRecord(value.payload)) {
    return null;
  }

  const payload = value.payload;
  if (
    typeof payload.recharge_threshold !== "string" ||
    typeof payload.recharge_target !== "string" ||
    !isOptionalNullableString(payload.recharge_monthly_limit) ||
    !isOptionalBoolean(payload.enroll_in_auto_reload_discount) ||
    !isOptionalBoolean(payload.supress_immediate_topup)
  ) {
    return null;
  }

  return {
    kind: "enable-auto-reload",
    payload: {
      recharge_threshold: payload.recharge_threshold,
      recharge_target: payload.recharge_target,
      recharge_monthly_limit: payload.recharge_monthly_limit,
      enroll_in_auto_reload_discount: payload.enroll_in_auto_reload_discount,
      supress_immediate_topup: payload.supress_immediate_topup,
    },
    source: value.source,
  };
}

function isCreditPurchaseSource(value: unknown): value is CreditPurchaseSource {
  return (
    typeof value === "string" &&
    creditPurchaseSources.includes(value as CreditPurchaseSource)
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOptionalBoolean(value: unknown): value is boolean | undefined {
  return value === undefined || typeof value === "boolean";
}

function isOptionalNullableString(
  value: unknown,
): value is string | null | undefined {
  return value == null || typeof value === "string";
}

export function initPostCreditPurchaseActionRuntime(): void {}
