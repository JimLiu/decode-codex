// Restored from ref/webview/assets/app-initial~app-main~onboarding-page~hotkey-window-thread-page~quick-chat-window-page~chatg~gwqc41kz-Bj9ubaFn.js
import { createPersistedSignal } from "../runtime/persisted-signal";
import {
  getPersistedAtomValue,
  setPersistedAtomItem,
} from "../utils/persisted-atom-store";

const THREAD_DESCRIPTIONS_STORAGE_KEY = "thread-descriptions-v1";

type ThreadDescriptionMap = Record<string, string>;
type AppScopeStore = {
  get<T>(signal: unknown): T;
  set<T>(signal: unknown, value: T): void;
};

export const threadDescriptionsSignal = createPersistedSignal(
  THREAD_DESCRIPTIONS_STORAGE_KEY,
  {} as ThreadDescriptionMap,
);

export function readThreadDescription(
  store: AppScopeStore,
  conversationId: string,
): string | null {
  return store.get<ThreadDescriptionMap>(threadDescriptionsSignal)[
    conversationId
  ] ?? null;
}

export function listThreadDescriptions(store: AppScopeStore) {
  return Object.entries(
    store.get<ThreadDescriptionMap>(threadDescriptionsSignal),
  ).map(([threadId, description]) => ({ description, threadId }));
}

/** cqt: synchronously persist and publish the latest generated description. */
export function setThreadDescription(
  store: AppScopeStore,
  conversationId: string,
  description: string,
): void {
  const descriptions = {
    ...(getPersistedAtomValue(
      THREAD_DESCRIPTIONS_STORAGE_KEY,
      {},
    ) as ThreadDescriptionMap),
    [conversationId]: description,
  };
  setPersistedAtomItem(THREAD_DESCRIPTIONS_STORAGE_KEY, descriptions);
  store.set(threadDescriptionsSignal, descriptions);
}
