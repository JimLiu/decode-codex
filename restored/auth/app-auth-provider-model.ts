// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import type { AuthMethod, AuthState } from "./use-auth-state";

export interface AppAccountInfo {
  accountId?: string | null;
  computeResidency?: unknown;
  email?: string | null;
  plan?: string | null;
  userId?: string | null;
}

export interface AppAuthManagerState extends AuthState {
  isCopilotApiAvailable: boolean;
  isLoading: boolean;
}

export interface AppAuthContextValue {
  accountId: string | null;
  authMethod: AuthMethod | null;
  computeResidency: unknown | null;
  email: string | null;
  isCopilotApiAvailable: boolean;
  isLoading: boolean;
  openAIAuth: AuthState["openAIAuth"];
  planAtLogin: string | null;
  requiresAuth: boolean;
  userId: string | null;
}

/** Exact qHe account projection: account-info fields are exposed only for ChatGPT auth. */
export function buildAppAuthContextValue(
  auth: AppAuthManagerState,
  accountInfo: AppAccountInfo | null | undefined,
): AppAuthContextValue {
  const isChatGptAuth = auth.authMethod === "chatgpt";
  return {
    isLoading: auth.isLoading,
    openAIAuth: auth.openAIAuth,
    isCopilotApiAvailable: auth.isCopilotApiAvailable,
    authMethod: auth.authMethod,
    requiresAuth: auth.requiresAuth,
    userId: isChatGptAuth ? (accountInfo?.userId ?? null) : null,
    accountId: isChatGptAuth ? (accountInfo?.accountId ?? null) : null,
    email: isChatGptAuth ? (auth.email ?? accountInfo?.email ?? null) : null,
    planAtLogin: isChatGptAuth
      ? (auth.planAtLogin ?? accountInfo?.plan ?? null)
      : null,
    computeResidency: isChatGptAuth
      ? (accountInfo?.computeResidency ?? null)
      : null,
  };
}
