// Restored from ref/webview/assets/quick-chat-window-page-DaQ8lw32.js.
// Standalone Quick Chat window route wrapping the shared Ibe panel.
import { useEffect } from "react";
import { useParams } from "../vendor/react-router";
import { useAppScopeValue } from "../boundaries/app-scope";
import { vscodeApiF as hostBridge } from "../boundaries/vscode-api";
import { quickChatSessionSignal, type QuickChatSession } from "./state";
import { QuickChatPanel } from "./quick-chat-panel-adapter";
import type { QuickChatCloseSource, QuickChatPanelProps } from "./popover-host";

const LOCAL_CHATGPT_CONVERSATION_PREFIX = "local-chatgpt:";

type QuickChatWindowService = {
  addToComposer(input: {
    conversationId: string;
    title: string;
  }): Promise<void>;
  rendererReady(conversationId: string | null): void;
};

function getQuickChatWindowService(): QuickChatWindowService | null {
  const bridge = (
    window as unknown as {
      electronBridge?: { quickChatWindow?: QuickChatWindowService };
    }
  ).electronBridge;
  return bridge?.quickChatWindow ?? null;
}

export function createQuickChatWindowSession(
  routeConversationId: string,
  currentSession: QuickChatSession | null,
): QuickChatSession {
  return (
    currentSession ?? {
      conversationId: routeConversationId,
      hasConversation: !routeConversationId.startsWith(
        LOCAL_CHATGPT_CONVERSATION_PREFIX,
      ),
      initialScrollMode: "follow",
      selectedTextSourceConversationId: null,
      title: null,
    }
  );
}

export function QuickChatWindowPage() {
  const { conversationId } = useParams<{ conversationId: string }>();
  const currentSession = useAppScopeValue<QuickChatSession | null>(
    quickChatSessionSignal,
  );

  useEffect(() => {
    getQuickChatWindowService()?.rendererReady(conversationId ?? null);
  }, [conversationId]);

  if (conversationId == null) return null;
  const session = createQuickChatWindowSession(conversationId, currentSession);
  const close = (source: QuickChatCloseSource) => {
    hostBridge.dispatchMessage("quick-chat-lifecycle", {
      action: "closed",
      hasConversation: session.hasConversation,
      source,
      surface: "window",
    });
    window.close();
  };
  const addToComposer: QuickChatPanelProps["onAddToComposer"] = async (
    input,
  ) => {
    const service = getQuickChatWindowService();
    if (service == null) {
      throw new Error("Quick Chat window service is unavailable");
    }
    await service.addToComposer(input);
  };

  return (
    <QuickChatPanel
      canPopOut={false}
      session={session}
      variant="window"
      onAddToComposer={addToComposer}
      onClose={close}
    />
  );
}
