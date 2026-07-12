// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useLayoutEffect, useRef } from "react";
import { appScopeO as useAppScopeStore } from "../boundaries/app-scope";
import {
  openBranchReviewTab,
  openReviewTab,
  openReviewTabForConversation,
} from "../review/review-side-panel-tab-commands";
import { activateThreadPanelTab } from "./thread-panel-state";
import { useLocation, useNavigate } from "../vendor/react-router";

type RoutePanelState = {
  activateTabId?: string | null;
  openReview?: boolean;
  reviewDiffFilter?: "branch" | "last-turn";
  reviewPath?: string | null;
  [key: string]: unknown;
};

/** Jqe: consumes one-shot route state that opens Review or activates a panel tab. */
export function RouteStatePanelActivationEffect(): null {
  const store = useAppScopeStore();
  const navigate = useNavigate();
  const location = useLocation();
  const handledStateRef = useRef<unknown>(null);

  useLayoutEffect(() => {
    const state = location.state as RoutePanelState | null;
    if (state == null || handledStateRef.current === state) return;
    const {
      activateTabId,
      openReview,
      reviewDiffFilter,
      reviewPath,
      ...remainingState
    } = state;
    if (activateTabId == null && openReview !== true) return;
    handledStateRef.current = state;

    if (openReview === true) {
      switch (reviewDiffFilter) {
        case "branch":
          openBranchReviewTab(store, { path: reviewPath });
          break;
        case "last-turn":
          openReviewTabForConversation(store, { path: reviewPath });
          break;
        case undefined:
          openReviewTab(store);
          break;
      }
    }
    if (activateTabId != null) {
      for (const panelId of ["right", "bottom"] as const) {
        if (activateThreadPanelTab(store, panelId, activateTabId)) break;
      }
    }
    navigate(`${location.pathname}${location.search}${location.hash}`, {
      replace: true,
      state:
        Object.keys(remainingState).length === 0 ? null : remainingState,
    });
  }, [location, navigate, store]);

  return null;
}
