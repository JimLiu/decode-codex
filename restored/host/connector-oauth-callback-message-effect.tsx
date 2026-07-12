// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import {
  useAppConnectOAuthState,
  useHandleAppConnectOAuthCallback,
} from "../connectors/app-connect-oauth";
import { useHostMessageSubscription } from "../runtime/app-main-host-runtime";
import { useNavigate } from "../vendor/react-router";

interface ConnectorOAuthCallbackMessage {
  fullRedirectUrl: string;
  returnTo?: string | null;
}

/** SYe connector-oauth-callback branch, including the welcome-flow fast path. */
export function ConnectorOAuthCallbackMessageEffect(): null {
  const navigate = useNavigate();
  const handleOAuthCallback = useHandleAppConnectOAuthCallback();
  const { claimAppConnectOAuthCallback, getPendingAppConnectForCallbackUrl } =
    useAppConnectOAuthState();

  useHostMessageSubscription(
    "connector-oauth-callback",
    (rawMessage) => {
      const message = rawMessage as unknown as ConnectorOAuthCallbackMessage;
      const pendingCallback = getPendingAppConnectForCallbackUrl(
        message.fullRedirectUrl,
      );
      if (pendingCallback?.returnTo === "/welcome") {
        claimAppConnectOAuthCallback(message.fullRedirectUrl);
        void handleOAuthCallback({ fullRedirectUrl: message.fullRedirectUrl });
        return;
      }
      navigate("/connector/oauth_callback", {
        state: {
          fullRedirectUrl: message.fullRedirectUrl,
          returnTo: message.returnTo,
        },
      });
    },
    [
      claimAppConnectOAuthCallback,
      getPendingAppConnectForCallbackUrl,
      handleOAuthCallback,
      navigate,
    ],
  );
  return null;
}
