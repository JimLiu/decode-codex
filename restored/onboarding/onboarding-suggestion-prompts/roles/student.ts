// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { defineMessage } from "react-intl";
import type { OnboardingSuggestionPrompt } from "../types";

export const STUDENT_ONBOARDING_SUGGESTION_PROMPTS = [
  {
    appIds: [`google-calendar`, `gmail`, `google-drive`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.student.studyPlan.title`,
      defaultMessage: `Build a study plan`,
      description: `Short home prompt title for student role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.student.studyPlan.prompt`,
      defaultMessage: `Use Google Calendar, Gmail, Google Drive, or my uploaded syllabus/notes to build a study plan for a class, exam, assignment, or paper I choose. If missing, ask which one. Include deadlines, priorities, and daily next steps.`,
      description: `Long home prompt for student study planning`,
    }),
  },
  {
    appIds: [`github`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.student.debugAssignment.title`,
      defaultMessage: `Debug my assignment`,
      description: `Short home prompt title for student role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.student.debugAssignment.prompt`,
      defaultMessage: `Use GitHub or my uploaded code/course materials to help debug a coding assignment or project. Explain the issue in plain English, suggest a fix path, and list what to test.`,
      description: `Long home prompt for student assignment debugging`,
    }),
  },
  {
    appIds: [`gmail`, `google-drive`],
    titleMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.student.summarizeMaterials.title`,
      defaultMessage: `Summarize class materials`,
      description: `Short home prompt title for student role onboarding`,
    }),
    promptMessage: defineMessage({
      id: `electron.onboarding.welcomeV2.roleCopy.student.summarizeMaterials.prompt`,
      defaultMessage: `Use Gmail, Google Drive, or my uploaded lecture notes/readings to summarize a class topic I choose. Pull out key concepts, deadlines, assignments, and what I should study next.`,
      description: `Long home prompt for student material summary`,
    }),
  },
] satisfies readonly OnboardingSuggestionPrompt[];
