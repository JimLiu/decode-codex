// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useSyncExternalStore } from "react";
import { getAboveComposerPortalElement } from "./composer-portals";
import { composerScope } from "./composer-scope-runtime";
import {
  useScopeConversationId,
  useScopeStore,
} from "./composer-scope-hooks";

export function aboveComposerPortalHasChildren(
  conversationId: string | null | undefined,
): boolean {
  return (getAboveComposerPortalElement(conversationId)?.childElementCount ?? 0) > 0;
}

export function subscribeToAboveComposerPortalChildren(
  conversationId: string | null | undefined,
  onStoreChange: () => void,
): () => void {
  if (typeof document === "undefined") return () => {};
  let observer: MutationObserver | null = null;
  let timer: number | null = null;
  const observe = (element: HTMLElement) => {
    if (observer != null) return;
    observer = new MutationObserver(onStoreChange);
    observer.observe(element, { childList: true });
  };
  const element = getAboveComposerPortalElement(conversationId);
  if (element != null) observe(element);
  else {
    timer = window.setTimeout(() => {
      const delayedElement = getAboveComposerPortalElement(conversationId);
      if (delayedElement != null) observe(delayedElement);
    }, 0);
  }
  return () => {
    if (timer != null) window.clearTimeout(timer);
    observer?.disconnect();
  };
}

/** Tracks whether the current composer's above-composer portal is non-empty. */
export function useHasAboveComposerContent(): boolean {
  const scope = useScopeStore(composerScope);
  const conversationId = useScopeConversationId(scope);
  return useSyncExternalStore(
    (onStoreChange) =>
      subscribeToAboveComposerPortalChildren(conversationId, onStoreChange),
    () => aboveComposerPortalHasChildren(conversationId),
    () => false,
  );
}

export function initHasAboveComposerContentHookChunk(): void {}
