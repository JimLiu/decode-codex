// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { defineMessage } from "react-intl";
import type { OnboardingSuggestionPrompt } from "../types";

export const LEGAL_ONBOARDING_SUGGESTION_PROMPTS = [
  {
    appIds: [`google-calendar`, `google-drive`, `slack`, `gmail`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.legal.prepOperatingReview.title`,
      defaultMessage: `Prep an operating review`,
      description: `Short home prompt title for legal role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.legal.prepOperatingReview.prompt`,
      defaultMessage: `Use Google Calendar, Google Drive, Slack, Gmail, and my uploaded docs where available to prep an operating review for an initiative I choose. If missing, ask which initiative. Summarize goals, blockers, owners, decisions needed, escalation points, and next steps.`,
      description: `Long home prompt for legal operating review prep`,
    }),
  },
  {
    appIds: [`google-drive`, `slack`, `gmail`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.legal.draftLeadershipMemo.title`,
      defaultMessage: `Draft a leadership memo`,
      description: `Short home prompt title for legal role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.legal.draftLeadershipMemo.prompt`,
      defaultMessage: `Use available docs, Slack context, Gmail, and uploaded notes to draft a crisp leadership memo on a topic I choose. Include the situation, decision needed, evidence, options, risks, and recommended next step.`,
      description: `Long home prompt for legal leadership memo drafting`,
    }),
  },
  {
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.legal.structureProblem.title`,
      defaultMessage: `Structure a messy business problem`,
      description: `Short home prompt title for legal role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.legal.structureProblem.prompt`,
      defaultMessage: `Use problem structuring to turn an ambiguous business question I choose into a clear decision frame. Identify the core question, sub-questions, assumptions, evidence needed, stakeholders, and recommended workplan.`,
      description: `Long home prompt for legal problem structuring`,
    }),
  },
] satisfies readonly OnboardingSuggestionPrompt[];
