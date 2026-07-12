// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { vscodeApiF as hostBridge } from "../boundaries/vscode-api";
import { appScopeO as useAppScopeStore } from "../boundaries/app-scope";
import { globalSettingKeys } from "../boundaries/src-l0hb-mz-p";
import { useHostMessageSubscription } from "../runtime/app-main-host-runtime";
import { setGlobalStateValue } from "../runtime/global-state-runtime";
import { invokeAppServerRequest } from "../runtime/onboarding-common-runtime";
import {
  THREAD_FOLLOWER_PROXY_DESCRIPTORS,
  type ThreadFollowerProxyDescriptor,
} from "./thread-follower-message-model";
export { THREAD_FOLLOWER_PROXY_DESCRIPTORS } from "./thread-follower-message-model";

interface ThreadFollowerRequest {
  hostId: string;
  params?: Record<string, unknown>;
  requestId: string;
}

export async function proxyThreadFollowerRequest(
  descriptor: ThreadFollowerProxyDescriptor,
  request: ThreadFollowerRequest,
): Promise<void> {
  try {
    const result = await invokeAppServerRequest(descriptor.hostMethod, {
      hostId: request.hostId,
      ...request.params,
    });
    hostBridge.dispatchMessage(descriptor.responseType, {
      requestId: request.requestId,
      result,
    });
  } catch (error) {
    hostBridge.dispatchMessage(descriptor.responseType, {
      requestId: request.requestId,
      error: String(error),
    });
  }
}

function useThreadFollowerProxy(
  descriptor: ThreadFollowerProxyDescriptor,
): void {
  useHostMessageSubscription(descriptor.requestType, (message) => {
    void proxyThreadFollowerRequest(
      descriptor,
      message as unknown as ThreadFollowerRequest,
    );
  });
}

/** SYe thread-follower request/response proxy branches. */
export function ThreadFollowerMessageEffects(): null {
  const store = useAppScopeStore();
  useThreadFollowerProxy(THREAD_FOLLOWER_PROXY_DESCRIPTORS[0]);
  useThreadFollowerProxy(THREAD_FOLLOWER_PROXY_DESCRIPTORS[1]);
  useThreadFollowerProxy(THREAD_FOLLOWER_PROXY_DESCRIPTORS[2]);
  useThreadFollowerProxy(THREAD_FOLLOWER_PROXY_DESCRIPTORS[3]);
  useThreadFollowerProxy(THREAD_FOLLOWER_PROXY_DESCRIPTORS[4]);
  useThreadFollowerProxy(THREAD_FOLLOWER_PROXY_DESCRIPTORS[5]);
  useThreadFollowerProxy(THREAD_FOLLOWER_PROXY_DESCRIPTORS[6]);
  useThreadFollowerProxy(THREAD_FOLLOWER_PROXY_DESCRIPTORS[7]);
  useThreadFollowerProxy(THREAD_FOLLOWER_PROXY_DESCRIPTORS[8]);
  useThreadFollowerProxy(THREAD_FOLLOWER_PROXY_DESCRIPTORS[9]);
  useThreadFollowerProxy(THREAD_FOLLOWER_PROXY_DESCRIPTORS[10]);
  useThreadFollowerProxy(THREAD_FOLLOWER_PROXY_DESCRIPTORS[11]);

  useHostMessageSubscription("thread-role-request", (message) => {
    const request = message as unknown as ThreadFollowerRequest & {
      conversationId: string;
    };
    void invokeAppServerRequest("thread-role-for-host", {
      hostId: request.hostId,
      conversationId: request.conversationId,
    })
      .then((role) => {
        hostBridge.dispatchMessage("thread-role-response", {
          requestId: request.requestId,
          role,
        });
      })
      .catch((error) => {
        hostBridge.dispatchMessage("thread-role-response", {
          requestId: request.requestId,
          role: "follower",
          error: String(error),
        });
      });
  });
  useHostMessageSubscription(
    "thread-follower-set-queued-follow-ups-state-request",
    (message) => {
      const request = message as unknown as ThreadFollowerRequest & {
        params: {
          conversationId: string;
          state: Record<string, unknown[]>;
        };
      };
      void (async () => {
        try {
          await invokeAppServerRequest(
            "assert-thread-follower-owner-for-host",
            {
              hostId: request.hostId,
              conversationId: request.params.conversationId,
            },
          );
          await setGlobalStateValue(
            store,
            globalSettingKeys.QUEUED_FOLLOW_UPS,
            request.params.state,
          );
          hostBridge.dispatchMessage("thread-queued-followups-changed", {
            conversationId: request.params.conversationId,
            messages: request.params.state[request.params.conversationId] ?? [],
          });
          hostBridge.dispatchMessage(
            "thread-follower-set-queued-follow-ups-state-response",
            { requestId: request.requestId, result: { ok: true } },
          );
        } catch (error) {
          hostBridge.dispatchMessage(
            "thread-follower-set-queued-follow-ups-state-response",
            { requestId: request.requestId, error: String(error) },
          );
        }
      })();
    },
    [store],
  );
  return null;
}
