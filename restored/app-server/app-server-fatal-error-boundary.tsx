// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useEffect, type ReactNode } from "react";
import {
  appScopeO as useAppScopeStore,
  appScopeRoot,
  appScopeUnderscore,
  useAppScopeValue,
} from "../boundaries/app-scope";
import { registeredAppServerHostIdsSignal } from "../boundaries/thread-context-inputs.facade";
import { vscodeApiF as hostBridge } from "../boundaries/vscode-api";
import { AppUpdateRecoveryButton } from "../runtime/error-boundary/app-updates";
import { openInBrowserFromEvent } from "../runtime/resource-open-runtime";
import { Button } from "../ui/button";
import { FormattedMessage } from "../vendor/react-intl";
import { formatAppServerFatalErrorMessage } from "./app-server-fatal-error-model";
export { formatAppServerFatalErrorMessage } from "./app-server-fatal-error-model";

const CODEX_DOCUMENTATION_URL = "https://developers.openai.com/codex";

export interface AppServerFatalError {
  errorMessage: unknown;
  cliErrorMessage?: ReactNode;
}

export const appServerFatalErrorSignal =
  appScopeUnderscore<AppServerFatalError | null>(appScopeRoot, null);

export interface AppServerFatalErrorBoundaryProps {
  children: ReactNode;
}

function FatalErrorPage({
  fatalError,
  onReset,
}: {
  fatalError: AppServerFatalError;
  onReset(): void;
}): React.ReactElement {
  const isWindows = document.documentElement.dataset.codexOs === "win32";
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="flex w-full max-w-2xl flex-col gap-4">
        <h2 className="text-2xl font-medium">
          <FormattedMessage
            id="loadingPage.errorTitle"
            defaultMessage="An error has occurred"
            description="Title of the error page"
          />
        </h2>
        <p className="text-token-description-foreground">
          <FormattedMessage
            id="loadingPage.errorDescription"
            defaultMessage="{appName} crashed with the following error:"
            description="Description of the error page"
            values={{ appName: "Codex" }}
          />
        </p>
        <div className="font-mono whitespace-pre-wrap text-token-error-foreground">
          {formatAppServerFatalErrorMessage(fatalError.errorMessage)}
        </div>
        {fatalError.cliErrorMessage ? (
          <div className="font-mono whitespace-pre-wrap text-token-error-foreground">
            {fatalError.cliErrorMessage}
          </div>
        ) : null}
        <div className="flex flex-col gap-2">
          <p className="text-token-description-foreground">
            <FormattedMessage
              id="loadingPage.errorSignal"
              defaultMessage="Some things to try:"
              description="Helpful things to try when the error page is displayed"
            />
          </p>
          <ul className="list-inside list-disc">
            <li>
              <FormattedMessage
                id="errorPage.list.configToml"
                defaultMessage="Check your config.toml for invalid settings"
                description="Helpful things to try when the error page is displayed"
              />
            </li>
            <li>
              {isWindows ? (
                <FormattedMessage
                  id="errorPage.list.runInWsl"
                  defaultMessage="Check your settings to disable running in WSL if you are seeing compatibility issues"
                  description="Helpful things to try when the error page is displayed"
                />
              ) : (
                <FormattedMessage
                  id="errorPage.list.checkSettings"
                  defaultMessage="Try updating your IDE settings"
                  description="Helpful things to try when the error page is displayed"
                />
              )}
            </li>
            <li>
              <FormattedMessage
                id="errorPage.list.downloadExtension"
                defaultMessage="Try updating {appName} or installing a different version"
                description="Helpful things to try when the error page is displayed"
                values={{ appName: "Codex" }}
              />
            </li>
          </ul>
        </div>
        <p>
          <FormattedMessage
            id="loadingPage.errorDescription.documentation"
            defaultMessage="Click reload to restart {appName}, or visit our {documentationLink} for additional help."
            description="Description of the error page"
            values={{
              appName: "Codex",
              documentationLink: (
                <button
                  type="button"
                  className="cursor-interaction border-0 bg-transparent p-0 text-token-text-link-foreground outline-none hover:underline focus:border-0 focus:!outline-none"
                  onClick={(event) =>
                    openInBrowserFromEvent({
                      event,
                      href: CODEX_DOCUMENTATION_URL,
                      initiator: "open_in_browser_bridge",
                      openTarget: "external-browser",
                    })
                  }
                >
                  <FormattedMessage
                    id="loadingPage.documentationLink"
                    defaultMessage="documentation"
                    description="One word to use as the Codex documentation link"
                  />
                </button>
              ),
            }}
          />
        </p>
        <div className="flex flex-wrap gap-2">
          <AppUpdateRecoveryButton />
          <Button
            color="outline"
            onClick={() => hostBridge.dispatchMessage("open-config-toml", {})}
          >
            <FormattedMessage
              id="loadingPage.openConfigToml"
              defaultMessage="Open Config.toml"
              description="Button label to open the Config.toml file"
            />
          </Button>
          <Button onClick={onReset}>
            <FormattedMessage
              id="loadingPage.reload"
              defaultMessage="Reload"
              description="Button label to reload the page"
            />
          </Button>
        </div>
      </div>
    </div>
  );
}

/** nqe: replaces routes with the app-server crash page and restarts every host on reset. */
export function AppServerFatalErrorBoundary({
  children,
}: AppServerFatalErrorBoundaryProps): React.ReactNode {
  const store = useAppScopeStore();
  const fatalError = useAppScopeValue<AppServerFatalError | null>(
    appServerFatalErrorSignal,
  );
  useEffect(
    () => () => {
      store.set(appServerFatalErrorSignal, null);
    },
    [store],
  );

  if (fatalError == null) return children;
  return (
    <FatalErrorPage
      fatalError={fatalError}
      onReset={() => {
        store.set(appServerFatalErrorSignal, null);
        for (const hostId of store.get<string[]>(
          registeredAppServerHostIdsSignal,
        )) {
          hostBridge.dispatchMessage("codex-app-server-restart", {
            hostId,
            errorMessage: null,
          });
        }
      }}
    />
  );
}
