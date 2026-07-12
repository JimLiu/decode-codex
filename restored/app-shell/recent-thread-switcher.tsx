// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js (JWe..eGe/tGe).
import { useEffect, useRef, useState } from "react";
import { FormattedMessage, useIntl } from "../vendor/react-intl";
import {
  appScopeRoot,
  createAppScopeSignal,
  useAppScopeValue,
} from "../boundaries/app-scope";
import {
  CommandMenuGroup,
  CommandMenuItem,
  formatRemoteTaskTitle,
  getLocalConversationTitle,
  getLocalConversationWorkspaceLabel,
  threadByKeyAtomFamily,
  useCommandMenuRegistration,
  useStore,
} from "../boundaries/onboarding-commons-externals.facade";
import { useNavigate } from "../conversations/local-conversation-route-runtime";
import { currentRouteSignal, type RouteScope } from "../conversations/current-route-signal";
import { currentHostIdSignal } from "../remote-connections/remote-connection-manager-runtime";
import { useScopedFamilyValue } from "../runtime/scope-signal-runtime";
import {
  commandAcceleratorsSignal,
} from "../utils/command-keybindings";
import { commandMenuOpenSignal } from "../utils/command-menu-state";
import { useCommandHandler } from "../utils/keyboard-shortcuts-runtime";
import { keyboardEventMatchesAccelerator } from "../utils/use-hotkey";
import {
  bottomAppShellTabController,
  rightAppShellTabController,
} from "./app-shell-tab-controller";
import {
  activeAppShellFocusAreaSignal,
  bottomPanelOpenSignal,
  rightPanelOpenSignal,
} from "./app-shell-state";

const RECENT_THREAD_LIMIT = 20;

export type RecentThreadDirection = "next" | "previous";
export type RecentThreadSession = {
  selectedIndex: number;
  threadKeys: string[];
};

export const recentThreadKeysSignal = createAppScopeSignal<string[]>(
  appScopeRoot,
  [],
);
export const recentThreadSessionSignal =
  createAppScopeSignal<RecentThreadSession | null>(appScopeRoot, null);

export function putRecentThreadFirst(keys: string[], threadKey: string) {
  return [threadKey, ...keys.filter((key) => key !== threadKey)].slice(
    0,
    RECENT_THREAD_LIMIT,
  );
}

export function advanceRecentThreadSession({
  currentThreadKey,
  direction,
  isThreadAvailable = () => true,
  recentThreadKeys,
  session,
}: {
  currentThreadKey: string | null;
  direction: RecentThreadDirection;
  isThreadAvailable?: (threadKey: string) => boolean;
  recentThreadKeys: string[];
  session: RecentThreadSession | null;
}): RecentThreadSession {
  const availableKeys = recentThreadKeys.filter(isThreadAvailable);
  const threadKeys =
    session?.threadKeys ??
    (currentThreadKey == null
      ? availableKeys
      : putRecentThreadFirst(availableKeys, currentThreadKey));
  if (session == null && currentThreadKey == null) {
    return {
      threadKeys,
      selectedIndex:
        threadKeys.length === 0 || direction === "next"
          ? 0
          : threadKeys.length - 1,
    };
  }
  const currentIndex = session?.selectedIndex ?? 0;
  const delta = direction === "next" ? 1 : -1;
  return {
    threadKeys,
    selectedIndex:
      threadKeys.length === 0
        ? 0
        : (currentIndex + delta + threadKeys.length) % threadKeys.length,
  };
}

export function encodeLocalRecentThreadKey(hostId: string, conversationId: string) {
  return `local@${encodeURIComponent(hostId)}:${conversationId}`;
}

function navigateToRecentThread(
  threadKey: string,
  navigate: (to: string, options?: unknown) => void,
) {
  if (threadKey.startsWith("local@")) {
    const separator = threadKey.indexOf(":", 6);
    if (separator !== -1) {
      navigate(`/local/${encodeURIComponent(threadKey.slice(separator + 1))}`);
    }
    return;
  }
  if (threadKey.startsWith("remote:")) {
    navigate(`/remote/${encodeURIComponent(threadKey.slice(7))}`);
  }
}

function currentRouteThreadKey(routeScope: RouteScope, hostId: string) {
  const route = routeScope.value as RouteScope["value"] & { taskId?: string };
  if (route.routeKind === "local-thread" && route.conversationId != null) {
    return encodeLocalRecentThreadKey(hostId, route.conversationId);
  }
  if (route.routeKind === "remote-thread" && route.taskId != null) {
    return `remote:${route.taskId}`;
  }
  return null;
}

function cycleVisiblePanelTab(
  routeScope: RouteScope,
  direction: RecentThreadDirection,
  originPanel?: "bottom" | "right",
) {
  if (originPanel === "bottom" && routeScope.get(bottomPanelOpenSignal)) {
    bottomAppShellTabController.activateAdjacentTab(routeScope, direction);
    return true;
  }
  if (originPanel === "right" && routeScope.get(rightPanelOpenSignal)) {
    rightAppShellTabController.activateAdjacentTab(routeScope, direction);
    return true;
  }
  const focusArea = routeScope.get(activeAppShellFocusAreaSignal);
  if (focusArea === "bottom-panel" && routeScope.get(bottomPanelOpenSignal)) {
    const tabs = routeScope.get<unknown[]>(bottomAppShellTabController.tabs$);
    if (tabs.length > 0) {
      bottomAppShellTabController.activateAdjacentTab(routeScope, direction);
      return true;
    }
  }
  if (focusArea !== "bottom-panel" && routeScope.get(rightPanelOpenSignal)) {
    const tabs = routeScope.get<unknown[]>(rightAppShellTabController.tabs$);
    if (tabs.length > 0) {
      rightAppShellTabController.activateAdjacentTab(routeScope, direction);
      return true;
    }
  }
  return false;
}

type RecentThreadEntry =
  | { kind: "local"; conversation: { id: string; cwd?: string | null; workspaceKind?: unknown } }
  | { kind: "remote"; task: { id: string; title?: string | null } }
  | { kind: "pending-worktree"; pendingWorktree: { label?: string | null } };

function RecentThreadItem({ close, threadKey }: { close: () => void; threadKey: string }) {
  const intl = useIntl();
  const navigate = useNavigate();
  const thread = useScopedFamilyValue<RecentThreadEntry, string>(
    threadByKeyAtomFamily,
    threadKey,
  );
  if (thread == null) return null;
  const title =
    (thread.kind === "local"
      ? getLocalConversationTitle(thread.conversation)
      : thread.kind === "remote"
        ? formatRemoteTaskTitle(thread.task.title)
        : thread.pendingWorktree.label?.trim()) ||
    intl.formatMessage({
      id: "codex.commandMenu.untitledThread",
      defaultMessage: "Untitled task",
      description: "Fallback title for a task without a title in the command menu",
    });
  const description =
    thread.kind === "local"
      ? getLocalConversationWorkspaceLabel({
          cwd: thread.conversation.cwd ?? "",
          workspaceKind: thread.conversation.workspaceKind,
        })
      : undefined;
  return (
    <CommandMenuItem
      value={threadKey}
      title={title}
      description={description}
      titleTooltipContent={title}
      descriptionTooltipContent={description}
      descriptionClassName="w-24 shrink-0 text-right"
      onSelect={() => {
        navigateToRecentThread(threadKey, navigate);
        close();
      }}
    />
  );
}

function RecentThreadSessionRows({ close, session }: { close: () => void; session: RecentThreadSession }) {
  const empty = session.threadKeys.length === 0;
  return (
    <CommandMenuGroup
      forceMount={empty}
      heading={
        <span className={`block px-2 text-sm text-token-description-foreground ${empty ? "py-2" : "pt-2"}`}>
          {empty ? (
            <FormattedMessage
              id="codex.commandMenu.noRecentlyViewedThreads"
              defaultMessage="No recently viewed tasks"
              description="Empty-state group label for the recent task switcher"
            />
          ) : (
            <FormattedMessage
              id="codex.commandMenu.recentlyViewedThreads"
              defaultMessage="Recently viewed"
              description="Command group label for the recent task switcher"
            />
          )}
        </span>
      }
      className="flex flex-col"
      style={empty ? undefined : { gap: "var(--spacing)" }}
    >
      {session.threadKeys.map((threadKey) => (
        <RecentThreadItem key={threadKey} close={close} threadKey={threadKey} />
      ))}
    </CommandMenuGroup>
  );
}

export function RecentThreadSwitcher() {
  const routeScope = useStore(currentRouteSignal) as RouteScope;
  const navigate = useNavigate();
  const hostId = useAppScopeValue<string>(currentHostIdSignal) ?? "local";
  const [session, setSession] = useState<RecentThreadSession | null>(() =>
    routeScope.get(recentThreadSessionSignal),
  );
  const nextTabAccelerators = useAppScopeValue<string[]>(commandAcceleratorsSignal, "nextTab");
  const previousTabAccelerators = useAppScopeValue<string[]>(commandAcceleratorsSignal, "previousTab");
  const pressedKeysRef = useRef<string[] | null>(null);
  const currentThreadKey = currentRouteThreadKey(routeScope, hostId);

  useEffect(() => {
    if (currentThreadKey != null && routeScope.get(recentThreadSessionSignal) == null) {
      routeScope.set(
        recentThreadKeysSignal,
        putRecentThreadFirst(routeScope.get(recentThreadKeysSignal), currentThreadKey),
      );
    }
  }, [currentThreadKey, routeScope]);

  const cycle = (
    direction: RecentThreadDirection,
    event: KeyboardEvent,
    context?: { allowAppShellTabShortcut?: boolean; originPanel?: "bottom" | "right" },
  ) => {
    const accelerators = direction === "next" ? nextTabAccelerators : previousTabAccelerators;
    const allowPanelCycle =
      context?.allowAppShellTabShortcut === true ||
      accelerators.some((accelerator) => keyboardEventMatchesAccelerator(event, accelerator));
    if (
      allowPanelCycle &&
      cycleVisiblePanelTab(routeScope, direction, context?.originPanel)
    ) {
      pressedKeysRef.current = null;
      routeScope.set(recentThreadSessionSignal, null);
      setSession(null);
      routeScope.set(commandMenuOpenSignal, false);
      return;
    }
    pressedKeysRef.current ??= [
      event.ctrlKey ? "Control" : null,
      event.metaKey ? "Meta" : null,
      event.altKey ? "Alt" : null,
    ].filter((key): key is string => key != null);
    if (pressedKeysRef.current.length === 0) pressedKeysRef.current = [event.key];
    const nextSession = advanceRecentThreadSession({
        currentThreadKey,
        direction,
        recentThreadKeys: routeScope.get(recentThreadKeysSignal),
        session,
      });
    routeScope.set(recentThreadSessionSignal, nextSession);
    setSession(nextSession);
    routeScope.set(commandMenuOpenSignal, true);
  };

  useCommandHandler("nextRecentThread", (event, context) => {
    if (event instanceof KeyboardEvent) cycle("next", event, context as never);
  });
  useCommandHandler("previousRecentThread", (event, context) => {
    if (event instanceof KeyboardEvent) cycle("previous", event, context as never);
  });

  useEffect(() => {
    const commit = (event: KeyboardEvent) => {
      if (pressedKeysRef.current?.includes(event.key) !== true) return;
      pressedKeysRef.current = null;
      const activeSession = routeScope.get<RecentThreadSession | null>(recentThreadSessionSignal);
      const selected = activeSession?.threadKeys[activeSession.selectedIndex] ?? null;
      routeScope.set(recentThreadSessionSignal, null);
      setSession(null);
      routeScope.set(commandMenuOpenSignal, false);
      if (selected != null) {
        routeScope.set(recentThreadKeysSignal, putRecentThreadFirst(routeScope.get(recentThreadKeysSignal), selected));
        navigateToRecentThread(selected, navigate);
      }
    };
    const cancel = () => {
      pressedKeysRef.current = null;
      routeScope.set(recentThreadSessionSignal, null);
      setSession(null);
      routeScope.set(commandMenuOpenSignal, false);
    };
    window.addEventListener("keyup", commit);
    window.addEventListener("blur", cancel);
    return () => {
      window.removeEventListener("keyup", commit);
      window.removeEventListener("blur", cancel);
    };
  }, [navigate, routeScope]);

  useCommandMenuRegistration({
    id: "recent-thread-switcher",
    enabled: session != null,
    exclusive: session != null,
    order: -3000,
    dependencies: [session?.selectedIndex, session?.threadKeys.join("|")],
    render: (close) =>
      session == null ? null : (
        <RecentThreadSessionRows close={close} session={session} />
      ),
  });
  return null;
}
