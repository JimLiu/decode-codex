// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { defineMessage } from "react-intl";
import type { OnboardingSuggestionPrompt } from "../types";

export const DESIGN_ONBOARDING_SUGGESTION_PROMPTS = [
  {
    appIds: [`figma`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.design.critiqueDesign.title`,
      defaultMessage: `Critique a design`,
      description: `Short home prompt title for design role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.design.critiqueDesign.prompt`,
      defaultMessage: `Use Figma or my uploaded screenshot/prototype to critique a design, flow, or screen I choose. Review hierarchy, interaction clarity, accessibility, edge cases, and product goal alignment, then suggest 5 improvements.`,
      description: `Long home prompt for design critique`,
    }),
  },
  {
    appIds: [`slack`, `gmail`, `figma`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.design.synthesizeFeedback.title`,
      defaultMessage: `Synthesize design feedback`,
      description: `Short home prompt title for design role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.design.synthesizeFeedback.prompt`,
      defaultMessage: `Use Slack, Gmail, Figma, or my uploaded feedback to synthesize feedback for a design project I choose. Group themes, identify contradictions, recommend what to accept or push back on, and draft an alignment reply.`,
      description: `Long home prompt for design feedback synthesis`,
    }),
  },
  {
    appIds: [`google-drive`, `figma`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.design.reviewSpec.title`,
      defaultMessage: `Review spec to design`,
      description: `Short home prompt title for design role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.design.reviewSpec.prompt`,
      defaultMessage: `Use Google Drive, Figma, or my uploaded spec/design to compare a product spec with the design. Identify mismatches, missing states, UX risks, and decisions needed before handoff.`,
      description: `Long home prompt for design spec review`,
    }),
  },
] satisfies readonly OnboardingSuggestionPrompt[];
