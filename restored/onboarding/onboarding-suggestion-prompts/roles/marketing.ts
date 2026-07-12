// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { defineMessage } from "react-intl";
import type { OnboardingSuggestionPrompt } from "../types";

export const MARKETING_ONBOARDING_SUGGESTION_PROMPTS = [
  {
    appIds: [`file-word-document`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.marketing.reviewBrief.title`,
      defaultMessage: `Review a campaign brief`,
      description: `Short home prompt title for marketing role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.marketing.reviewBrief.prompt`,
      defaultMessage: `If I uploaded or attached a campaign brief, use that first. Otherwise ask me which campaign, launch, audience, or message to review. Summarize positioning, gaps, risks, open questions, and next assets needed.`,
      description: `Long home prompt for marketing campaign brief review`,
    }),
  },
  {
    appIds: [`slack`, `gmail`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.marketing.feedbackDirection.title`,
      defaultMessage: `Turn feedback into direction`,
      description: `Short home prompt title for marketing role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.marketing.feedbackDirection.prompt`,
      defaultMessage: `Use Slack, Gmail, or my uploaded feedback to analyze campaign feedback for a topic I choose. Separate signal from noise, identify repeated concerns, and recommend messaging changes.`,
      description: `Long home prompt for marketing feedback synthesis`,
    }),
  },
  {
    appIds: [`google-drive`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.marketing.assetConcepts.title`,
      defaultMessage: `Draft asset concepts`,
      description: `Short home prompt title for marketing role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.marketing.assetConcepts.prompt`,
      defaultMessage: `Use Google Drive or my uploaded brief to create 3 asset concepts for a campaign or audience I choose. Include audience, message, visual direction, headline copy, and channel fit.`,
      description: `Long home prompt for marketing asset concepts`,
    }),
  },
] satisfies readonly OnboardingSuggestionPrompt[];
