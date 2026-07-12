// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useEffect, useMemo, type ReactNode } from "react";
import {
  ConversationManagerContext,
  createConversationManager,
} from "../runtime/current-app-initial/remote-projects-app-shared-runtime";

export interface ConversationManagerProviderProps {
  children: ReactNode;
}

interface ConversationManager {
  disconnect(): void;
}

/** DZe: owns the process-wide conversation manager and disconnects it on unmount. */
export function ConversationManagerProvider({
  children,
}: ConversationManagerProviderProps): React.ReactElement {
  const manager = useMemo(
    () => createConversationManager() as ConversationManager | null,
    [],
  );
  useEffect(
    () => () => {
      manager?.disconnect();
    },
    [manager],
  );
  return (
    <ConversationManagerContext.Provider value={manager}>
      {children}
    </ConversationManagerContext.Provider>
  );
}
