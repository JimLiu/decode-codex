// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { appScopeO as useAppScopeStore } from "../boundaries/app-scope";
import { setThreadDescription } from "../conversations/thread-descriptions";
import { useHostMessageSubscription } from "../runtime/app-main-host-runtime";
import { invokeAppServerRequest } from "../runtime/onboarding-common-runtime";

type ThreadTitleUpdatedMessage = {
  conversationId: string;
  description?: string | null;
  hostId: string;
  title: string;
};

/** SYe thread-title-updated branch. */
export function ThreadTitleMessageEffect(): null {
  const store = useAppScopeStore();
  useHostMessageSubscription(
    "thread-title-updated",
    (rawMessage) => {
      const message = rawMessage as unknown as ThreadTitleUpdatedMessage;
      if (message.description != null) {
        setThreadDescription(
          store,
          message.conversationId,
          message.description,
        );
      }
      void invokeAppServerRequest("apply-thread-title-update-for-host", {
        hostId: message.hostId,
        conversationId: message.conversationId,
        title: message.title,
      });
    },
    [store],
  );
  return null;
}
