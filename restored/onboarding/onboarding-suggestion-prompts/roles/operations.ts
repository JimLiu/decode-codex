// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { defineMessage } from "react-intl";
import type { OnboardingSuggestionPrompt } from "../types";

export const OPERATIONS_ONBOARDING_SUGGESTION_PROMPTS = [
  {
    appIds: [`google-calendar`, `google-drive`, `slack`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.strategy.prepOperatingReview.title`,
      defaultMessage: `Prep an operating review`,
      description: `Short home prompt title for strategy and operations role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.strategy.prepOperatingReview.prompt`,
      defaultMessage: `Use Google Calendar, Google Drive, Slack, or my uploaded docs to prep an operating review for an initiative I choose. If missing, ask which initiative. Summarize goals, blockers, owners, decisions needed, escalation points, and next steps.`,
      description: `Long home prompt for strategy and operations review prep`,
    }),
  },
  {
    appIds: [`google-drive`, `slack`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.strategy.mapDependencies.title`,
      defaultMessage: `Map dependencies`,
      description: `Short home prompt title for strategy and operations role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.strategy.mapDependencies.prompt`,
      defaultMessage: `Use Google Drive, Slack, or my uploaded project plan to map dependencies for a workstream I choose. Include owner, status, risk, dependency, decision needed, and recommended next action.`,
      description: `Long home prompt for strategy dependency mapping`,
    }),
  },
  {
    appIds: [`gmail`, `slack`, `google-calendar`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.strategy.prioritizeStakeholderAsks.title`,
      defaultMessage: `Prioritize stakeholder asks`,
      description: `Short home prompt title for strategy and operations role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.strategy.prioritizeStakeholderAsks.prompt`,
      defaultMessage: `Use Gmail, Slack, Google Calendar, or my uploaded notes to summarize stakeholder asks for an initiative I choose. Prioritize them by urgency, impact, and deadline, then suggest responses.`,
      description: `Long home prompt for strategy stakeholder ask prioritization`,
    }),
  },
] satisfies readonly OnboardingSuggestionPrompt[];
