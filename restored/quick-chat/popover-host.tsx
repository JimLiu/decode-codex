// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js (SUe/TUe/R1).
// Quick Chat eligibility gate and floating-popover lifecycle host.
import { useEffect, useLayoutEffect, type ComponentType } from "react";
import { useAuth } from "../auth/use-auth";
import {
  appScopeO as useAppScopeStore,
  useAppScopeValue,
} from "../boundaries/app-scope";
import { hostMessageBridge } from "../runtime/app-main-host-runtime";
import { useGateValue } from "../vendor/statsig-current-runtime";
import { PlatformGate } from "../app-shell/platform-gate";
import { classNames } from "../utils/class-names";
import { useCommandHandler } from "../utils/keyboard-shortcuts-runtime";
import {
  closeQuickChat,
  quickChatDockPositionSignal,
  quickChatOpenSignal,
  quickChatSessionSignal,
  scheduleClosedQuickChatSessionCleanup,
  toggleQuickChat,
  type QuickChatSession,
} from "./state";

const QUICK_CHAT_ROLLOUT_GATE = "824038554";
const QUICK_CHAT_POPOUT_GATE = "459748632";

export type QuickChatCloseSource =
  | "backdrop"
  | "close-button"
  | "escape-key"
  | "popout-button"
  | "unspecified";

export type QuickChatPopoverBounds = {
  height: number;
  width: number;
  x: number;
  y: number;
};

export type QuickChatPanelProps = {
  canPopOut: boolean;
  session: QuickChatSession;
  onAddToComposer(input: {
    conversationId: string;
    title: string;
  }): void | Promise<void>;
  onClose(source: QuickChatCloseSource): void;
  onPopOut?(conversationId: string, bounds: QuickChatPopoverBounds): void;
};

export type QuickChatPopoverHostProps = {
  Panel: ComponentType<QuickChatPanelProps>;
};

export function isQuickChatEligible({
  authMethod,
  planAtLogin,
  rolloutEnabled,
}: {
  authMethod: string | null;
  planAtLogin: string | null;
  rolloutEnabled: boolean;
}) {
  return rolloutEnabled && authMethod === "chatgpt" && planAtLogin != null;
}

export function createQuickChatConversationMention({
  conversationId,
  title,
}: {
  conversationId: string;
  title: string;
}) {
  const safeTitle = title.replaceAll("]", "\\]");
  return `[${safeTitle}](https://chatgpt.com/c/${encodeURIComponent(conversationId)})`;
}

export function addQuickChatConversationToActiveComposer(input: {
  conversationId: string;
  title: string;
}) {
  hostMessageBridge.dispatchHostMessage({
    type: "navigate-to-route",
    path: "/",
    state: {
      focusComposerNonce: Date.now(),
      prefillPrompt: `${createQuickChatConversationMention(input)} `,
    },
  });
}

export function QuickChatEligibilityHost({ Panel }: QuickChatPopoverHostProps) {
  const store = useAppScopeStore();
  const auth = useAuth();
  const rolloutEnabled = useGateValue(QUICK_CHAT_ROLLOUT_GATE);
  const eligible = isQuickChatEligible({
    authMethod: auth.authMethod,
    planAtLogin: auth.planAtLogin,
    rolloutEnabled,
  });

  useLayoutEffect(() => {
    if (!eligible) closeQuickChat(store);
  }, [eligible, store]);

  if (!eligible) return null;
  return (
    <PlatformGate browser electron>
      <QuickChatPopoverHost Panel={Panel} />
    </PlatformGate>
  );
}

export function QuickChatPopoverHost({ Panel }: QuickChatPopoverHostProps) {
  const store = useAppScopeStore();
  const open = useAppScopeValue<boolean>(quickChatOpenSignal);
  const session = useAppScopeValue<QuickChatSession | null>(
    quickChatSessionSignal,
  );
  const dockPosition = useAppScopeValue(quickChatDockPositionSignal);
  const canPopOut = useGateValue(QUICK_CHAT_POPOUT_GATE);

  useCommandHandler("quickChat", () => toggleQuickChat(store));

  useEffect(() => {
    if (open) return;
    return scheduleClosedQuickChatSessionCleanup(store);
  }, [open, store]);

  const close = (_source: QuickChatCloseSource = "unspecified") => {
    closeQuickChat(store);
  };

  if (!open || session == null) return null;
  return (
    <div
      className={classNames(
        "fixed inset-0 z-30",
        dockPosition == null
          ? "pointer-events-auto origin-center"
          : "pointer-events-none [&>*]:pointer-events-auto",
        dockPosition === "bottom-left" && "origin-bottom-left",
        dockPosition === "bottom-right" && "origin-bottom-right",
      )}
      onPointerDown={(event) => {
        if (dockPosition == null && event.currentTarget === event.target) {
          close("backdrop");
        }
      }}
    >
      <Panel
        canPopOut={canPopOut}
        session={session}
        onAddToComposer={addQuickChatConversationToActiveComposer}
        onClose={close}
        onPopOut={(conversationId, bounds) => {
          hostMessageBridge.dispatchHostMessage({
            type: "quick-chat-window-open",
            conversationId,
            popoverBounds: bounds,
          });
          close("popout-button");
        }}
      />
    </div>
  );
}
