// Restored from ref/webview/assets/app-initial~app-main~hotkey-window-thread-page~keyboard-shortcuts-settings~thread-app-shell~cf704xib-Do6EGhkP.js
// Current referral-invite visibility model, modal alias, and compact check icon.

export {
  ReferralInviteCheckIcon,
  initReferralInviteCheckIconChunk,
} from "./current-app-main";
export { ReferralInviteModalIcon as ReferralInviteModal } from "./index";

export type ReferralInviteVisibilityState = {
  hasReachedReferralLimit: boolean;
  hasReachedWorkspaceReferralLimit: boolean;
  shouldShow: boolean;
};

export function getReferralInviteVisibilityState(
  hasRewards: boolean | null | undefined,
  shouldShowOffer: boolean,
  remainingReferrals: number | null | undefined,
  ineligibleReasonCode: string | null | undefined,
): ReferralInviteVisibilityState {
  const hasReachedReferralLimit =
    hasRewards !== true &&
    remainingReferrals === 0 &&
    (ineligibleReasonCode === "user_limit_reached" ||
      ineligibleReasonCode === "workspace_limit_reached");

  return {
    hasReachedReferralLimit,
    hasReachedWorkspaceReferralLimit:
      hasReachedReferralLimit &&
      ineligibleReasonCode === "workspace_limit_reached",
    shouldShow: shouldShowOffer || hasReachedReferralLimit,
  };
}

export function initReferralInviteVisibilityChunk(): void {}

export function initReferralInviteModalChunk(): void {}
