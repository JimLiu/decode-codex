// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import type { MessageDescriptor } from "react-intl";

export type OnboardingSuggestionRole =
  | "engineering"
  | "product_management"
  | "finance"
  | "marketing"
  | "sales"
  | "operations"
  | "people_hr"
  | "legal"
  | "data_science"
  | "design"
  | "student"
  | "something_else";

export interface OnboardingSuggestionPrompt {
  readonly appIds?: readonly string[];
  readonly titleMessage: MessageDescriptor;
  readonly promptMessage: MessageDescriptor;
}
