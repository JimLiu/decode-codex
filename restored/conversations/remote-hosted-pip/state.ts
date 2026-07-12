// Restored from ref/webview/assets/app-initial~app-main~automations-page-Bc0ZtIBr.js
// Remote-hosted picture-in-picture (PiP) host-message effect wiring.
import {
  _appScopeO as getAppScopeStore,
  useAppScopeValue,
} from "../../boundaries/app-scope";
import { useHostMessageSubscription } from "../../runtime/app-main-host-runtime";
import { once } from "../../runtime/commonjs-interop";
import { useEffect } from "react";
import {
  remoteHostedPipHiddenThreadIdsSignal,
  remoteHostedPipStreamActiveSignal,
  updateRemoteHostedPipHiddenThreadIds,
} from "../../features/remote-hosted-pip/state";

type WindowWithElectronBridge = Window &
  typeof globalThis & {
    electronBridge?: {
      sendMessageFromView?: (message: {
        type: string;
        [key: string]: unknown;
      }) => unknown;
    };
  };

type RemoteHostedPipStreamStateChangedMessage = {
  conversationId: string;
  isActive: boolean;
};

type RemoteHostedPipVisibilityRequestedMessage = {
  conversationIds: string[];
  isVisible: boolean;
};

type RemoteHostedPipHiddenThreadIdsRequestedMessage = {
  hiddenThreadIds: string[];
};

export function RemoteHostedPipStreamStateListener(): null {
  const store = getAppScopeStore();
  useHostMessageSubscription(
    "remote-hosted-pip-stream-state-changed",
    (message) => {
      const { conversationId, isActive } =
        message as RemoteHostedPipStreamStateChangedMessage;
      store.set(remoteHostedPipStreamActiveSignal, conversationId, isActive);
    },
    [store],
  );
  return null;
}

export function RemoteHostedPipHiddenThreadsController(): null {
  const store = getAppScopeStore();
  const hiddenThreadIds = useAppScopeValue<string[]>(
    remoteHostedPipHiddenThreadIdsSignal,
  );

  useHostMessageSubscription(
    "remote-hosted-pip-visibility-requested",
    (message) => {
      const { conversationIds, isVisible } =
        message as RemoteHostedPipVisibilityRequestedMessage;
      store.set(
        remoteHostedPipHiddenThreadIdsSignal,
        (current: string[] | undefined) =>
          conversationIds.reduce(
            (next, conversationId) =>
              updateRemoteHostedPipHiddenThreadIds(
                next,
                conversationId,
                isVisible,
              ),
            current ?? [],
          ),
      );
    },
    [store],
  );

  useHostMessageSubscription(
    "remote-hosted-pip-hidden-thread-ids-requested",
    (message) => {
      const { hiddenThreadIds: requestedHiddenThreadIds } =
        message as RemoteHostedPipHiddenThreadIdsRequestedMessage;
      store.set(remoteHostedPipHiddenThreadIdsSignal, requestedHiddenThreadIds);
    },
    [store],
  );

  useEffect(() => {
    (window as WindowWithElectronBridge).electronBridge?.sendMessageFromView?.({
      hiddenThreadIds,
      type: "remote-hosted-pip-hidden-thread-ids-changed",
    });
  }, [hiddenThreadIds]);

  return null;
}

/** @deprecated Use RemoteHostedPipHiddenThreadsController. */
export const RemoteHostedPipVisibilityController =
  RemoteHostedPipHiddenThreadsController;

export function emitRemoteHostedPipActiveThreadChanged(
  conversationId: string | null,
): void {
  (window as WindowWithElectronBridge).electronBridge?.sendMessageFromView?.({
    type: "remote-hosted-pip-active-thread-changed",
    conversationId,
  });
}

export const initRemoteHostedPipStateChunk = once(() => {});
