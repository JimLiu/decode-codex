// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { defineMessage } from "react-intl";
import type { OnboardingSuggestionPrompt } from "../types";

export const SOMETHING_ELSE_ONBOARDING_SUGGESTION_PROMPTS = [
  {
    appIds: [`slack`, `gmail`, `google-drive`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.other.summarizeUpdates.title`,
      defaultMessage: `Summarize updates`,
      description: `Short home prompt title for other role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.other.summarizeUpdates.prompt`,
      defaultMessage: `Summarize updates across Slack, Gmail, and docs, then draft a to-do list for me`,
      description: `Long home prompt for summarizing updates`,
    }),
  },
  {
    appIds: [`gmail`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.other.draftFollowUps.title`,
      defaultMessage: `Draft follow-ups`,
      description: `Short home prompt title for other role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.other.draftFollowUps.prompt`,
      defaultMessage: `Review recent unread Gmail messages and draft personalized follow-ups`,
      description: `Long home prompt for drafting follow-ups`,
    }),
  },
  {
    appIds: [`google-calendar`, `gmail`, `google-drive`, `slack`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.other.prepMeetings.title`,
      defaultMessage: `Prep for meetings`,
      description: `Short home prompt title for other role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.other.prepMeetings.prompt`,
      defaultMessage: `Prep me for today's meetings using Google Calendar, Gmail, Google Drive, and Slack: context, agenda items, and key decisions`,
      description: `Long home prompt for meeting prep`,
    }),
  },
] satisfies readonly OnboardingSuggestionPrompt[];
