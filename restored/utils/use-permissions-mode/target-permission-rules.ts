// Restored from ref/webview/assets/app-initial~app-main~onboarding-page-D4eTO0KG.js
import type { AgentMode } from "./types";

export function resolveProjectlessDefaultAgentMode(
  isProjectless: boolean,
  isGranularAllowed: boolean,
): AgentMode {
  return isProjectless && isGranularAllowed ? "granular" : "auto";
}
