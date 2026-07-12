// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { vscodeApiR as createVscodeQueryKey } from "../boundaries/vscode-api";
import { useHostMessageSubscription } from "../runtime/app-main-host-runtime";
import { useQueryClient } from "../runtime/query-client/react-query-context";

interface QueryClient {
  invalidateQueries(options: { queryKey: readonly unknown[] }): void;
}

function invalidateCommands(
  queryClient: QueryClient,
  commands: readonly string[],
): void {
  for (const command of commands) {
    queryClient.invalidateQueries({ queryKey: createVscodeQueryKey(command) });
  }
}

/** SYe query-cache branches for workspace, global state, task and automation host events. */
export function HostQueryInvalidationEffects(): null {
  const queryClient = useQueryClient() as QueryClient;

  useHostMessageSubscription(
    "active-workspace-roots-updated",
    () => {
      invalidateCommands(queryClient, [
        "active-workspace-roots",
        "workspace-root-options",
        "git-origins",
      ]);
    },
    [queryClient],
  );
  useHostMessageSubscription(
    "workspace-root-options-updated",
    () => {
      invalidateCommands(queryClient, [
        "workspace-root-options",
        "git-origins",
      ]);
    },
    [queryClient],
  );
  useHostMessageSubscription(
    "global-state-updated",
    (message) => {
      for (const key of (message.keys as unknown[]) ?? []) {
        queryClient.invalidateQueries({
          queryKey: createVscodeQueryKey("get-global-state", { key }),
        });
      }
    },
    [queryClient],
  );
  useHostMessageSubscription(
    "tasks-reload-requested",
    () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
    [queryClient],
  );
  useHostMessageSubscription(
    "worktrees-reload-requested",
    (message) => {
      queryClient.invalidateQueries({
        queryKey: createVscodeQueryKey("worktrees", { hostId: message.hostId }),
      });
      queryClient.invalidateQueries({
        queryKey: createVscodeQueryKey("worktree-metadata", {
          hostId: message.hostId,
        }),
      });
    },
    [queryClient],
  );
  useHostMessageSubscription(
    "invalidate-thread-search",
    () => invalidateCommands(queryClient, ["thread-search"]),
    [queryClient],
  );
  useHostMessageSubscription(
    "automation-runs-updated",
    () => {
      queryClient.invalidateQueries({ queryKey: ["recent-conversations"] });
      invalidateCommands(queryClient, [
        "get-global-state",
        "inbox-items",
        "list-automations",
      ]);
    },
    [queryClient],
  );
  useHostMessageSubscription(
    "add-context-file",
    () => invalidateCommands(queryClient, ["inbox-items"]),
    [queryClient],
  );
  useHostMessageSubscription(
    "new-chat",
    () => invalidateCommands(queryClient, ["inbox-items"]),
    [queryClient],
  );
  useHostMessageSubscription(
    "new-projectless-task",
    () => invalidateCommands(queryClient, ["inbox-items"]),
    [queryClient],
  );
  return null;
}
