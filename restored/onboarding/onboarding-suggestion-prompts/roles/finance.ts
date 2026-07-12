// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { defineMessage } from "react-intl";
import type { OnboardingSuggestionPrompt } from "../types";

export const FINANCE_ONBOARDING_SUGGESTION_PROMPTS = [
  {
    appIds: [`google-calendar`, `google-drive`, `gmail`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.finance.prepReview.title`,
      defaultMessage: `Prep a finance review`,
      description: `Short home prompt title for finance role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.finance.prepReview.prompt`,
      defaultMessage: `Use Google Calendar, Google Drive, Gmail, or my uploaded docs to prep for a finance review, budget, forecast, close item, or model I choose. If missing, ask which topic. Summarize key numbers, risks, decisions, and likely questions.`,
      description: `Long home prompt for finance review prep`,
    }),
  },
  {
    appIds: [`gmail`, `slack`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.finance.triageAsks.title`,
      defaultMessage: `Triage finance asks`,
      description: `Short home prompt title for finance role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.finance.triageAsks.prompt`,
      defaultMessage: `Use Gmail, Slack, or my uploaded notes to find finance asks for a topic I choose. Create a tracker with requester, ask, amount if mentioned, deadline, status, missing info, and next step.`,
      description: `Long home prompt for finance ask triage`,
    }),
  },
  {
    appIds: [`google-drive`, `file-spreadsheet`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.finance.reviewModel.title`,
      defaultMessage: `Review a model`,
      description: `Short home prompt title for finance role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.finance.reviewModel.prompt`,
      defaultMessage: `Use Google Drive or my uploaded spreadsheet/model to review a forecast, budget, close package, or results file. Summarize what changed, what looks off, follow-ups, and a leadership-ready narrative.`,
      description: `Long home prompt for finance model review`,
    }),
  },
] satisfies readonly OnboardingSuggestionPrompt[];
