// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { focusComposerInput } from "../composer/focus-composer";
import { useHostMessageSubscription } from "../runtime/app-main-host-runtime";

/** SYe focus-composer branch. */
export function HostComposerFocusEffect(): null {
  useHostMessageSubscription("focus-composer", focusComposerInput);
  return null;
}
