// Restored from ref/webview/assets/app-initial~app-main~hotkey-window-thread-page~keyboard-shortcuts-settings~thread-app-shell~cf704xib-Do6EGhkP.js
// App-scope state controlling the account/profile dropdown.

import { appScopeRoot, createAppScopeSignal } from "../boundaries/app-scope";

export const profileDropdownOpenSignal = createAppScopeSignal<boolean>(
  appScopeRoot,
  false,
);

export function initProfileDropdownOpenStateChunk(): void {}
