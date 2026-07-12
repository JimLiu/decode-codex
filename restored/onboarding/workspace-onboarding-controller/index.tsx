// Restored from ref/webview/assets/workspace-onboarding-controller-FdX3OkH-.js
// Also restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
// Workspace onboarding controller public API.

export function initWorkspaceOnboardingControllerChunk(): void {}

export {
  getWorkspaceOnboardingPlaygroundName,
  shouldShowDirectWorkspacePicker,
  useShouldShowDirectWorkspacePicker,
  useWorkspaceOnboardingExperiment,
  useWorkspaceOnboardingExperimentValue,
} from "./experiment-assignment";
export { useTeenOnboardingEligibility } from "./teen-onboarding";
export { useWorkspaceOnboardingAutoLaunch } from "./auto-launch";
export type {
  WorkspaceAutoLaunchAction,
  WorkspaceOnboardingExperimentArm,
  WorkspaceOnboardingExperimentAssignment,
  WorkspaceOnboardingTarget,
} from "./types";
