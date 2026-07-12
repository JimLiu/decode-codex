// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { defineMessage } from "react-intl";
import type { OnboardingSuggestionPrompt } from "../types";

export const ENGINEERING_ONBOARDING_SUGGESTION_PROMPTS = [
  {
    appIds: [`github`, `linear`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.engineering.debugIssue.title`,
      defaultMessage: `Debug an issue`,
      description: `Short home prompt title for engineering role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.engineering.debugIssue.prompt`,
      defaultMessage: `Use GitHub, Linear, or my uploaded logs/code to investigate a bug, PR, build failure, or issue I choose. If missing, ask what to inspect. Identify likely root cause, fix path, and tests.`,
      description: `Long home prompt for engineering issue debugging`,
    }),
  },
  {
    appIds: [`github`, `linear`, `file-word-document`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.engineering.planImplementation.title`,
      defaultMessage: `Plan implementation`,
      description: `Short home prompt title for engineering role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.engineering.planImplementation.prompt`,
      defaultMessage: `Use GitHub, Linear, or my uploaded spec to plan implementation for a feature or bug. If I have not named one, ask me which issue. Include likely files, edge cases, and test plan.`,
      description: `Long home prompt for engineering implementation planning`,
    }),
  },
  {
    appIds: [`github`, `file-word-document`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.engineering.reviewPr.title`,
      defaultMessage: `Review a PR`,
      description: `Short home prompt title for engineering role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.engineering.reviewPr.prompt`,
      defaultMessage: `Use GitHub or an uploaded diff to review a specific PR. If no PR is provided, ask which PR to review. Check correctness, risk, edge cases, missing tests, and alignment with the issue or spec.`,
      description: `Long home prompt for engineering PR review`,
    }),
  },
] satisfies readonly OnboardingSuggestionPrompt[];
