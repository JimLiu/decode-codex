// Restored from ref/webview/assets/app-CAW031s_.js
// Also restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
// Query-client scope provider restored from the current Codex webview bundle.
import type { ReactNode } from "react";
import { _appScopeN as AppScopeQueryClientProvider } from "../../boundaries/app-scope";
import { vscodeApiA as useQueryClient } from "../../boundaries/vscode-api";
export type QueryClientScopeProviderProps = {
  children: ReactNode;
};
export function QueryClientScopeProvider({
  children,
}: QueryClientScopeProviderProps) {
  const queryClient = useQueryClient();
  return (
    <AppScopeQueryClientProvider queryClient={queryClient}>
      {children}
    </AppScopeQueryClientProvider>
  );
}

export function initQueryClientScopeProviderChunk(): void {}
