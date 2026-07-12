// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { defineMessage } from "react-intl";
import type { OnboardingSuggestionPrompt } from "../types";

export const DATA_SCIENCE_ONBOARDING_SUGGESTION_PROMPTS = [
  {
    appIds: [`google-drive`, `slack`, `github`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.dataScience.investigateMetric.title`,
      defaultMessage: `Investigate a metric`,
      description: `Short home prompt title for data science role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.dataScience.investigateMetric.prompt`,
      defaultMessage: `Use Google Drive, Slack, GitHub, or my uploaded data/readout to investigate a metric, experiment, or dashboard I choose. If missing, ask which one. Summarize the business question, evidence, caveats, likely drivers, and next analysis.`,
      description: `Long home prompt for data science metric investigation`,
    }),
  },
  {
    appIds: [`github`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.dataScience.reviewNotebook.title`,
      defaultMessage: `Review a notebook`,
      description: `Short home prompt title for data science role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.dataScience.reviewNotebook.prompt`,
      defaultMessage: `Use GitHub or my uploaded notebook/code to review a notebook, model, pipeline, or data issue. Explain what changed, why it matters, what could break, and how to validate it.`,
      description: `Long home prompt for data science notebook review`,
    }),
  },
  {
    appIds: [`gmail`, `slack`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.dataScience.triageRequests.title`,
      defaultMessage: `Triage analysis requests`,
      description: `Short home prompt title for data science role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.dataScience.triageRequests.prompt`,
      defaultMessage: `Use Gmail, Slack, or my uploaded notes to triage data science requests for an area I choose. Rank them by business impact, urgency, data availability, ambiguity, and recommended priority.`,
      description: `Long home prompt for data science analysis request triage`,
    }),
  },
] satisfies readonly OnboardingSuggestionPrompt[];
