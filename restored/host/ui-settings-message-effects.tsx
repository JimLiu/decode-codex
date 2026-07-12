// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { appScopeO as useAppScopeStore } from "../boundaries/app-scope";
import { useHostMessageSubscription } from "../runtime/app-main-host-runtime";
import { applyRequestUserInputAutoResolutionChange } from "../runtime/request-user-input-auto-resolution";

type AutoResolutionSnapshotMessage = {
  hostId: string;
  pendingRequests: Array<{
    conversationId: string;
    requestId: string;
    resolutionState: unknown;
  }>;
};

function setOptionalCssPixelValue(
  style: CSSStyleDeclaration,
  property: string,
  value: unknown,
): void {
  if (typeof value === "number") style.setProperty(property, `${value}px`);
  else style.removeProperty(property);
}

/** SYe chat-font-settings and request-user-input auto-resolution branches. */
export function UiSettingsMessageEffects(): null {
  const store = useAppScopeStore();

  useHostMessageSubscription("chat-font-settings", (message) => {
    const style = document.documentElement.style;
    setOptionalCssPixelValue(
      style,
      "--vscode-chat-font-size",
      message.chatFontSize,
    );
    setOptionalCssPixelValue(
      style,
      "--vscode-chat-editor-font-size",
      message.chatCodeFontSize,
    );
  });
  useHostMessageSubscription(
    "request-user-input-auto-resolution-changed",
    (message) => {
      applyRequestUserInputAutoResolutionChange(
        store,
        message.hostId as string,
        message.change as never,
      );
    },
    [store],
  );
  useHostMessageSubscription(
    "request-user-input-auto-resolution-snapshot",
    (rawMessage) => {
      const message = rawMessage as unknown as AutoResolutionSnapshotMessage;
      for (const pendingRequest of message.pendingRequests) {
        applyRequestUserInputAutoResolutionChange(store, message.hostId, {
          kind: "updated",
          conversationId: pendingRequest.conversationId,
          requestId: pendingRequest.requestId,
          resolutionState: pendingRequest.resolutionState,
        });
      }
    },
    [store],
  );
  return null;
}
