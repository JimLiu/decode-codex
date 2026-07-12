// Restored from ref/webview/assets/checkout-webview-page-BrX-vBjP.js.
// Embedded ChatGPT checkout with strict URL validation and completion detection.
import {
  useEffect,
  useState,
  type ComponentType,
  type RefCallback,
} from "react";
import { FormattedMessage, useIntl } from "../vendor/react-intl";
import { Navigate, useNavigate, useSearchParams } from "../vendor/react-router";
import { classNames } from "../utils/class-names";
import { Spinner } from "../ui/spinner";

const CHATGPT_CODEX_URL = "https://chatgpt.com/codex";
const CHATGPT_ORIGIN = new URL(CHATGPT_CODEX_URL).origin;
const CHATGPT_PURCHASE_PATH = `${new URL(CHATGPT_CODEX_URL).pathname}/purchase/`;
const CHECKOUT_PARTITION = "codex-checkout";
const PAYMENT_ORIGIN = "https://pay.openai.com";
const PAYMENT_PATH = "/c/pay/";
const CHECKOUT_PATH_PREFIX = "/checkout/";
const SUCCESS_PATHS = new Set([
  "/payments/success",
  "/payments/success-ind",
  "/payments/success-credit-purchase",
]);
const TEAM_SUCCESS_PATH = "/payments/success-team";
const PRICING_PATH = "/pricing/";
const PRICING_HASH_PATH = "/";
const PRICING_HASH = "#pricing";
const CHATGPT_PLANS_TITLE = "ChatGPT Plans";
const VALID_PLANS = new Set(["free", "go", "plus", "prolite", "pro"]);

type CheckoutWebviewElement = HTMLElement & {
  getTitle(): string;
  getURL(): string;
  isLoading(): boolean;
};

const ElectronCheckoutWebview = "webview" as unknown as ComponentType<{
  className?: string;
  partition: string;
  ref?: RefCallback<unknown>;
  src: string;
}>;

type NavigationEvent = Event & {
  isMainFrame?: boolean;
  url?: string;
};

type CheckoutQuery = {
  accountId?: string;
  currentPlan?: string;
  url: string;
};

function parseCheckoutQuery(
  searchParams: URLSearchParams,
): CheckoutQuery | null {
  const url = searchParams.get("url");
  const accountId = searchParams.get("accountId") ?? undefined;
  const currentPlan = searchParams.get("currentPlan") ?? undefined;
  if (url == null || url.length === 0) return null;
  if (currentPlan != null && !VALID_PLANS.has(currentPlan)) return null;
  try {
    new URL(url);
  } catch {
    return null;
  }
  return { accountId, currentPlan, url };
}

export function isAllowedCheckoutUrl(url: URL) {
  return (
    url.origin === CHATGPT_ORIGIN &&
    (url.pathname.startsWith(CHATGPT_PURCHASE_PATH) ||
      url.pathname.startsWith(CHECKOUT_PATH_PREFIX) ||
      isPricingUrl(url))
  );
}

function isPaymentUrl(url: URL) {
  return url.origin === PAYMENT_ORIGIN && url.pathname.startsWith(PAYMENT_PATH);
}

function isPricingUrl(url: URL) {
  return (
    url.pathname === PRICING_PATH ||
    (url.pathname === PRICING_HASH_PATH && url.hash === PRICING_HASH)
  );
}

function isCompletionUrl(url: URL) {
  return (
    url.origin === CHATGPT_ORIGIN &&
    (SUCCESS_PATHS.has(url.pathname) || url.pathname === TEAM_SUCCESS_PATH)
  );
}

function getWebviewUrl(webview: CheckoutWebviewElement) {
  try {
    return new URL(webview.getURL());
  } catch {
    return null;
  }
}

function isCheckoutWebviewElement(
  value: unknown,
): value is CheckoutWebviewElement {
  return (
    value != null &&
    typeof value === "object" &&
    "getTitle" in value &&
    typeof value.getTitle === "function" &&
    "getURL" in value &&
    typeof value.getURL === "function" &&
    "isLoading" in value &&
    typeof value.isLoading === "function"
  );
}

export function CheckoutWebviewPage() {
  const intl = useIntl();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [webview, setWebview] = useState<CheckoutWebviewElement | null>(null);
  const query = parseCheckoutQuery(searchParams);

  useEffect(() => {
    if (webview == null || query == null) return;
    let disposed = false;
    const finish = () => {
      if (!disposed) setLoading(false);
    };
    const resume = () => {
      if (!disposed) setLoading(true);
    };
    const inspect = () => {
      const currentUrl = getWebviewUrl(webview);
      if (currentUrl == null || currentUrl.protocol === "about:") return;
      if (isCompletionUrl(currentUrl)) return;
      if (
        currentUrl.origin === CHATGPT_ORIGIN &&
        currentUrl.pathname === TEAM_SUCCESS_PATH
      ) {
        finish();
        return;
      }
      if (isPricingUrl(new URL(query.url))) {
        if (currentUrl.pathname === PRICING_PATH) finish();
        else if (
          currentUrl.pathname === PRICING_HASH_PATH &&
          webview.getTitle() === CHATGPT_PLANS_TITLE
        ) {
          finish();
        }
        return;
      }
      if (
        isPaymentUrl(currentUrl) ||
        currentUrl.pathname === new URL(query.url).pathname ||
        currentUrl.pathname.startsWith(CHECKOUT_PATH_PREFIX)
      ) {
        if (!webview.isLoading()) finish();
      }
    };
    const inspectNavigation = (event: Event) => {
      const navigation = event as NavigationEvent;
      if (navigation.isMainFrame === false || navigation.url == null) return;
      try {
        const url = new URL(navigation.url);
        if (isCompletionUrl(url)) resume();
      } catch {
        // Ignore non-URL navigation events emitted by Electron.
      }
    };
    const inspectAfterNavigation = (event: Event) => {
      inspectNavigation(event);
      inspect();
    };
    webview.addEventListener("dom-ready", inspect);
    webview.addEventListener("did-start-navigation", inspectNavigation);
    webview.addEventListener("did-navigate-in-page", inspectAfterNavigation);
    webview.addEventListener("did-finish-load", inspect);
    webview.addEventListener("page-title-updated", inspect);
    inspect();
    return () => {
      disposed = true;
      webview.removeEventListener("dom-ready", inspect);
      webview.removeEventListener("did-start-navigation", inspectNavigation);
      webview.removeEventListener(
        "did-navigate-in-page",
        inspectAfterNavigation,
      );
      webview.removeEventListener("did-finish-load", inspect);
      webview.removeEventListener("page-title-updated", inspect);
    };
  }, [query, webview]);

  if (query == null) return <Navigate to="/pricing-plan" replace />;
  const checkoutUrl = new URL(query.url);
  if (!isAllowedCheckoutUrl(checkoutUrl)) {
    return <Navigate to="/pricing-plan" replace />;
  }

  const initialUrl = new URL("about:blank");
  initialUrl.searchParams.set(
    "toUrl",
    `${checkoutUrl.pathname}${checkoutUrl.search}${checkoutUrl.hash}`,
  );
  if (query.accountId != null) {
    initialUrl.searchParams.set("accountId", query.accountId);
  }
  if (query.currentPlan != null) {
    initialUrl.searchParams.set("currentPlan", query.currentPlan);
  }

  const backLabel = intl.formatMessage({
    id: "checkout.webview.backToChatGpt",
    defaultMessage: "Back to ChatGPT",
    description:
      "Button label in the embedded checkout toolbar that returns the user to ChatGPT in the Codex app",
  });
  return (
    <main className="no-drag flex h-full min-h-0 flex-col overflow-hidden bg-token-main-surface-primary">
      <header className="draggable flex h-toolbar w-full shrink-0 items-center border-b border-token-border pe-2 ps-2">
        <button
          aria-label={backLabel}
          className="ms-3 inline-flex h-8 items-center gap-2 rounded-md px-2 hover:bg-token-list-hover-background"
          type="button"
          onClick={() => navigate("/", { replace: true })}
        >
          <span aria-hidden>←</span>
          {backLabel}
        </button>
      </header>
      <div className="relative min-h-0 min-w-0 flex-1 overflow-hidden">
        {loading ? (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-token-main-surface-primary">
            <Spinner />
          </div>
        ) : null}
        <ElectronCheckoutWebview
          className={classNames(
            "block h-full w-full bg-token-main-surface-primary",
            loading && "invisible",
          )}
          partition={CHECKOUT_PARTITION}
          ref={(element: unknown) => {
            setWebview(isCheckoutWebviewElement(element) ? element : null);
          }}
          src={initialUrl.toString()}
        />
      </div>
      <span className="sr-only">
        <FormattedMessage
          id="checkout.webview.title"
          defaultMessage="Checkout"
        />
      </span>
    </main>
  );
}
