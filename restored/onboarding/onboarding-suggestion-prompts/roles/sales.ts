// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { defineMessage } from "react-intl";
import type { OnboardingSuggestionPrompt } from "../types";

export const SALES_ONBOARDING_SUGGESTION_PROMPTS = [
  {
    appIds: [`google-calendar`, `gmail`, `google-drive`, `slack`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.sales.prepCustomerMeeting.title`,
      defaultMessage: `Prep a customer meeting`,
      description: `Short home prompt title for sales role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.sales.prepCustomerMeeting.prompt`,
      defaultMessage: `Use Google Calendar, Gmail, Google Drive, Slack, or my uploaded account notes to prep for a customer meeting I choose. If missing, ask which account. Give me context, buyer priorities, talk track, objections, risks, and next steps.`,
      description: `Long home prompt for sales meeting prep`,
    }),
  },
  {
    appIds: [`gmail`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.sales.draftFollowUp.title`,
      defaultMessage: `Draft a follow-up`,
      description: `Short home prompt title for sales role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.sales.draftFollowUp.prompt`,
      defaultMessage: `Use Gmail or my uploaded meeting notes to draft a follow-up for an account or prospect I choose. Summarize context, infer buyer priorities, identify missing info, and write the follow-up.`,
      description: `Long home prompt for sales follow-up drafting`,
    }),
  },
  {
    appIds: [`slack`, `gmail`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.sales.inspectDealRisk.title`,
      defaultMessage: `Inspect deal risk`,
      description: `Short home prompt title for sales role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.sales.inspectDealRisk.prompt`,
      defaultMessage: `Use Slack, Gmail, or my uploaded notes to inspect a deal, account, or territory I choose. Create a risk table with latest signal, risk, owner, next action, and suggested message.`,
      description: `Long home prompt for sales deal risk inspection`,
    }),
  },
] satisfies readonly OnboardingSuggestionPrompt[];
