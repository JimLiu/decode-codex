// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { defineMessage } from "react-intl";
import type { OnboardingSuggestionPrompt } from "../types";

export const PEOPLE_HR_ONBOARDING_SUGGESTION_PROMPTS = [
  {
    appIds: [`google-calendar`, `google-drive`, `slack`, `gmail`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.peopleHr.prepOperatingReview.title`,
      defaultMessage: `Prep an operating review`,
      description: `Short home prompt title for people and HR role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.peopleHr.prepOperatingReview.prompt`,
      defaultMessage: `Use Google Calendar, Google Drive, Slack, Gmail, and my uploaded docs where available to prep an operating review for an initiative I choose. If missing, ask which initiative. Summarize goals, blockers, owners, decisions needed, escalation points, and next steps.`,
      description: `Long home prompt for people and HR operating review prep`,
    }),
  },
  {
    appIds: [`gmail`, `slack`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.peopleHr.triagePartnerAsks.title`,
      defaultMessage: `Triage cross-functional partner asks`,
      description: `Short home prompt title for people and HR role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.peopleHr.triagePartnerAsks.prompt`,
      defaultMessage: `Use Gmail, Slack, or Teams, or my uploaded notes to find cross-functional team or partner asks for a topic I choose. Create a tracker with requester, ask, amount if mentioned, deadline, status, missing info, and next step.`,
      description: `Long home prompt for people and HR partner ask triage`,
    }),
  },
  {
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.peopleHr.structureProblem.title`,
      defaultMessage: `Structure a messy business problem`,
      description: `Short home prompt title for people and HR role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.peopleHr.structureProblem.prompt`,
      defaultMessage: `Use problem structuring to turn an ambiguous business question I choose into a clear decision frame. Identify the core question, sub-questions, assumptions, evidence needed, stakeholders, and recommended workplan.`,
      description: `Long home prompt for people and HR problem structuring`,
    }),
  },
] satisfies readonly OnboardingSuggestionPrompt[];
