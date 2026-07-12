// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { defineMessage } from "react-intl";
import type { OnboardingSuggestionPrompt } from "../types";

export const PRODUCT_MANAGEMENT_ONBOARDING_SUGGESTION_PROMPTS = [
  {
    appIds: [`file-word-document`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.product.reviewPrd.title`,
      defaultMessage: `Review a PRD`,
      description: `Short home prompt title for product management role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.product.reviewPrd.prompt`,
      defaultMessage: `If I uploaded or attached a PRD, use that first. Otherwise ask me which PRD, feature, or product area to review. Critique it for unclear requirements, missing metrics, risks, open questions, and next decisions.`,
      description: `Long home prompt for product PRD review`,
    }),
  },
  {
    appIds: [`linear`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.product.prepLaunch.title`,
      defaultMessage: `Prep a launch`,
      description: `Short home prompt title for product management role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.product.prepLaunch.prompt`,
      defaultMessage: `Use Linear or my uploaded context to prep a launch-readiness brief. If I have not named the launch, ask me which one. Summarize blockers, owners, risks, unresolved decisions, and next actions.`,
      description: `Long home prompt for product launch prep`,
    }),
  },
  {
    appIds: [`gmail`, `slack`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.product.summarizeStakeholderAsks.title`,
      defaultMessage: `Summarize stakeholder asks`,
      description: `Short home prompt title for product management role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.product.summarizeStakeholderAsks.prompt`,
      defaultMessage: `Use Gmail, Slack, or my uploaded notes to summarize stakeholder asks on a product topic I choose. If missing, ask for the topic. Group asks by theme and recommend what to do next.`,
      description: `Long home prompt for product stakeholder asks`,
    }),
  },
] satisfies readonly OnboardingSuggestionPrompt[];
