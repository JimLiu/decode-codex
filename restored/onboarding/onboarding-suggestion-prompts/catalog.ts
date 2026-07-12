// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { ENGINEERING_ONBOARDING_SUGGESTION_PROMPTS } from "./roles/engineering";
import { PRODUCT_MANAGEMENT_ONBOARDING_SUGGESTION_PROMPTS } from "./roles/product-management";
import { FINANCE_ONBOARDING_SUGGESTION_PROMPTS } from "./roles/finance";
import { MARKETING_ONBOARDING_SUGGESTION_PROMPTS } from "./roles/marketing";
import { SALES_ONBOARDING_SUGGESTION_PROMPTS } from "./roles/sales";
import { OPERATIONS_ONBOARDING_SUGGESTION_PROMPTS } from "./roles/operations";
import { PEOPLE_HR_ONBOARDING_SUGGESTION_PROMPTS } from "./roles/people-hr";
import { LEGAL_ONBOARDING_SUGGESTION_PROMPTS } from "./roles/legal";
import { DATA_SCIENCE_ONBOARDING_SUGGESTION_PROMPTS } from "./roles/data-science";
import { DESIGN_ONBOARDING_SUGGESTION_PROMPTS } from "./roles/design";
import { STUDENT_ONBOARDING_SUGGESTION_PROMPTS } from "./roles/student";
import { SOMETHING_ELSE_ONBOARDING_SUGGESTION_PROMPTS } from "./roles/something-else";
import type {
  OnboardingSuggestionPrompt,
  OnboardingSuggestionRole,
} from "./types";

export const MAX_ONBOARDING_SUGGESTION_PROMPTS = 3;
export const onboardingSuggestionPromptsByRole = {
  engineering: ENGINEERING_ONBOARDING_SUGGESTION_PROMPTS,
  product_management: PRODUCT_MANAGEMENT_ONBOARDING_SUGGESTION_PROMPTS,
  finance: FINANCE_ONBOARDING_SUGGESTION_PROMPTS,
  marketing: MARKETING_ONBOARDING_SUGGESTION_PROMPTS,
  sales: SALES_ONBOARDING_SUGGESTION_PROMPTS,
  operations: OPERATIONS_ONBOARDING_SUGGESTION_PROMPTS,
  people_hr: PEOPLE_HR_ONBOARDING_SUGGESTION_PROMPTS,
  legal: LEGAL_ONBOARDING_SUGGESTION_PROMPTS,
  data_science: DATA_SCIENCE_ONBOARDING_SUGGESTION_PROMPTS,
  design: DESIGN_ONBOARDING_SUGGESTION_PROMPTS,
  student: STUDENT_ONBOARDING_SUGGESTION_PROMPTS,
  something_else: SOMETHING_ELSE_ONBOARDING_SUGGESTION_PROMPTS,
} satisfies Record<
  OnboardingSuggestionRole,
  readonly OnboardingSuggestionPrompt[]
>;

export function initOnboardingSuggestionPromptCatalogChunk(): void {}
