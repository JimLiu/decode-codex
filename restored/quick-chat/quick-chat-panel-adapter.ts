// Restored from ref/webview/assets/app-initial~app-main~quick-chat-window-page-BcSWfURC.js.
// External dependency adapter for the Quick Chat panel export.
// The target page imports export `t`, whose source binding is the Ibe Quick Chat panel.
import type { ComponentType } from "react";
import { t as bundledQuickChatPanel } from "../../ref/webview/assets/app-initial~app-main~quick-chat-window-page-BcSWfURC.js";
import type { QuickChatPanelProps } from "./popover-host";

export const QuickChatPanel = bundledQuickChatPanel as ComponentType<
  QuickChatPanelProps & { variant?: "floating" | "window" }
>;
