// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useCallback, useMemo, type ReactNode } from "react";
import { useAppServerManagerForHost } from "../app-server/app-server-manager-hooks";
import { LOCAL_HOST_ID } from "../boundaries/use-host-config.facade";
import { _vscodeApiO as useVscodeQuery } from "../boundaries/vscode-api";
import { useQueryClient } from "../runtime/query-client/react-query-context";
import {
  AuthContext,
  useAuthForManager,
  type AuthContextValue,
} from "./use-auth";
import type { AuthManager } from "./use-auth-state";
import {
  buildAppAuthContextValue,
  type AppAccountInfo,
} from "./app-auth-provider-model";
import { runAppLogoutCleanup } from "./app-logout-cleanup";

export interface AppAuthProviderProps {
  children: ReactNode;
}

/** qHe: resolves local-host auth and enriches ChatGPT sessions with account-info identity. */
export function AppAuthProvider({
  children,
}: AppAuthProviderProps): React.ReactElement {
  const manager = useAppServerManagerForHost(
    LOCAL_HOST_ID,
  ) as AuthManager | null;
  const queryClient = useQueryClient();
  const handleLogout = useCallback(() => {
    runAppLogoutCleanup({ queryClient });
  }, [queryClient]);
  const auth = useAuthForManager(manager, { onLogout: handleLogout });
  const isChatGptAuth = auth?.authMethod === "chatgpt";
  const accountInfoQuery = useVscodeQuery<AppAccountInfo>("account-info", {
    enabled: isChatGptAuth,
  });
  const contextValue = useMemo<AuthContextValue>(() => {
    if (auth == null) {
      return {
        isLoading: true,
        openAIAuth: null,
        isCopilotApiAvailable: false,
        authMethod: null,
        requiresAuth: true,
        userId: null,
        accountId: null,
        email: null,
        planAtLogin: null,
        computeResidency: null,
        setAuthMethod: () => {},
      };
    }
    return {
      ...auth,
      ...buildAppAuthContextValue(auth, accountInfoQuery.data),
    };
  }, [accountInfoQuery.data, auth]);

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}
