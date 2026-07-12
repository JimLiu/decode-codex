// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useEffect, useState, type ReactNode } from "react";
import { _appScopeN as AppScopeQueryClientProvider } from "../boundaries/app-scope";
import { QueryClient } from "../runtime/query-client/query-client";
import { QueryClientProvider } from "../runtime/query-client/react-query-context";
import { openInBrowserFromEvent } from "../runtime/resource-open-runtime";

export interface AppRootStoreProvidersProps {
  children: ReactNode;
}

function shouldOpenExternally(anchor: HTMLAnchorElement): boolean {
  const href = anchor.getAttribute("href");
  return (
    href != null &&
    !anchor.hasAttribute("download") &&
    /^(?:https?:\/\/|www\.)/i.test(href)
  );
}

function ExternalAnchorOpenEffect(): null {
  useEffect(() => {
    const handleClick = (event: MouseEvent): void => {
      if (event.defaultPrevented || event.button !== 0) return;
      const target =
        event.target instanceof Element
          ? event.target
          : event.target instanceof Node
            ? event.target.parentElement
            : null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (anchor == null || !shouldOpenExternally(anchor)) return;
      openInBrowserFromEvent({
        event,
        href: anchor.getAttribute("href") ?? "",
        initiator: "open_in_browser_bridge",
      });
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);
  return null;
}

/** n1e root query/app-scope provider core plus its global external-link effect. */
export function AppRootStoreProviders({
  children,
}: AppRootStoreProvidersProps): React.ReactElement {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: 3,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <AppScopeQueryClientProvider queryClient={queryClient}>
        <ExternalAnchorOpenEffect />
        {children}
      </AppScopeQueryClientProvider>
    </QueryClientProvider>
  );
}
