// Restored from ref/webview/assets/app-initial~app-main~onboarding-page~projects-index-page~hotkey-window-thread-page~quick-ch~iiv1g666-DJ6LyiO1.js
// Quick-chat eligibility closure consumed by TUe.
import {
  resolveChatGptPlanAccess,
  SUPPORTED_CHATGPT_PLAN_TYPES,
  type ChatGptPlanAccessInput,
  type ChatGptPlanAccessResult,
} from "../auth/chatgpt-plan-access";

export type QuickChatEligibilityInput = ChatGptPlanAccessInput;
export type QuickChatEligibility = ChatGptPlanAccessResult;
export const SUPPORTED_QUICK_CHAT_PLANS = SUPPORTED_CHATGPT_PLAN_TYPES;

export function evaluateQuickChatEligibility({
  ...input
}: QuickChatEligibilityInput): QuickChatEligibility {
  return resolveChatGptPlanAccess(input);
}

export function isQuickChatAllowed(eligibility: QuickChatEligibility) {
  return eligibility.status === "allowed";
}
