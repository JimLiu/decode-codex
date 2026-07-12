// Restored from ref/webview/assets/app-initial~app-main~hotkey-window-thread-page~keyboard-shortcuts-settings~thread-app-shell~cf704xib-Do6EGhkP.js
// Current rate-limit reset redemption coordinator and public modal surface.

export { RateLimitResetModal } from "./rate-limit-reset-modal";

export type RateLimitResetRejectionCode =
  | "already_redeemed"
  | "no_credit"
  | "nothing_to_reset";

export type RateLimitResetConsumeResult = {
  code: "reset" | RateLimitResetRejectionCode;
};

export type RateLimitResetRedemptionResult =
  | { status: "in_flight" }
  | {
      availableCountBefore: number;
      creditId?: string;
      status: "reset";
    }
  | { code: RateLimitResetRejectionCode; status: "rejected" }
  | { creditId?: string; status: "transport_error" };

export type RateLimitResetRedemptionInput = {
  availableCount: number;
  consume: (input: {
    creditId?: string;
    redeemRequestId: string;
  }) => Promise<RateLimitResetConsumeResult>;
  creditId?: string;
};

export type RateLimitResetRedemptionCoordinator = {
  redeem: (
    input: RateLimitResetRedemptionInput,
  ) => Promise<RateLimitResetRedemptionResult>;
};

export function createRateLimitResetRedemptionCoordinator(): RateLimitResetRedemptionCoordinator {
  let inFlight = false;
  let retryState:
    | {
        availableCount: number;
        creditId?: string;
        hasTransportFailure: boolean;
        redeemRequestId: string;
      }
    | undefined;

  return {
    async redeem({ availableCount, consume, creditId }) {
      if (inFlight) return { status: "in_flight" };
      retryState ??= {
        availableCount,
        creditId,
        hasTransportFailure: false,
        redeemRequestId: crypto.randomUUID(),
      };
      const request = retryState;
      inFlight = true;
      try {
        const result = await consume({
          creditId: request.creditId,
          redeemRequestId: request.redeemRequestId,
        });
        retryState = undefined;
        if (
          result.code === "reset" ||
          (request.hasTransportFailure && result.code === "already_redeemed")
        ) {
          return {
            availableCountBefore: request.availableCount,
            creditId: request.creditId,
            status: "reset",
          };
        }
        return { code: result.code, status: "rejected" };
      } catch {
        request.hasTransportFailure = true;
        return { creditId: request.creditId, status: "transport_error" };
      } finally {
        inFlight = false;
      }
    },
  };
}

export type RateLimitResetIntl = {
  formatMessage: (descriptor: {
    defaultMessage: string;
    description: string;
    id: string;
  }) => string;
};

export function formatRateLimitResetError(
  code: RateLimitResetRejectionCode,
  intl: RateLimitResetIntl,
): string | undefined {
  switch (code) {
    case "already_redeemed":
      return intl.formatMessage({
        id: "codex.rateLimitResetModal.alreadyRedeemed",
        defaultMessage: "This reset was already used",
        description:
          "Error shown when a Codex rate limit reset request was already redeemed",
      });
    case "no_credit":
      return intl.formatMessage({
        id: "codex.rateLimitResetModal.noCredit",
        defaultMessage: "No resets are available",
        description:
          "Error shown when the user has no Codex rate limit resets available",
      });
    case "nothing_to_reset":
      return intl.formatMessage({
        id: "codex.rateLimitResetModal.nothingToReset",
        defaultMessage: "Your usage does not need a reset right now",
        description:
          "Error shown when the user's Codex usage does not need a rate limit reset",
      });
  }
}

export function initRateLimitResetErrorMessagesChunk(): void {}

export function initRateLimitResetModalRuntime(): void {}
