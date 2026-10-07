const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = ["./esm-e105ef3ebf62.js", "./rolldown-runtime-2d059c5e81f4.js"]),
) => i.map((i) => d[i]);
import {
  a as e,
  n as t,
  r as n,
  t as r,
} from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as i,
  Bvt as a,
  FE as o,
  GJt as s,
  Gvt as c,
  HMt as l,
  IE as u,
  IKt as d,
  KJt as f,
  LKt as p,
  Oin as m,
  PKt as h,
  Qun as g,
  RKt as _,
  Rin as v,
  UPt as y,
  V0t as b,
  Y5t as x,
  YPt as S,
  ZS as ee,
  _7t as C,
  cE as w,
  cfn as T,
  dDt as E,
  dkt as te,
  eln as D,
  f7t as O,
  i7t as ne,
  lE as re,
  m7t as ie,
  mkt as k,
  pDt as A,
  pbt as j,
  qMt as ae,
  sfn as M,
  tC as oe,
  vYt as N,
} from "./app-shared-122c56612a72.js";
import {
  Ebt as P,
  e1t as F,
  kbt as se,
  n1t as ce,
  t1t as le,
} from "./app-initial-69cd8dbddec5.js";
import {
  W as I,
  n as L,
  s as ue,
  t as de,
} from "./CompilerIntrinsics-6c455d02932c.js";
import { r as fe } from "./LocaleResolver-18772a29cc05.js";
import {
  C as R,
  D as z,
  E as B,
  S as pe,
  T as me,
  _ as he,
  b as ge,
  c as _e,
  d as ve,
  g as ye,
  i as be,
  k as xe,
  l as Se,
  m as Ce,
  n as we,
  o as Te,
  p as Ee,
  t as De,
  w as Oe,
  x as ke,
  y as Ae,
} from "./src-6fce1607dcba.js";
import {
  a as je,
  c as Me,
  i as Ne,
  n as Pe,
  r as Fe,
  s as Ie,
  t as Le,
} from "./experiment-service-ac280e4df6ad.js";
import {
  a as Re,
  c as ze,
  i as Be,
  l as Ve,
  n as He,
  o as Ue,
  s as We,
  t as Ge,
} from "./valdi-locale-27295dfc111c.js";
import {
  d as Ke,
  f as qe,
  i as Je,
  n as Ye,
  o as Xe,
  p as Ze,
  s as Qe,
  u as $e,
} from "./plaid-link-172809e4c5d5.js";
function et(e, t) {
  let n = t?.identityVerification,
    r = n?.[e];
  return {
    ...(r === void 0
      ? {}
      : {
          theme: {
            header_text_color: r.headingText,
            panel_background_color: r.surface,
            primary_color: r.buttonEnabledBg,
            widget_background_color: r.sheetBg,
            body1: { color: r.mutedText },
            body3: { color: r.mutedText },
            primary_button: {
              border_color: r.buttonEnabledBg,
              button_disabled_border_color: r.buttonDisabledBg,
              button_focused_border_color: r.buttonEnabledBg,
              button_focused_outline: r.focusBorder,
              button_hover_border_color: r.buttonEnabledHoverBg,
              button_pressed_border_color: r.buttonEnabledBg,
            },
            widget_border_color: r.faintText,
            widget_border_weight: `0px`,
          },
        }),
    components: {
      identityVerification: {
        layout: { show_disclosure: !0 },
        styles: { color_scheme: e, light: n?.light, dark: n?.dark },
      },
    },
  };
}
function tt(e) {
  return typeof e != `object` || !e || Array.isArray(e)
    ? !1
    : [`status`, `verification_id`].every((t) => {
        let n = Reflect.get(e, t);
        return n == null || typeof n == `string`;
      });
}
function nt(e) {
  let t = tt(e) ? e : void 0,
    n = t?.verification_id;
  return t?.status === `verified` && n
    ? { kind: V.verified, verificationId: n }
    : {
        kind: V.failed,
        verificationId:
          t?.status === `failed` || t?.status === `expired`
            ? (n ?? void 0)
            : void 0,
      };
}
function rt() {
  try {
    window.localStorage.removeItem(ct);
  } catch {
    return;
  }
}
function it(e) {
  if (
    (e.removeAttribute(`token`),
    `formElement` in e && e.formElement instanceof HTMLFormElement)
  )
    for (let t of e.formElement.querySelectorAll(`input[name="token"]`))
      ((t.value = ``), t.removeAttribute(`value`));
  `context` in e &&
    typeof e.context == `object` &&
    e.context != null &&
    Reflect.deleteProperty(e.context, `authToken`);
}
function at({
  appearance: e,
  getContainer: t,
  label: n = `Experian identity verification`,
  loadSdk: r = lt,
  theme: i = `light`,
  verificationToken: a,
  providerEnvironment: o,
  signal: s,
  onDiagnosticEvent: c,
}) {
  return new Promise((l) => {
    let u = new AbortController(),
      d = (e) => {
        (u.abort(), l(e));
      },
      f = () => d({ kind: V.cancelled }),
      p = (e, t, n) => {
        e.addEventListener(
          t,
          (e) => {
            let r = e instanceof CustomEvent ? e.detail : void 0,
              i =
                typeof r == `object` && r && `experienceDetails` in r
                  ? r.experienceDetails
                  : void 0;
            (c?.(t, o, i), n?.(i));
          },
          { signal: u.signal },
        );
      },
      m = () => {
        let r = t();
        if (r === null) {
          f();
          return;
        }
        let s = document.createElement(st);
        ((s.style.colorScheme = `normal`),
          s.setAttribute(`appearance`, JSON.stringify(et(i, e))),
          s.setAttribute(`aria-label`, n),
          s.setAttribute(`environment`, o),
          s.setAttribute(`role`, `region`),
          s.setAttribute(`token`, a),
          p(s, H.load),
          p(s, H.ready),
          p(s, H.statusChange),
          p(s, H.verificationComplete, (e) => d(nt(e))),
          p(s, H.error, () => d({ kind: V.failed })),
          p(s, H.close, f));
        let c = new MutationObserver(() => {
            let e = s.querySelector(`iframe`);
            e && (e.setAttribute(`referrerpolicy`, `origin`), c.disconnect());
          }),
          l = () => {
            (c.disconnect(),
              it(s),
              s.removeAttribute(`environment`),
              s.remove());
          };
        if (u.signal.aborted) {
          l();
          return;
        }
        (u.signal.addEventListener(`abort`, l, { once: !0 }),
          c.observe(s, { childList: !0, subtree: !0 }),
          rt());
        try {
          r.append(s);
        } finally {
          rt();
        }
      },
      h = async () => {
        c?.(`start`, void 0);
        let { registerIdentityVerification: e } = await r();
        (e(), !u.signal.aborted && (c?.(`mount`, o), m()));
      };
    if (s.aborted) {
      f();
      return;
    }
    (s.addEventListener(`abort`, f, { once: !0, signal: u.signal }),
      h()
        .catch((e) => {
          throw (c?.(`start_failed`, o), e);
        })
        .catch(() => d({ kind: V.failed })));
  });
}
function ot({
  runVerification: e = at,
  getContainer: t,
  getTheme: n,
  label: r,
  onCompleted: i,
}) {
  let a;
  return {
    async runCreditVerification(i, o, s) {
      if (a != null || t() == null) return { kind: 2 };
      a = new AbortController();
      try {
        return await e({
          appearance: s,
          getContainer: t,
          label: r,
          theme: n(),
          verificationToken: o,
          providerEnvironment: i.environment,
          signal: a.signal,
        });
      } finally {
        a = void 0;
      }
    },
    closeCreditVerification: () => a?.abort(),
    onCreditVerificationCompleted: i,
  };
}
var st, ct, V, H, lt;
function ut() {
  return (ut = t(() => {
    (i(),
      (st = `identity-verification`),
      (ct = `connected_solutions_ee_session`),
      (V = { verified: 0, cancelled: 1, failed: 2 }),
      (H = {
        load: `on-load`,
        ready: `on-ready`,
        statusChange: `on-status-change`,
        verificationComplete: `on-verification-complete`,
        error: `on-error`,
        close: `on-close`,
      }),
      (lt = () =>
        g(
          () => import(`./esm-e105ef3ebf62.js`),
          __vite__mapDeps([0, 1]),
          import.meta.url,
        )));
  }))();
}
var dt = r((e, t) => {
    ((t.path = `chatgpt_finance/src/FinanceFunnelModels`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceLinkingEntrypoint =
        e.FinanceFunnelPlatform =
        e.FinanceCreditFunnelStep =
        e.FinanceFunnelStep =
          void 0));
    var n;
    (function (e) {
      ((e.FlowStarted = `flow_started`),
        (e.InstitutionSelected = `institution_selected`),
        (e.PlaidLaunchRequested = `plaid_launch_requested`),
        (e.PlaidSuccess = `plaid_success`),
        (e.PlaidExit = `plaid_exit`));
    })(n || (e.FinanceFunnelStep = n = {}));
    var r;
    (function (e) {
      ((e.FlowStarted = `flow_started`),
        (e.AuthorizationSucceeded = `authorization_succeeded`),
        (e.AuthorizationCancelled = `authorization_cancelled`),
        (e.AuthorizationFailed = `authorization_failed`),
        (e.SessionStartFailed = `session_start_failed`),
        (e.SdkLaunchRequested = `sdk_launch_requested`),
        (e.SdkVerified = `sdk_verified`),
        (e.SdkCancelled = `sdk_cancelled`),
        (e.SdkFailed = `sdk_failed`),
        (e.SdkError = `sdk_error`),
        (e.CompletionRetryRequested = `completion_retry_requested`),
        (e.CompletionConnected = `completion_connected`),
        (e.CompletionPending = `completion_pending`),
        (e.CompletionFailed = `completion_failed`),
        (e.CompletionExpired = `completion_expired`),
        (e.CompletionRequiresAction = `completion_requires_action`),
        (e.CompletionError = `completion_error`));
    })(r || (e.FinanceCreditFunnelStep = r = {}));
    var i;
    (function (e) {
      ((e.IOS = `ios`),
        (e.Android = `android`),
        (e.DesktopWeb = `desktop_web`),
        (e.MobileWeb = `mobile_web`));
    })(i || (e.FinanceFunnelPlatform = i = {}));
    var a;
    (function (e) {
      ((e.Beacon = `beacon`),
        (e.StarterPrompt = `starter_prompt`),
        (e.Conversation = `conversation`),
        (e.AccountManagement = `account_management`),
        (e.DirectCredit = `direct_credit`),
        (e.Unknown = `unknown`));
    })(a || (e.FinanceLinkingEntrypoint = a = {}));
  }),
  ft = r((e, t) => {
    ((t.path = `chatgpt_finance/src/FinanceAccountLinkingRepository`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceAccountLinkingRepository =
        e.FinanceAccountLinkingCancelledError =
          void 0));
    var n = I(),
      r = L().getValdiRuntime(),
      i = Se(),
      a = Ne(),
      o = 2e3,
      s = 18e5 / o,
      c = class extends Error {
        constructor() {
          super(`Finance account linking was cancelled`);
        }
      };
    ((e.FinanceAccountLinkingCancelledError = c),
      (e.FinanceAccountLinkingRepository = class {
        constructor(e, t) {
          ((this.api = e),
            (this.options = t),
            (this.activeRequests = new Set()),
            (this.generation = 0));
        }
        session(e) {
          if (this.preparedSession !== void 0) return this.preparedSession;
          let t = this.generation;
          return (
            (this.preparedSession = this.request(
              this.api.startAccountLinking(
                Object.assign(Object.assign({}, this.options), {
                  institutionId: e,
                }),
              ),
              t,
            )),
            this.preparedSession
          );
        }
        complete(e, t) {
          return n.__awaiter(this, void 0, void 0, function* () {
            let n = this.generation;
            if (t === void 0 || t.trim().length === 0)
              r.isLoggingEnabled &&
                console.info(
                  `Plaid completed without a public token; waiting for Ledger confirmation`,
                );
            else
              try {
                yield this.request(
                  this.api.submitPlaidPublicToken(e.linkToken, t),
                  n,
                );
              } catch (e) {
                if (!(e instanceof a.FinanceRequestError)) throw e;
                if (
                  n !== this.generation ||
                  e.resultKind === i.OAINetworkResultKind.Cancelled
                )
                  throw new c();
                r.isLoggingEnabled &&
                  console.warn(
                    `Plaid public-token submission failed; waiting for Ledger confirmation`,
                    { error: e },
                  );
              }
            return this.confirmLinkedAccounts(e, n);
          });
        }
        clearSession() {
          this.preparedSession = void 0;
        }
        cancel() {
          var e;
          this.generation += 1;
          for (let e of this.activeRequests) e.cancel();
          (this.activeRequests.clear(),
            (e = this.pollDelay) == null || e.cancel(),
            (this.pollDelay = void 0),
            (this.preparedSession = void 0));
        }
        confirmLinkedAccounts(e, t) {
          return n.__awaiter(this, void 0, void 0, function* () {
            for (let n = 0; n < s; n += 1) {
              let n = yield this.request(
                this.api.accountLinkingState(e.oauthStateId),
                t,
              );
              if (n.finished) {
                if (n.linkedInstitutions.length === 0)
                  throw Error(
                    `Finance account linking finished without registered accounts`,
                  );
                return n.linkedInstitutions;
              }
              yield this.waitForNextPoll(t);
            }
            throw Error(
              `Finance account linking timed out before Ledger finished registration`,
            );
          });
        }
        request(e, t) {
          return n.__awaiter(this, void 0, void 0, function* () {
            this.activeRequests.add(e);
            try {
              let n = yield e.result;
              if (t !== this.generation) throw new c();
              return n;
            } finally {
              this.activeRequests.delete(e);
            }
          });
        }
        waitForNextPoll(e) {
          return new Promise((t, n) => {
            let r = setTimeout(() => {
              ((this.pollDelay = void 0),
                e === this.generation ? t() : n(new c()));
            }, o);
            this.pollDelay = {
              cancel() {
                (clearTimeout(r), n(new c()));
              },
            };
          });
        }
      }));
  }),
  pt = r((e, t) => {
    ((t.path = `chatgpt_finance/src/FinanceCreditVerificationRepository`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceCreditVerificationRepository = void 0));
    var n = I(),
      r = ft();
    e.FinanceCreditVerificationRepository = class {
      constructor(e) {
        ((this.api = e),
          (this.activeRequests = new Set()),
          (this.generation = 0));
      }
      eligibility() {
        return this.request(
          this.api.creditVerificationEligibility(),
          this.generation,
        );
      }
      start() {
        return this.request(
          this.api.startCreditVerification(),
          this.generation,
        );
      }
      complete(e, t) {
        try {
          return this.request(
            this.api.completeCreditVerification(e, t),
            this.generation,
          );
        } catch (e) {
          return Promise.reject(e);
        }
      }
      cancel() {
        this.generation += 1;
        for (let e of this.activeRequests) e.cancel();
        this.activeRequests.clear();
      }
      request(e, t) {
        return n.__awaiter(this, void 0, void 0, function* () {
          this.activeRequests.add(e);
          try {
            let n = yield e.result;
            if (t !== this.generation)
              throw new r.FinanceAccountLinkingCancelledError();
            return n;
          } catch (e) {
            throw t === this.generation
              ? e
              : new r.FinanceAccountLinkingCancelledError();
          } finally {
            this.activeRequests.delete(e);
          }
        });
      }
    };
  }),
  mt = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceAccountLinkingComponent`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceAccountLinkingTab = void 0),
      B().jsx);
    var n;
    (function (e) {
      ((e.Accounts = `accounts`),
        (e.CreditScore = `creditScore`),
        (e.RealEstate = `realEstate`),
        (e.ManualAccounts = `manualAccounts`));
    })(n || (e.FinanceAccountLinkingTab = n = {}));
  }),
  ht = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinancesListStyles`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.financesListStyles = void 0));
    var n = R(),
      r = z(),
      i = (0, n.resolveOAITextStyle)(n.OAITextSize.BodyLarge);
    e.financesListStyles = {
      scroll: new r.Style({
        flexBasis: 0,
        flexGrow: 1,
        flexShrink: 1,
        minHeight: 0,
        width: `100%`,
      }),
      list: new r.Style({
        flexDirection: `column`,
        gap: n.OAISpacing.Half,
        paddingBottom: n.OAISpacing.Three,
        paddingLeft: n.OAISpacing.Three,
        paddingRight: n.OAISpacing.Three,
        width: `100%`,
      }),
      row: new r.Style({
        alignItems: `center`,
        flexDirection: `row`,
        gap: n.OAISpacing.OneAndHalf,
        minHeight: n.OAISpacing.Seven,
        width: `100%`,
      }),
      title: new r.Style({
        color: n.OAIColor.TextPrimary,
        flexGrow: 1,
        flexShrink: 1,
        font: i.font,
        lineHeight: i.lineHeight,
        minWidth: 0,
        numberOfLines: 1,
      }),
      accessory: new r.Style({
        alignItems: `center`,
        flexShrink: 0,
        height: n.OAISpacing.Four,
        justifyContent: `center`,
        width: n.OAISpacing.Four,
      }),
      chevron: new r.Style({
        accessibilityNavigation: `ignored`,
        flexShrink: 0,
        height: n.OAISpacing.TwoPointFive,
        objectFit: `contain`,
        tint: n.OAIColor.IconTertiary,
        width: n.OAISpacing.TwoPointFive,
      }),
      iconContainer: new r.Style({
        alignItems: `center`,
        backgroundColor: n.OAIColor.BgPrimary,
        borderColor: n.OAIColor.BorderLight,
        borderRadius: n.OAIRadius.Pill,
        borderWidth: 0.5,
        height: n.OAISpacing.FivePointFive,
        justifyContent: `center`,
        width: n.OAISpacing.FivePointFive,
      }),
      iconSurface: new r.Style({
        accessibilityNavigation: `ignored`,
        alignItems: `center`,
        backgroundColor: n.OAIColor.BgTertiary,
        borderRadius: n.OAIRadius.Pill,
        height: n.OAISpacing.Four,
        justifyContent: `center`,
        width: n.OAISpacing.Four,
      }),
      icon: new r.Style({
        accessibilityNavigation: `ignored`,
        height: n.OAISpacing.TwoPointFive,
        objectFit: `contain`,
        tint: n.OAIColor.IconPrimary,
        width: n.OAISpacing.TwoPointFive,
      }),
    };
  }),
  gt = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceInstitutionLogo`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceInstitutionLogo = void 0));
    var n = L().getValdiRuntime(),
      r = B().jsx,
      i = r.makeNodePrototype(`view`, void 0, `bOcPExGakWTe0UN_`),
      a = r.makeNodePrototype(`view`, void 0, `cCwJ6wlFCcMyooTv`),
      o = r.makeNodePrototype(`image`, void 0, `reN4Wqc5PWM6OizL`),
      s = r.makeNodePrototype(`view`, void 0, `1z6LQn1dbrJnTcao`),
      c = r.makeNodePrototype(`image`, void 0, `nmYQq-YzRBfnLsQ3`),
      l = ge(),
      u = R(),
      d = Fe(),
      f = me(),
      p = z(),
      m = ht();
    e.FinanceInstitutionLogo = class extends f.StatefulComponent {
      constructor() {
        (super(...arguments),
          (this.state = { loadState: 0 }),
          (this.handleAssetLoad = (e, t) => {
            (e ||
              (n.isLoggingEnabled &&
                console.warn(
                  `Unable to load Finance institution logo ${this.viewModel.institutionId}: ${t ?? `unknown error`}`,
                )),
              this.setState({ loadState: e ? 1 : 2 }));
          }));
      }
      onViewModelUpdate(e) {
        e !== void 0 &&
          (e.institutionId !== this.viewModel.institutionId ||
            e.logo !== this.viewModel.logo) &&
          this.setState({ loadState: 0 });
      }
      onRender() {
        let e = this.logoAsset(this.viewModel.logo),
          t = e === void 0 || this.state.loadState === 2;
        (r.beginRender(i, void 0),
          r.setAttributeStyle(`style`, m.financesListStyles.iconContainer),
          t
            ? (r.beginRender(a, void 0),
              r.setAttributeStyle(`style`, m.financesListStyles.iconSurface),
              r.beginRender(o, void 0),
              r.setAttributeStyle(`style`, m.financesListStyles.icon),
              r.setAttributeString(
                `accessibilityId`,
                `finance-institution-${this.viewModel.institutionId}-logo-fallback`,
              ),
              r.setAttribute(`src`, l.default.building),
              r.endRender(),
              r.endRender())
            : this.state.loadState === 0 &&
              (r.beginRender(s, void 0),
              r.setAttributeStyle(`style`, m.financesListStyles.iconSurface),
              r.setAttributeString(
                `accessibilityId`,
                `finance-institution-${this.viewModel.institutionId}-logo-placeholder`,
              ),
              r.endRender()),
          !t &&
            e !== void 0 &&
            (r.beginRender(c, void 0),
            r.setAttributeStyle(`style`, h.image),
            r.setAttributeString(
              `accessibilityId`,
              `finance-institution-${this.viewModel.institutionId}-logo`,
            ),
            r.setAttribute(`src`, e),
            r.setAttributeFunction(`onAssetLoad`, this.handleAssetLoad),
            r.endRender()),
          r.endRender());
      }
      logoAsset(e) {
        if (e !== void 0 && e.length !== 0)
          try {
            return (0, d.makeAssetFromUrl)(e);
          } catch (e) {
            n.isLoggingEnabled &&
              console.warn(
                `Unable to create Finance institution logo asset: ${String(e)}`,
              );
            return;
          }
      }
    };
    var h = {
      image: new p.Style({
        borderRadius: u.OAIRadius.Pill,
        height: u.OAISpacing.Four,
        objectFit: `contain`,
        position: `absolute`,
        width: u.OAISpacing.Four,
      }),
    };
  }),
  _t = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceAccountLinkingConfirmation`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceAccountLinkingConfirmation = void 0));
    var n = B().jsx,
      r = n.makeComponentPrototype(
        [`accessibilityId`, `finance-account-linking-confirmation`],
        `ewK9_zv4MwEifGbL`,
      ),
      i = n.makeNodePrototype(`view`, void 0, `6Ek_xlNJiRE30J6e`),
      a = n.makeNodePrototype(`view`, void 0, `lIO7gDzG3IC8zm3T`),
      o = n.makeComponentPrototype([`size`, 36], `WjwuK1UvTVHTSPtO`),
      s = n.makeNodePrototype(`view`, void 0, `Yrf0p07EN7DSCBDX`),
      c = n.makeNodePrototype(`label`, void 0, `hhHsOvZ0FpogmXQR`),
      l = n.makeNodePrototype(`label`, void 0, `fuUsZKbSRFlhBCG0`),
      u = n.makeNodePrototype(`scroll`, void 0, `tYQDWU99OqjJRs-O`),
      d = n.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-account-linking-confirmation-list`],
        `_MYrbHq02Uv8Vw2w`,
      ),
      f = n.makeNodePrototype(`view`, void 0, `PLyKAzzXLnK7gaf-`),
      p = n.makeComponentPrototype(
        [`accessibilityId`, `finance-account-linking-continue`],
        `vVdzD8Ak_90h1Psy`,
      ),
      m = n.makeNodePrototype(`view`, void 0, `i9JUsIQuulRgr0c_`),
      h = n.makeNodePrototype(`view`, void 0, `EvUx9gaoLO0cpFe3`),
      g = n.makeComponentPrototype(void 0, `OJTjVidcTTpAdagR`),
      _ = n.makeNodePrototype(`label`, void 0, `6GDYdDd9w1Cpb8gz`),
      v = n.makeNodePrototype(`label`, void 0, `HfemELPIPtwiuXn-`),
      y = n.makeNodePrototype(`view`, void 0, `PpH42b2BqZj70zVZ`),
      b = ge(),
      x = R(),
      S = Ce(),
      ee = Ee(),
      C = me(),
      w = z(),
      T = Oe(),
      E = Te(),
      te = gt(),
      D = Ve();
    e.FinanceAccountLinkingConfirmation = class extends C.Component {
      onRender() {
        let e = this.viewModel.institutions.length,
          t =
            e === 1
              ? D.default.financeAccountLinkingConfirmationOneInstitutionDetail(
                  e,
                )
              : D.default.financeAccountLinkingConfirmationMultipleInstitutionsDetail(
                  e,
                );
        (n.beginComponent(E.SafeArea, r, void 0, void 0),
          n.setViewModelProperty(`style`, O.confirmation),
          n.setViewModelProperty(`edges`, [E.SafeAreaEdge.Bottom]),
          n.setUnnamedSlot(() => {
            (n.beginRender(i, void 0),
              n.setAttributeStyle(`style`, O.header),
              n.beginRender(a, void 0),
              n.setAttributeStyle(`style`, O.successIcon),
              n.setAttributeString(
                `accessibilityLabel`,
                D.default.financeAccountLinkingConfirmationTitle(),
              ),
              n.beginComponent(ee.Icon, o, void 0, void 0),
              n.setViewModelProperty(`src`, b.default.checkMd),
              n.setViewModelProperty(`color`, x.OAIColor.IconInverted),
              n.endComponent(),
              n.endRender(),
              n.beginRender(s, void 0),
              n.setAttributeStyle(`style`, O.heading),
              n.beginRender(c, void 0),
              n.setAttributeStyle(`style`, O.title),
              n.setAttributeString(
                `value`,
                D.default.financeAccountLinkingConfirmationTitle(),
              ),
              n.endRender(),
              n.beginRender(l, void 0),
              n.setAttributeStyle(`style`, O.detail),
              n.setAttributeString(`value`, t),
              n.endRender(),
              n.endRender(),
              n.endRender(),
              n.beginRender(u, void 0),
              n.setAttributeStyle(`style`, O.scroll),
              n.beginRender(d, void 0),
              n.setAttributeStyle(`style`, O.list),
              this.viewModel.institutions.map((t, n) =>
                this.renderInstitution(t, n < e - 1),
              ),
              n.endRender(),
              n.endRender(),
              n.beginRender(f, void 0),
              n.setAttributeStyle(`style`, O.footer),
              n.beginComponent(S.Button, p, void 0, void 0),
              n.setViewModelProperty(
                `accessibilityLabel`,
                D.default.financeAccountLinkingContinueAccessibilityLabel(),
              ),
              n.setViewModelProperty(`block`, !0),
              n.setViewModelProperty(
                `label`,
                D.default.financeAccountLinkingContinue(),
              ),
              n.setViewModelProperty(`onPress`, this.viewModel.onContinue),
              n.setViewModelProperty(`size`, x.OAIControlSize.Lg),
              n.endComponent(),
              n.endRender());
          }),
          n.endComponent());
      }
      renderInstitution(e, t) {
        let r = e.accountCount,
          i =
            r === 1
              ? D.default.financeAccountLinkingConfirmationOneAccount(r)
              : D.default.financeAccountLinkingConfirmationMultipleAccounts(r),
          a =
            r === 1
              ? D.default.financeAccountLinkingConfirmationInstitutionOneAccountAccessibilityLabel(
                  e.name,
                  r,
                )
              : D.default.financeAccountLinkingConfirmationInstitutionMultipleAccountsAccessibilityLabel(
                  e.name,
                  r,
                );
        (n.beginRender(m, e.id),
          n.setAttributeStyle(`style`, O.item),
          n.beginRender(h, void 0),
          n.setAttributeStyle(`style`, O.row),
          n.setAttributeString(
            `accessibilityId`,
            `finance-connected-institution-${e.id}`,
          ),
          n.setAttributeString(`accessibilityLabel`, a),
          n.beginComponent(te.FinanceInstitutionLogo, g, void 0, void 0),
          n.setViewModelProperty(`institutionId`, e.id),
          n.setViewModelProperty(`logo`, e.logo),
          n.endComponent(),
          n.beginRender(_, void 0),
          n.setAttributeStyle(`style`, O.institutionName),
          n.setAttributeString(`value`, e.name),
          n.endRender(),
          n.beginRender(v, void 0),
          n.setAttributeStyle(`style`, O.accountCount),
          n.setAttributeString(`value`, i),
          n.endRender(),
          n.endRender(),
          t &&
            (n.beginRender(y, void 0),
            n.setAttributeStyle(`style`, O.divider),
            n.endRender()),
          n.endRender());
      }
    };
    var O = {
      confirmation: new w.Style({
        alignItems: `center`,
        flexDirection: `column`,
        flexGrow: 1,
        flexShrink: 1,
        gap: x.OAISpacing.Two,
        minHeight: 0,
        paddingLeft: x.OAISpacing.Three,
        paddingRight: x.OAISpacing.Three,
        paddingTop: x.OAISpacing.Seven,
        width: `100%`,
      }),
      header: new w.Style({
        alignItems: `center`,
        flexDirection: `column`,
        gap: x.OAISpacing.Four,
        width: `100%`,
      }),
      successIcon: new w.Style({
        alignItems: `center`,
        backgroundColor: x.OAIColor.ThemeGreenDefault,
        borderRadius: x.OAIRadius.Pill,
        height: 48,
        justifyContent: `center`,
        width: 48,
      }),
      heading: new w.Style({
        alignItems: `center`,
        flexDirection: `column`,
        gap: x.OAISpacing.One,
        width: `100%`,
      }),
      title: new w.Style({
        color: x.OAIColor.TextPrimary,
        font: (0, T.systemSemiboldFont)(22),
        letterSpacing: -0.26,
        lineHeight: 28,
        textAlign: `center`,
        width: `100%`,
      }),
      detail: new w.Style({
        color: x.OAIColor.TextSecondary,
        font: (0, T.systemFont)(17),
        letterSpacing: -0.44,
        lineHeight: 24,
        numberOfLines: 2,
        textAlign: `center`,
        width: `100%`,
      }),
      scroll: new w.Style({
        flexGrow: 1,
        flexShrink: 1,
        height: 1,
        minHeight: 0,
        width: `100%`,
      }),
      list: new w.Style({ flexDirection: `column`, width: `100%` }),
      item: new w.Style({ flexDirection: `column`, width: `100%` }),
      row: new w.Style({
        alignItems: `center`,
        flexDirection: `row`,
        gap: x.OAISpacing.OneAndHalf,
        minHeight: 64,
        paddingLeft: x.OAISpacing.One,
        paddingRight: x.OAISpacing.One,
        width: `100%`,
      }),
      institutionName: new w.Style({
        color: x.OAIColor.TextPrimary,
        flexGrow: 1,
        flexShrink: 1,
        font: (0, T.systemSemiboldFont)(17),
        letterSpacing: -0.44,
        lineHeight: 24,
        numberOfLines: 1,
      }),
      accountCount: new w.Style({
        color: x.OAIColor.TextSecondary,
        flexShrink: 0,
        font: (0, T.systemFont)(17),
        letterSpacing: -0.44,
        lineHeight: 24,
        numberOfLines: 1,
        textAlign: `right`,
      }),
      divider: new w.Style({
        backgroundColor: x.OAIColor.BorderDefault,
        height: 0.5,
        width: `100%`,
      }),
      footer: new w.Style({
        flexDirection: `column`,
        flexShrink: 0,
        paddingTop: x.OAISpacing.One,
        width: `100%`,
      }),
    };
  }),
  vt = r((e, t) => {
    ((t.path = `foundation/src/uuid`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.v4 = void 0));
    function n() {
      return `xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g, (e) => {
        let t = (Math.random() * 16) | 0;
        return (e === `x` ? t : (t & 3) | 8).toString(16);
      });
    }
    e.v4 = n;
  }),
  yt = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceFunnel`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.sendFinanceFunnelEvent = e.financeFunnelStart = void 0));
    var n = I(),
      r = L().getValdiRuntime(),
      i = dt(),
      a = fe();
    function o() {
      return {
        flow_path: `first_party`,
        platform: a.Device.isWeb()
          ? a.Device.isDesktop()
            ? i.FinanceFunnelPlatform.DesktopWeb
            : i.FinanceFunnelPlatform.MobileWeb
          : a.Device.isAndroid()
            ? i.FinanceFunnelPlatform.Android
            : i.FinanceFunnelPlatform.IOS,
      };
    }
    e.financeFunnelStart = o;
    function s(e, t) {
      return n.__awaiter(this, void 0, void 0, function* () {
        try {
          yield e.recordFunnelEvent(t).result;
        } catch {
          r.isLoggingEnabled &&
            console.warn(`Finance funnel event delivery failed`);
        }
      });
    }
    e.sendFinanceFunnelEvent = s;
  }),
  bt = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceAccountLinkingFunnel`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceAccountLinkingFunnel = void 0));
    var n = dt(),
      r = vt(),
      i = yt();
    e.FinanceAccountLinkingFunnel = class {
      constructor(e) {
        ((this.api = e), (this.flowId = (0, r.v4)()));
      }
      start() {
        this.send(n.FinanceFunnelStep.FlowStarted, (0, i.financeFunnelStart)());
      }
      record(e) {
        this.send(e, void 0);
      }
      send(e, t) {
        (0, i.sendFinanceFunnelEvent)(
          this.api,
          Object.assign(
            {
              flow_type: `account`,
              flow_id: this.flowId,
              event_id: (0, r.v4)(),
              step: e,
            },
            t === void 0 ? {} : { start: t },
          ),
        );
      }
    };
  }),
  xt = r((e, t) => {
    t.exports = ue();
  }),
  St = r((e, t) => {
    ((t.path = `oai_metrics_service/src/ValdiMetricsReporting`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.recordHistogram =
        e.countMetric =
        e.installValdiMetricsService =
        e.ValdiMetricsReporter =
          void 0));
    var n = L().getValdiRuntime(),
      r = xt(),
      i = 256,
      a = class {
        constructor() {
          ((this.pendingMetrics = []),
            (this.didWarnAboutOverflow = !1),
            (this.didWarnAboutExporterFailure = !1));
        }
        install(e) {
          if (this.metricsService) return !1;
          this.metricsService = e;
          for (let e of this.pendingMetrics) this.emit(e);
          return ((this.pendingMetrics.length = 0), !0);
        }
        count(e, t, n) {
          this.enqueueOrEmit({
            kind: 0,
            metric: { name: e, value: t, tagsJson: u(n) },
          });
        }
        histogram(e, t, n) {
          this.enqueueOrEmit({
            kind: 1,
            metric: { name: e, value: t, tagsJson: u(n) },
          });
        }
        enqueueOrEmit(e) {
          if (this.metricsService) {
            this.emit(e);
            return;
          }
          if (this.pendingMetrics.length < i) {
            this.pendingMetrics.push(e);
            return;
          }
          this.didWarnAboutOverflow ||
            ((this.didWarnAboutOverflow = !0),
            n.isLoggingEnabled &&
              console.warn(
                `Valdi metrics startup queue is full; dropping samples after ${i} entries.`,
              ));
        }
        emit(e) {
          var t, r;
          try {
            e.kind === 0
              ? (t = this.metricsService) == null || t.count(e.metric)
              : (r = this.metricsService) == null || r.histogram(e.metric);
          } catch {
            this.didWarnAboutExporterFailure ||
              ((this.didWarnAboutExporterFailure = !0),
              n.isLoggingEnabled &&
                console.warn(`Valdi metrics exporter rejected a sample.`));
          }
        }
      };
    e.ValdiMetricsReporter = a;
    var o = new a();
    function s(e) {
      o.install(e) && (0, r.installValdiMetricsService)(e);
    }
    e.installValdiMetricsService = s;
    function c(e, t, n) {
      o.count(e, t, n);
    }
    e.countMetric = c;
    function l(e, t, n) {
      o.histogram(e, t, n);
    }
    e.recordHistogram = l;
    function u(e) {
      if (!e) return;
      let t = {};
      for (let n of Object.keys(e)) {
        let r = e[n];
        r !== void 0 && (t[n] = r);
      }
      return Object.keys(t).length === 0 ? void 0 : JSON.stringify(t);
    }
  }),
  Ct = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceAccountLinkingMetricsUtils`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.getFinanceAccountLinkingTabMetricName = void 0));
    var n = mt();
    function r(e) {
      switch (e) {
        case n.FinanceAccountLinkingTab.CreditScore:
          return `credit_score`;
        case n.FinanceAccountLinkingTab.ManualAccounts:
          return `manual_accounts`;
        default:
          return `accounts`;
      }
    }
    e.getFinanceAccountLinkingTabMetricName = r;
  }),
  wt = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceAccountLinkingMetrics`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceAccountLinkingMetrics = e.FinanceAccountLinkingCheckpoint =
        void 0));
    var n = St(),
      r = fe(),
      i = Ct(),
      a;
    ((function (e) {
      ((e.AppStarted = `app_started`),
        (e.InitialRender = `initial_render`),
        (e.PickerReady = `picker_ready`),
        (e.PickerLoadFailed = `picker_load_failed`),
        (e.InstitutionSelected = `institution_selected`),
        (e.PlaidLaunchRequested = `plaid_launch_requested`),
        (e.LinkCompleted = `link_completed`),
        (e.LinkFailed = `link_failed`),
        (e.PlaidExited = `plaid_exited`),
        (e.CreditRequested = `credit_requested`),
        (e.CreditDiscoveryUnavailable = `credit_discovery_unavailable`),
        (e.CreditNotConnected = `credit_not_connected`),
        (e.CreditPending = `credit_pending`),
        (e.CreditConnected = `credit_connected`),
        (e.CreditUnavailable = `credit_unavailable`),
        (e.CreditReadFailed = `credit_read_failed`),
        (e.CreditUpdateRequired = `credit_update_required`));
    })(a || (e.FinanceAccountLinkingCheckpoint = a = {})),
      (e.FinanceAccountLinkingMetrics = class {
        constructor(e) {
          ((this.initialTab = e),
            (this.checkpoints = new Set()),
            (this.platform = r.Device.isWeb()
              ? `web`
              : r.Device.getSystemType()));
        }
        record(e) {
          this.checkpoints.has(e) ||
            (this.checkpoints.add(e),
            (0, n.countMetric)(`finance.account_linking.checkpoint`, 1, {
              app_name: `chatgpt_finance_connections`,
              platform: this.platform,
              initial_tab: (0, i.getFinanceAccountLinkingTabMetricName)(
                this.initialTab,
              ),
              checkpoint: e,
            }));
        }
      }));
  }),
  Tt = n({ default: () => Et }),
  Et,
  Dt = t(() => {
    Et = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAAANlBMVEVHcEyAz2B9zGCAzGB9zGB9zGB+zGB+zWB9zGCAzGB9zWB9zGD///+W1n/2+/Sx4KDl9d/P7MXYYWHUAAAAC3RSTlMAEcBAsNCgd/BQYD5nlmwAAAGNSURBVFjD7ZjZcoMwDEXjBUyQ1///2dJS2jGxbAn00OnkPpLJGaQr2RKPx1v/TMo4qzVs0np2Rl2kuAlOmlY+y1hoyhoeRgMqTUcpC11ZYoDPBQZanhTODATNt8OihqcmIGpSMpwBSQND9maeCRl/AlNIFaiFC1raabLAVjNNBi7I3HXsp4Mvv1BKYfBKtBfK3vvUzZIiccrG8bF6dDbOkeLyX6qCW08gSpOF2ADpC5HlnVPqp3zPys7J3VIipCjsnBhOzx23Pb4TlPpngKYGVgbFrYnOx1GXEBPkQ+O3PiiElvMJmKDP0sth6PwYlGujE+J8A3RKdv3HEDuB9V2LFSljzjdAtmn2Tkq9BJ0L0gFK6jn/2iIGMFLqJuilaRVWyocKWqvDg+3wCmsN5B5x0CUFFLQSDv9fUsK7UFGuo4OUOZe2wY/7yLuz20dSybHwrmy5IUJsrJEbtMRGP7lhVG48lhvYxVaIjUSMjrCzCa1Zgouf3CoqtxwLruvYBwR39WOEcfP9Txpv/V19ABfMelLXXfqeAAAAAElFTkSuQmCC`;
  }),
  Ot = n({ default: () => kt }),
  kt,
  At = t(() => {
    kt = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAAAq1BMVEVHcEyem5mbm5ufn5+bm5ubm5ubm5uampqfn5+fn5+dnZ2bm5ubm5v5WVmtxVacnJyBy1/Iuk+VxVr4Z1T3WFj/YGCcnJz3WFh9zGD3WFh9zGD/p0CAz2BOTk74W1f/pkD/pkD/pkBQUFD4WFh+zWB9zGB+zGCMUVH/pUBNTU2bm5v/pkD3WFh9zGBNTU2+vr5wqltzeXGGhoapqalXWU6fdketU1NgZF/SkENlbrJ4AAAAKnRSTlMAQcAwoPCA0BAgYHCwKhCQmSDDw5UQ4PDW0vCWMou5X7ncQGBYvHj87+BVCB2EAAADDElEQVRYw+2X2XLiMBBFbYPNYoMhgyHsS8hMEmQSyAL//2VjLW5rF2R4mIfcqlQBwYfu2y2p5Xk/uolq/wyI0yB8oQqDNP4WsNlOSkalMGlfifHrKoWx6v4VmODFpuBCVM2OIajWBd6kfB5BFPu+3yz+4kjgR85wGvDdYSRXyU+H8N+GPag2eFzX17pWh2htTkWAMf9eC1DmVii/EpTR9JfT1XpXaL2aLvuQYZl+3cFhRvanhFFpDazISmKckIbjr3YaTRnKZ17GOp9ZNZokGi2GoLpCdVWfajxn+bQz6mlJ+63Bx8/14bDidKc7q6Y8if6ybNCQcNY7h1YkvVqo6XGfJobjzBY7p3pd6SFQA2qQjdEvF+cuf+S6IFAqRj4ZIOQi3eV53uN+n1srQ4jxASEXCXPyfFslF0gB4TbtjJCLRDn5pFvVCEJKyFu8ThcIOUiMw5JrCSuletdByEECTp73q5BYL8Xg0AI5SByHhuTzC4XsoQ0xID2J57CQSJ0S2uvQQwOkIZ0/C501nPw3fpps8SHX1TizMVJI54890cdZ4eT31dM+9GeoZEZIn3vQp8xhuVULLimb6kEB/dlzOiigLTicQp9HqkUIfVHA8XggL95kUA8aIIDYYqn4RNif0/trofcT9kkGPQrOeODWSAbhMAinIO0lnd4EtwWQzqHDK9NBJuH4BFDLCMIWHUvQUQZhy24CUiIye/RlS+3D4tHCZfYbJ6iaBIpNoCvKH9yqIW+2RCC2TOaMOvOKM99OZFBXcMa8jYw6nrd5ppjnjefNJsZthB6Sho0Ncwpt5oU25KVEkjc2muVQ3pAYR5BIkrdabvMf2DkiSd38dcfRuKMfDzlSvzoSm8oBWYY0zkwD6+xePSATcajBIWUjB6cYn+65IzuRpghpiLBxStJMN0RIY42dQ0mGsYZ2AFlw2WCQuS4s3R7lpMqgpZ3i3Ne6FyhSJQoPW1dw2DCaSuOxfti1XezYQG0Y2KOLQXVTDm3VOasC41Urui6i1Hxli7hmv8CjRH85+tGP/gf9BdU0e3c4ns5+AAAAAElFTkSuQmCC`;
  }),
  jt = n({ default: () => Mt }),
  Mt,
  Nt = t(() => {
    Mt = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABIBAMAAACnw650AAAAKlBMVEVHcExAYNs9Xdg8XNg8XNg8XNg9XNhgjf99ov88XNhFZ+FagfJPdetxl/vlvhQYAAAAB3RSTlMAGFbYjb/w2V8JCwAAAbVJREFUSMftlrtOw0AQRe3wkOgQj94oUNAFd3SQAsldoEtHQcMXbCD+gC0RcQxDoIYoogcUekCi9+ewD9s7u17bUKFImcaJfeS5s8ncGceZgXC326t1TGMfYOBVMxuMYdRhJQNpVFA7kMdJmeQmoPCt8t0j+XTyJa9nFqoRyGfflLzJT5FnK53HO6Uko8yjSJm7HuUQCW2U25VMQiVEwrG4McS6FsStkWAERPqSaiFIiJ5QqiBCPoV4lI1/f6Q6RMRRqHyLonQTEkUq6UtMDy1ChOnq5NAKwK0NegW4qoUu5tAcmmmohbvloaQROn+DWHPe2CDW6QfKeADuS5rT07zABmle4JwDJEWIWVmsW89HEbrUrMfZxQeFi7tG0DK2Faz7FEHcoBIT6gM+AVYeU/5kQkxSrBl+gPKhbJHm4+vs1T0d4l6+p5s9qF8Gua8xErhJv2AoBDObtPsRhsaG1Yv6+HB5VhC350FhmHHpMmGWzJCdv0pMoGz+DCxTcTObU9mMOrbN1yClUiYq3Rv47JyKS+zVbAWlyXigme+Xbw/NXzA55ddsNOyfBe263WitO9z65xXuB9DD47ho2t0BAAAAAElFTkSuQmCC`;
  }),
  Pt = r((t, n) => {
    var r = (globalThis.__valdiImageRegistry =
      globalThis.__valdiImageRegistry || {});
    ((r[`chatgpt_finance_connections/res`] = {
      checkmarkCircle: (Dt(), e(Tt)),
      gauge: (At(), e(Ot)),
      shield: (Nt(), e(jt)),
    }),
      (n.path = `chatgpt_finance_connections/res`),
      Object.defineProperty(t, "__esModule", { value: !0 }),
      (t.default = (0, ke().loadCatalog)(`chatgpt_finance_connections/res`)));
  }),
  Ft = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceCreditVerificationModels`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.CreditCopyAction = e.FinanceCreditVerificationState = void 0));
    var n;
    (function (e) {
      ((e[(e.Blocked = 0)] = `Blocked`),
        (e[(e.Available = 1)] = `Available`),
        (e[(e.Connected = 2)] = `Connected`),
        (e[(e.Preparing = 3)] = `Preparing`),
        (e[(e.UpdateRequired = 4)] = `UpdateRequired`),
        (e[(e.ReportFailed = 5)] = `ReportFailed`));
    })(n || (e.FinanceCreditVerificationState = n = {}));
    var r;
    (function (e) {
      ((e[(e.RetryVerification = 0)] = `RetryVerification`),
        (e[(e.ContinueVerification = 1)] = `ContinueVerification`),
        (e[(e.ContactExperian = 2)] = `ContactExperian`));
    })(r || (e.CreditCopyAction = r = {}));
  }),
  It = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceManualAccounts`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceManualAccounts = void 0));
    var n = B().jsx,
      r = n.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-manual-accounts`],
        `BNPHuV0RipHCVfVt`,
      ),
      i = n.makeNodePrototype(
        `scroll`,
        [`accessibilityId`, `finance-manual-account-categories`],
        `lvT42hO7WPIiGYm9`,
      ),
      a = n.makeComponentPrototype(void 0, `1nY2W1pOlsTaqaG5`),
      o = n.makeNodePrototype(
        `view`,
        [`accessibilityCategory`, `button`],
        `PViEFexl5hu3-6ZI`,
      ),
      s = n.makeNodePrototype(`view`, void 0, `jjJOwwgsLtRMQVu9`),
      c = n.makeNodePrototype(`image`, void 0, `3fK2aFgIGFxu0Xer`),
      l = n.makeNodePrototype(`label`, void 0, `ie3d7FaKhwNi6p6-`),
      u = n.makeNodePrototype(`layout`, void 0, `hJr_qH0TPcApbr_W`),
      d = n.makeNodePrototype(`image`, void 0, `gMA6x80FkHiMWMs7`),
      f = ge(),
      p = R(),
      m = me(),
      h = z(),
      g = Te(),
      _ = ht(),
      v = Ve(),
      y = [
        {
          accessibilityId: `cash`,
          icon: f.default.banknote,
          label: () => v.default.financeManualAccountsCategoryCash(),
          prompt: () => v.default.financeManualAccountsPromptCash(),
        },
        {
          accessibilityId: `investments`,
          icon: f.default.chartColumn,
          label: () => v.default.financeManualAccountsCategoryInvestments(),
          prompt: () => v.default.financeManualAccountsPromptInvestments(),
        },
        {
          accessibilityId: `real-estate`,
          icon: f.default.house,
          label: () => v.default.financeManualAccountsCategoryRealEstate(),
          prompt: () => v.default.financeManualAccountsPromptRealEstate(),
        },
        {
          accessibilityId: `vehicle`,
          icon: f.default.car,
          label: () => v.default.financeManualAccountsCategoryVehicle(),
          prompt: () => v.default.financeManualAccountsPromptVehicle(),
        },
        {
          accessibilityId: `other-assets`,
          icon: f.default.hash,
          label: () => v.default.financeManualAccountsCategoryOtherAssets(),
          prompt: () => v.default.financeManualAccountsPromptOtherAssets(),
        },
        {
          accessibilityId: `loans`,
          icon: f.default.notebookText,
          label: () => v.default.financeManualAccountsCategoryLoans(),
          prompt: () => v.default.financeManualAccountsPromptLoans(),
        },
        {
          accessibilityId: `other-debt`,
          icon: f.default.minus,
          label: () => v.default.financeManualAccountsCategoryOtherDebt(),
          prompt: () => v.default.financeManualAccountsPromptOtherDebt(),
        },
        {
          accessibilityId: `tax-records`,
          icon: f.default.calculator,
          label: () => v.default.financeManualAccountsCategoryTaxRecords(),
          prompt: void 0,
        },
        {
          accessibilityId: `insurance`,
          icon: f.default.shield,
          label: () => v.default.financeManualAccountsCategoryInsurance(),
          prompt: () => v.default.financeManualAccountsPromptInsurance(),
        },
      ];
    e.FinanceManualAccounts = class extends m.Component {
      onRender() {
        (n.beginRender(r, void 0),
          n.setAttributeStyle(`style`, b.container),
          n.beginRender(i, void 0),
          n.setAttributeStyle(`style`, _.financesListStyles.scroll),
          n.beginComponent(g.SafeArea, a, void 0, void 0),
          n.setViewModelProperty(`style`, _.financesListStyles.list),
          n.setViewModelProperty(`edges`, [g.SafeAreaEdge.Bottom]),
          n.setUnnamedSlot(() => {
            y.map((e) => this.renderCategory(e));
          }),
          n.endComponent(),
          n.endRender(),
          n.endRender());
      }
      renderCategory(e) {
        let t = e.prompt,
          r = t !== void 0,
          i = e.label();
        (n.beginRender(o, e.accessibilityId),
          n.setAttributeStyle(`style`, _.financesListStyles.row),
          n.setAttributeString(
            `accessibilityId`,
            `finance-manual-account-category-${e.accessibilityId}`,
          ),
          n.setAttributeString(`accessibilityLabel`, i),
          n.setAttribute(`accessibilityStateDisabled`, !r),
          n.setAttributeFunction(
            `onTap`,
            t === void 0
              ? void 0
              : () =>
                  this.viewModel.onManualAccountSelected(
                    e.accessibilityId,
                    t(),
                  ),
          ),
          n.setAttributeNumber(`opacity`, r ? void 0 : 0.5),
          n.beginRender(s, void 0),
          n.setAttributeStyle(`style`, b.iconContainer),
          n.beginRender(c, void 0),
          n.setAttributeStyle(`style`, _.financesListStyles.icon),
          n.setAttribute(`src`, e.icon),
          n.endRender(),
          n.endRender(),
          n.beginRender(l, void 0),
          n.setAttributeStyle(`style`, _.financesListStyles.title),
          n.setAttributeString(`value`, i),
          n.endRender(),
          n.beginRender(u, void 0),
          n.setAttributeStyle(`style`, _.financesListStyles.accessory),
          r &&
            (n.beginRender(d, void 0),
            n.setAttributeStyle(`style`, _.financesListStyles.chevron),
            n.setAttribute(`src`, f.default.chevronRightMd),
            n.endRender()),
          n.endRender(),
          n.endRender());
      }
    };
    var b = {
      iconContainer: _.financesListStyles.iconContainer.extend({
        accessibilityNavigation: `ignored`,
        backgroundColor: p.OAIColor.BgTertiary,
        borderWidth: 0,
      }),
      container: new h.Style({
        flexDirection: `column`,
        flexGrow: 1,
        flexShrink: 1,
        minHeight: 0,
        width: `100%`,
      }),
    };
  }),
  Lt = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceAccountLinkingPicker`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceAccountLinkingPicker = void 0));
    var n = L().getValdiRuntime(),
      r = B().jsx,
      i = r.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-account-linking-picker`],
        `ql4PNvvLbiNEt6SM`,
      ),
      a = r.makeNodePrototype(`view`, void 0, `g396Z80ayf9GzV-K`),
      o = r.makeNodePrototype(`view`, void 0, `G2tgkfsF4_VFxhWw`),
      s = r.makeNodePrototype(`view`, void 0, `YI864cremzCx12b-`),
      c = r.makeNodePrototype(`view`, void 0, `bTpRHHiFqfEb3VSq`),
      l = r.makeNodePrototype(`label`, void 0, `rhu3EnA5gg3HQfby`),
      u = r.makeNodePrototype(
        `view`,
        [
          `accessibilityCategory`,
          `button`,
          `accessibilityId`,
          `finance-account-linking-dismiss`,
        ],
        `RqEeO_OpThn2SUBe`,
      ),
      d = r.makeComponentPrototype([`size`, 20], `aOignIsfvOIkHUYl`),
      f = r.makeNodePrototype(
        `scroll`,
        [`horizontal`, !0, `accessibilityId`, `finance-account-linking-tabs`],
        `oipTaMd6Ernng97G`,
      ),
      p = r.makeNodePrototype(`view`, void 0, `8DOJXRa9m2V3uMlK`),
      m = r.makeNodePrototype(
        `view`,
        [`accessibilityCategory`, `radio`],
        `1n9HByg0j0tnRE9S`,
      ),
      h = r.makeNodePrototype(`label`, void 0, `zmujyIA1pC5uXpIZ`),
      g = r.makeNodePrototype(
        `view`,
        [
          `accessibilityCategory`,
          `input`,
          `accessibilityId`,
          `finance-institution-picker-search`,
        ],
        `F2JMwF4Ulp5dqe01`,
      ),
      _ = r.makeNodePrototype(`view`, void 0, `ilw3Iz-aIkl4gXk5`),
      v = r.makeComponentPrototype([`size`, 20], `br3JaufgxyMkqlEX`),
      y = r.makeNodePrototype(
        `textfield`,
        [`autocapitalization`, `none`, `returnKeyText`, `search`],
        `Xjb0B3tYwC1tZgLi`,
      ),
      b = r.makeNodePrototype(
        `view`,
        [
          `accessibilityCategory`,
          `button`,
          `accessibilityId`,
          `finance-institution-picker-clear-search`,
        ],
        `7KjG0QT-k2WWwyjS`,
      ),
      x = r.makeComponentPrototype([`size`, 14], `IJeNr8ct3XGGZfoG`),
      S = r.makeComponentPrototype(void 0, `lIUsZ9GgT7Dl2Zb3`),
      ee = r.makeComponentPrototype(void 0, `s0Pv9kkSzFUCtKwG`),
      C = r.makeComponentPrototype(
        [`accessibilityId`, `finance-institution-picker-loading`],
        `8epqhWOSzzaiiHvV`,
      ),
      w = r.makeComponentPrototype(void 0, `sFWCojT39LVWQSax`),
      T = r.makeComponentPrototype(
        [`accessibilityId`, `finance-institution-picker-error`],
        `X8dYQkGQkO8-WLDT`,
      ),
      E = r.makeNodePrototype(`label`, void 0, `AdkBA3sEdDwFdM1V`),
      te = r.makeNodePrototype(`label`, void 0, `FbatesxpvXLk6xYe`),
      D = r.makeNodePrototype(
        `view`,
        [
          `accessibilityCategory`,
          `button`,
          `accessibilityId`,
          `finance-institution-picker-retry`,
        ],
        `aSQcySNbWyPIEQsT`,
      ),
      O = r.makeNodePrototype(`label`, void 0, `F_y6SEBwS7dbF4Lr`),
      ne = r.makeComponentPrototype(
        [`accessibilityId`, `finance-institution-picker-empty`],
        `paMOMf5G8XTjp1rn`,
      ),
      re = r.makeNodePrototype(`label`, void 0, `w0nAdoE0kY7OqaH_`),
      ie = r.makeNodePrototype(`label`, void 0, `osMnqRcAeyFpCQj4`),
      k = r.makeComponentPrototype(
        [`accessibilityId`, `finance-account-linking-future-tab`],
        `vyXIJvj2a7Hre31D`,
      ),
      A = r.makeNodePrototype(`label`, void 0, `6na9zYhoAoh9BZFq`),
      j = r.makeNodePrototype(
        `scroll`,
        [`accessibilityId`, `finance-institution-picker-scroll`],
        `F9C2UDvzfP6A9cQu`,
      ),
      ae = r.makeComponentPrototype(
        [`accessibilityId`, `finance-institution-picker-list`],
        `Rj7tZweiL4HMXYJ7`,
      ),
      M = r.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-institution-picker-loading-more`],
        `Zh1jvvSQzYmkSq5T`,
      ),
      oe = r.makeComponentPrototype(void 0, `BrN3sH82-rJKghKf`),
      N = r.makeNodePrototype(
        `view`,
        [`accessibilityCategory`, `button`],
        `CCHcvDe1TICtTms4`,
      ),
      P = r.makeComponentPrototype(void 0, `fbXNhQQulez_QYef`),
      F = r.makeNodePrototype(`label`, void 0, `9e-fEARc8YVLjL8C`),
      se = r.makeNodePrototype(`layout`, void 0, `mNDpTeY0C_T-V6sW`),
      ce = r.makeComponentPrototype(void 0, `00ey2xM2yRrvc396`),
      le = r.makeNodePrototype(`image`, void 0, `WKIHQ71nGvW0Ay51`),
      I = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-update-required`],
        `psK8H3X8Dy7uRwH2`,
      ),
      ue = r.makeNodePrototype(`label`, void 0, `gn86nAj837LmYfsZ`),
      de = r.makeNodePrototype(`label`, void 0, `NFgw-I34TwnT_tD4`),
      be = r.makeNodePrototype(`layout`, void 0, `c12RYUMM2USZyaRe`),
      Se = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-update-app`],
        `bFceKLpQiPkvOCwT`,
      ),
      we = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-verification`],
        `MBJif5N3n68foHBq`,
      ),
      De = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-status-loading`],
        `x1da5wkhcvX76SDC`,
      ),
      ke = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-verification`],
        `u95loDpSSmPOk4SW`,
      ),
      je = r.makeNodePrototype(`label`, void 0, `athqQ7FiXAjNhvd8`),
      Me = r.makeNodePrototype(
        `label`,
        [`accessibilityId`, `finance-credit-status-error`],
        `lxyEBKPkhuexlZL2`,
      ),
      Ne = r.makeNodePrototype(`view`, void 0, `TlD3FUNg9JveGl3E`),
      Pe = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-status-retry`],
        `rx3GIpcXH3PRz4wZ`,
      ),
      Fe = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-verification`],
        `w8iJYRGSiF3TThGP`,
      ),
      Ie = r.makeNodePrototype(`label`, void 0, `gcAnV5ZhnvV1i7Qx`),
      Le = r.makeNodePrototype(`label`, void 0, `00I58CAAeBmsrUQH`),
      Re = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-verification`],
        `8AthFKYoZTXqrUsH`,
      ),
      Be = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-report-progress`],
        `TKzU8bbIrcdyjs1A`,
      ),
      He = r.makeNodePrototype(`label`, void 0, `KHK9vFc-NrsOoJaY`),
      Ge = r.makeNodePrototype(`label`, void 0, `XaGqqhB3hKLw7BXY`),
      Ke = r.makeNodePrototype(`view`, void 0, `aTuEjEdbC7SddTxm`),
      qe = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-report-check-again`],
        `2vMPzWjMS4tbOIz1`,
      ),
      Je = r.makeNodePrototype(
        `scroll`,
        [`accessibilityId`, `finance-credit-verification`],
        `diQjmx0Tuhde26tN`,
      ),
      Ye = r.makeComponentPrototype(void 0, `hBH2Ez3jOaGHmBym`),
      Xe = r.makeNodePrototype(`view`, void 0, `4o-6l7GcKGCtwUAU`),
      Ze = r.makeNodePrototype(`view`, void 0, `OzPCAYhTxQdkNOGk`),
      Qe = r.makeNodePrototype(`image`, void 0, `6HdTAecOA_5bsuC1`),
      $e = r.makeNodePrototype(`view`, void 0, `LFnaFYUU0A-b0AU5`),
      et = r.makeNodePrototype(`label`, void 0, `i5PqjI0taTWxEs2g`),
      tt = r.makeNodePrototype(`view`, void 0, `QgY8azTu5V5TtJ1z`),
      nt = r.makeComponentPrototype(void 0, `YeldlmYBwz0UXX0b`),
      rt = r.makeComponentPrototype(void 0, `vWW2UDP6g4XK-NxQ`),
      it = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-verification-start`],
        `qorgNf41CZ9-KOLD`,
      ),
      at = r.makeNodePrototype(`view`, void 0, `A5wXde7JF6SrKS2y`),
      ot = r.makeNodePrototype(`label`, void 0, `8ayJJxZvKH-kPptz`),
      st = r.makeComponentPrototype(
        [`accessibilityCategory`, `link`],
        `3HRvKWMyYG4Pt0j-`,
      ),
      ct = r.makeNodePrototype(`label`, void 0, `Z_9-XSkrJamBBOv5`),
      V = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-verification`],
        `y7Uq7U4cAkliZ5WH`,
      ),
      H = r.makeNodePrototype(`label`, void 0, `dHXy5eOtX71qlZmn`),
      lt = r.makeNodePrototype(`label`, void 0, `Z9RNpos_QnCRXn_t`),
      ut = r.makeNodePrototype(`view`, void 0, `T1pOssPKlTEcFoMw`),
      dt = r.makeComponentPrototype(void 0, `9vhJc1nJqLpBVG4l`),
      ft = r.makeNodePrototype(`view`, void 0, `Sr00V94u4acu5ejX`),
      pt = r.makeNodePrototype(`image`, void 0, `_shFa15zijrA2v3l`),
      mt = r.makeNodePrototype(`view`, void 0, `5qc75Tf54D0hMLuo`),
      _t = r.makeNodePrototype(`label`, void 0, `iSkksPahj5ck_sHY`),
      vt = r.makeNodePrototype(`label`, void 0, `Uf3S1rkbyDpEDgVo`),
      yt = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-verification`],
        `DhMFRD021DBv3k-2`,
      ),
      bt = r.makeNodePrototype(`view`, void 0, `UqDk-WELd9mbkiJF`),
      xt = r.makeNodePrototype(`view`, void 0, `sD5dpdlTYvCTSs7Y`),
      St = r.makeComponentPrototype(void 0, `9XI7SaxeOCzXab9p`),
      Ct = r.makeNodePrototype(`view`, void 0, `M-I6Qu3GON7Xq8Et`),
      wt = r.makeNodePrototype(`label`, void 0, `nDucDzmLq2lXKAf2`),
      Tt = r.makeNodePrototype(
        `label`,
        [`accessibilityId`, `finance-credit-verification-score`],
        `ujH3MdeW9QE0L_yD`,
      ),
      Et = r.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-credit-verification-connected`],
        `k9WzBD03UWui1u2N`,
      ),
      Dt = r.makeNodePrototype(`image`, void 0, `wKSMWJ7bBUA8XqwU`),
      Ot = r.makeNodePrototype(`view`, void 0, `0iDN3NSJuJaUkRAA`),
      kt = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-score-chat`],
        `GISC9aI39wW03joD`,
      ),
      At = ze(),
      jt = We(),
      Mt = Pt(),
      Nt = ge(),
      Lt = pe(),
      U = Ae(),
      W = R(),
      Rt = he(),
      G = Ce(),
      zt = Ue(),
      Bt = Ee(),
      Vt = ye(),
      K = me(),
      q = fe(),
      Ht = _e(),
      J = z(),
      Ut = Oe(),
      Wt = xe(),
      Gt = ve(),
      Y = Te(),
      X = ht(),
      Z = Ft(),
      Kt = gt(),
      qt = It(),
      Q = Ve();
    e.FinanceAccountLinkingPicker = class extends K.StatefulComponent {
      constructor() {
        (super(...arguments),
          (this.state = { isSearchFocused: !1 }),
          (this.institutionsScrollRef = new Ht.ElementRef()),
          (this.searchInputRef = new Ht.ElementRef()),
          (this.institutionScrollContentHeight = 0),
          (this.updateInstitutionScrollContentSize = (e) => {
            this.institutionScrollContentHeight = e.height;
          }),
          (this.loadMoreInstitutionsNearBottom = (e) => {
            var t, n;
            let r = this.institutionsScrollRef.single()?.frame.height ?? 0;
            r <= 0 ||
              this.institutionScrollContentHeight <= 0 ||
              Math.max(0, e.y) + r <
                this.institutionScrollContentHeight - W.OAISpacing.Ten ||
              (n = (t = this.viewModel).onLoadMoreInstitutions) == null ||
              n.call(t);
          }),
          (this.updateSearchInput = (e) => {
            this.viewModel.onQueryChange(e.text);
          }),
          (this.focusSearch = () => {
            (q.Device.isWeb() && this.setWebSearchInputOutline(`none`),
              this.setState({ isSearchFocused: !0 }));
          }),
          (this.blurSearch = () => {
            (q.Device.isWeb() && this.setWebSearchInputOutline(``),
              this.setState({ isSearchFocused: !1 }));
          }),
          (this.submitSearchInput = (e) => {
            this.viewModel.onQueryChange(e.text);
          }),
          (this.clearSearch = () => {
            this.viewModel.onQueryChange(``);
          }));
      }
      onRender() {
        let e = this.viewModel.tabOptions.length > 0,
          t = this.viewModel.selectedTab === this.viewModel.accountsTab;
        (r.beginRender(i, void 0),
          r.setAttributeStyle(`style`, $.picker),
          this.renderHeader(),
          r.beginRender(a, void 0),
          r.setAttributeStyle(`style`, $.content),
          (e || t) &&
            (r.beginRender(o, void 0),
            r.setAttributeStyle(`style`, $.controls),
            e && this.renderTabs(),
            t && this.renderSearch(),
            r.endRender()),
          this.renderBody(),
          r.endRender(),
          r.endRender());
      }
      renderHeader() {
        (r.beginRender(s, void 0),
          r.setAttributeStyle(`style`, $.header),
          r.beginRender(c, void 0),
          r.setAttributeStyle(`style`, $.headerSpacer),
          r.endRender(),
          r.beginRender(l, void 0),
          r.setAttributeStyle(`style`, $.headerTitle),
          r.setAttributeString(`value`, Q.default.financeAccountLinkingTitle()),
          r.endRender(),
          r.beginRender(u, void 0),
          r.setAttributeStyle(`style`, $.dismissButton),
          r.setAttributeString(
            `accessibilityLabel`,
            Q.default.financeAccountLinkingCloseAccessibilityLabel(),
          ),
          r.setAttributeFunction(`onTap`, this.viewModel.onDismiss),
          r.beginComponent(Bt.Icon, d, void 0, void 0),
          r.setViewModelProperty(`src`, Nt.default.crossedLg),
          r.setViewModelProperty(`color`, W.OAIColor.IconSecondary),
          r.endComponent(),
          r.endRender(),
          r.endRender());
      }
      renderTabs() {
        (r.beginRender(f, void 0),
          r.setAttributeStyle(`style`, $.tabsScroll),
          r.setAttributeString(
            `accessibilityLabel`,
            Q.default.financeAccountLinkingConnectionTypesAccessibilityLabel(),
          ),
          r.beginRender(p, void 0),
          r.setAttributeStyle(`style`, $.tabs),
          this.viewModel.tabOptions.map((e) => this.renderTab(e)),
          r.endRender(),
          r.endRender());
      }
      renderTab(e) {
        let t = this.viewModel.selectedTab === e.value;
        (r.beginRender(m, e.value),
          r.setAttributeStyle(`style`, $.tab),
          r.setAttributeString(
            `accessibilityId`,
            `finance-account-linking-tab-${e.value}`,
          ),
          r.setAttribute(`accessibilityStateSelected`, t),
          r.setAttributeString(
            `backgroundColor`,
            t ? W.OAIColor.BgTertiary : void 0,
          ),
          r.setAttributeFunction(`onTap`, () =>
            this.viewModel.onTabSelected(e.value),
          ),
          r.beginRender(h, void 0),
          r.setAttributeStyle(`style`, $.tabLabel),
          r.setAttributeString(
            `color`,
            t ? W.OAIColor.TextPrimary : W.OAIColor.TextSecondary,
          ),
          r.setAttributeString(`value`, e.label),
          r.endRender(),
          r.endRender());
      }
      renderSearch() {
        (r.beginRender(g, void 0),
          r.setAttributeStyle(`style`, $.searchControl),
          r.setAttributeString(
            `accessibilityLabel`,
            Q.default.financeAccountLinkingSearchAccessibilityLabel(),
          ),
          r.setAttributeString(
            `borderColor`,
            this.state.isSearchFocused
              ? W.OAIColor.InteractiveBorderFocus
              : W.OAIColor.BorderDefault,
          ),
          r.beginRender(_, void 0),
          r.setAttributeStyle(`style`, $.searchIcon),
          r.beginComponent(Bt.Icon, v, void 0, void 0),
          r.setViewModelProperty(`src`, Nt.default.search),
          r.setViewModelProperty(`color`, W.OAIColor.IconTertiary),
          r.endComponent(),
          r.endRender(),
          r.beginRender(y, void 0),
          r.setAttributeRef(this.searchInputRef),
          r.setAttributeStyle(`style`, $.searchInput),
          r.setAttributeString(
            `autocorrection`,
            q.Device.isWeb() ? void 0 : `none`,
          ),
          r.setAttributeFunction(`onChange`, this.updateSearchInput),
          r.setAttributeFunction(`onEditBegin`, this.focusSearch),
          r.setAttributeFunction(`onEditEnd`, this.blurSearch),
          r.setAttributeFunction(`onReturn`, this.submitSearchInput),
          r.setAttributeString(
            `placeholder`,
            Q.default.financeAccountLinkingSearchPlaceholder(),
          ),
          r.setAttributeString(`value`, this.viewModel.query),
          r.endRender(),
          this.viewModel.query.length > 0 &&
            (r.beginRender(b, void 0),
            r.setAttributeStyle(`style`, $.searchClearButton),
            r.setAttributeString(
              `accessibilityLabel`,
              Q.default.financeAccountLinkingClearSearchAccessibilityLabel(),
            ),
            r.setAttributeFunction(`onTap`, this.clearSearch),
            r.beginComponent(Bt.Icon, x, void 0, void 0),
            r.setViewModelProperty(`src`, Nt.default.x),
            r.setViewModelProperty(`color`, W.OAIColor.IconSecondary),
            r.endComponent(),
            r.endRender()),
          r.endRender());
      }
      renderBody() {
        let e = this.viewModel.onManualAccountSelected;
        if (
          this.viewModel.selectedTab === this.viewModel.manualAccountsTab &&
          e !== void 0
        ) {
          (r.beginComponent(qt.FinanceManualAccounts, S, void 0, void 0),
            r.setViewModelProperty(`onManualAccountSelected`, e),
            r.endComponent());
          return;
        }
        if (this.viewModel.selectedTab === this.viewModel.creditScoreTab) {
          (r.beginComponent(Jt, ee, void 0, void 0),
            r.setViewModelProperty(
              `isOpeningAccountChat`,
              this.viewModel.isOpeningAccountChat,
            ),
            r.setViewModelProperty(
              `onCreditScoreChat`,
              this.viewModel.onCreditScoreChat,
            ),
            r.setViewModelProperty(`creditScore`, this.viewModel.creditScore),
            r.setViewModelProperty(`creditCopy`, this.viewModel.creditCopy),
            r.setViewModelProperty(
              `creditVerificationState`,
              this.viewModel.creditVerificationState,
            ),
            r.setViewModelProperty(
              `hasCreditStatusLoadError`,
              this.viewModel.hasCreditStatusLoadError,
            ),
            r.setViewModelProperty(
              `hasReachedCreditStatusPollLimit`,
              this.viewModel.hasReachedCreditStatusPollLimit,
            ),
            r.setViewModelProperty(
              `isLoadingCreditStatus`,
              this.viewModel.isLoadingCreditStatus,
            ),
            r.setViewModelProperty(
              `isVerifying`,
              this.viewModel.isVerifyingCredit === !0,
            ),
            r.setViewModelProperty(
              `onLearnMore`,
              this.viewModel.onCreditLearnMore,
            ),
            r.setViewModelProperty(
              `onContactExperian`,
              this.viewModel.onCreditSupport,
            ),
            r.setViewModelProperty(
              `onRetryCreditStatus`,
              this.viewModel.onRetryCreditStatus,
            ),
            r.setViewModelProperty(
              `onStart`,
              this.viewModel.onCreditVerification,
            ),
            r.endComponent());
          return;
        }
        if (this.viewModel.selectedTab !== this.viewModel.accountsTab) {
          this.renderFutureTab();
          return;
        }
        if (this.viewModel.isLoadingInstitutions === !0) {
          this.renderLoading();
          return;
        }
        if (this.viewModel.hasInstitutionLoadError === !0) {
          this.renderError();
          return;
        }
        if (this.viewModel.institutions.length === 0) {
          this.renderEmpty();
          return;
        }
        this.renderInstitutions();
      }
      renderLoading() {
        let e =
          Q.default.financeAccountLinkingLoadingInstitutionsAccessibilityLabel();
        (r.beginComponent(Y.SafeArea, C, void 0, void 0),
          r.setViewModelProperty(`edges`, [Y.SafeAreaEdge.Bottom]),
          r.setViewModelProperty(`style`, $.messageContainer),
          r.setViewModelProperty(`accessibilityLabel`, e),
          r.setUnnamedSlot(() => {
            (r.beginComponent(Rt.ActivityIndicator, w, void 0, void 0),
              r.setViewModelProperty(`accessibilityLabel`, e),
              r.endComponent());
          }),
          r.endComponent());
      }
      renderError() {
        (r.beginComponent(Y.SafeArea, T, void 0, void 0),
          r.setViewModelProperty(`edges`, [Y.SafeAreaEdge.Bottom]),
          r.setViewModelProperty(`style`, $.messageContainer),
          r.setViewModelProperty(
            `accessibilityLabel`,
            Q.default.financeAccountLinkingInstitutionLoadErrorAccessibilityLabel(),
          ),
          r.setUnnamedSlot(() => {
            (r.beginRender(E, void 0),
              r.setAttributeStyle(`style`, $.messageTitle),
              r.setAttributeString(
                `value`,
                Q.default.financeAccountLinkingInstitutionLoadErrorTitle(),
              ),
              r.endRender(),
              r.beginRender(te, void 0),
              r.setAttributeStyle(`style`, $.messageDetail),
              r.setAttributeString(
                `value`,
                Q.default.financeAccountLinkingInstitutionLoadErrorDetail(),
              ),
              r.endRender(),
              this.viewModel.onRetryInstitutionLoad !== void 0 &&
                (r.beginRender(D, void 0),
                r.setAttributeStyle(`style`, $.retryButton),
                r.setAttributeString(
                  `accessibilityLabel`,
                  Q.default.financeAccountLinkingInstitutionLoadRetryAccessibilityLabel(),
                ),
                r.setAttributeFunction(
                  `onTap`,
                  this.viewModel.onRetryInstitutionLoad,
                ),
                r.beginRender(O, void 0),
                r.setAttributeStyle(`style`, $.retryLabel),
                r.setAttributeString(
                  `value`,
                  Q.default.financeAccountLinkingInstitutionLoadRetry(),
                ),
                r.endRender(),
                r.endRender()));
          }),
          r.endComponent());
      }
      renderEmpty() {
        let e = this.viewModel.query.trim(),
          t = e.length === 0;
        (r.beginComponent(Y.SafeArea, ne, void 0, void 0),
          r.setViewModelProperty(`edges`, [Y.SafeAreaEdge.Bottom]),
          r.setViewModelProperty(`style`, $.messageContainer),
          r.setViewModelProperty(
            `accessibilityLabel`,
            t
              ? Q.default.financeAccountLinkingEmptyInstitutionsAccessibilityLabel()
              : Q.default.financeAccountLinkingNoSearchResultsAccessibilityLabel(
                  e,
                ),
          ),
          r.setUnnamedSlot(() => {
            (r.beginRender(re, void 0),
              r.setAttributeStyle(`style`, $.messageTitle),
              r.setAttributeString(
                `value`,
                t
                  ? Q.default.financeAccountLinkingEmptyInstitutionsTitle()
                  : Q.default.financeAccountLinkingNoSearchResultsTitle(),
              ),
              r.endRender(),
              r.beginRender(ie, void 0),
              r.setAttributeStyle(`style`, $.messageDetail),
              r.setAttributeString(
                `value`,
                t
                  ? Q.default.financeAccountLinkingEmptyInstitutionsDetail()
                  : Q.default.financeAccountLinkingNoSearchResultsDetail(e),
              ),
              r.endRender());
          }),
          r.endComponent());
      }
      renderFutureTab() {
        let e =
          this.viewModel.tabOptions.find(
            (e) => e.value === this.viewModel.selectedTab,
          )?.label ??
          (this.viewModel.selectedTab === this.viewModel.creditScoreTab
            ? Q.default.financeAccountLinkingTabCreditScore()
            : void 0);
        e !== void 0 &&
          (r.beginComponent(Y.SafeArea, k, void 0, void 0),
          r.setViewModelProperty(`edges`, [Y.SafeAreaEdge.Bottom]),
          r.setViewModelProperty(`style`, $.messageContainer),
          r.setViewModelProperty(
            `accessibilityLabel`,
            Q.default.financeAccountLinkingComingSoonAccessibilityLabel(e),
          ),
          r.setUnnamedSlot(() => {
            (r.beginRender(A, void 0),
              r.setAttributeStyle(`style`, $.messageTitle),
              r.setAttributeString(
                `value`,
                Q.default.financeAccountLinkingComingSoonTitle(e),
              ),
              r.endRender());
          }),
          r.endComponent());
      }
      renderInstitutions() {
        let e =
            this.viewModel.query.trim().length > 0
              ? this.loadMoreInstitutionsNearBottom
              : void 0,
          t =
            Q.default.financeAccountLinkingLoadingMoreInstitutionsAccessibilityLabel();
        (r.beginRender(j, void 0),
          r.setAttributeRef(this.institutionsScrollRef),
          r.setAttributeStyle(`style`, X.financesListStyles.scroll),
          r.setAttributeFunction(
            `onContentSizeChange`,
            this.updateInstitutionScrollContentSize,
          ),
          r.setAttributeFunction(`onScroll`, e),
          r.beginComponent(Y.SafeArea, ae, void 0, void 0),
          r.setViewModelProperty(`style`, X.financesListStyles.list),
          r.setViewModelProperty(`edges`, [Y.SafeAreaEdge.Bottom]),
          r.setUnnamedSlot(() => {
            (this.viewModel.institutions.map((e) => this.renderInstitution(e)),
              this.viewModel.isLoadingMoreInstitutions === !0 &&
                (r.beginRender(M, void 0),
                r.setAttributeStyle(`style`, $.loadingMore),
                r.setAttributeString(`accessibilityLabel`, t),
                r.beginComponent(Rt.ActivityIndicator, oe, void 0, void 0),
                r.setViewModelProperty(`accessibilityLabel`, t),
                r.endComponent(),
                r.endRender()));
          }),
          r.endComponent(),
          r.endRender());
      }
      renderInstitution(e) {
        (r.beginRender(N, e.id),
          r.setAttributeStyle(`style`, X.financesListStyles.row),
          r.setAttributeString(
            `accessibilityId`,
            `finance-institution-${e.id}`,
          ),
          r.setAttributeString(`accessibilityLabel`, e.name),
          r.setAttributeFunction(`onTap`, () =>
            this.viewModel.onInstitutionSelected(e.id),
          ),
          r.beginComponent(Kt.FinanceInstitutionLogo, P, void 0, void 0),
          r.setViewModelProperty(`institutionId`, e.id),
          r.setViewModelProperty(`logo`, e.logo),
          r.endComponent(),
          r.beginRender(F, void 0),
          r.setAttributeStyle(`style`, X.financesListStyles.title),
          r.setAttributeString(`value`, e.name),
          r.endRender(),
          this.renderInstitutionAccessory(e),
          r.endRender());
      }
      renderInstitutionAccessory(e) {
        (r.beginRender(se, void 0),
          r.setAttributeStyle(`style`, X.financesListStyles.accessory),
          this.viewModel.connectingInstitutionId === e.id
            ? (r.beginComponent(Rt.ActivityIndicator, ce, void 0, void 0),
              r.setViewModelProperty(
                `accessibilityId`,
                `finance-institution-${e.id}-loading`,
              ),
              r.setViewModelProperty(
                `accessibilityLabel`,
                Q.default.financeAccountLinkingConnectingInstitutionAccessibilityLabel(
                  e.name,
                ),
              ),
              r.endComponent())
            : (r.beginRender(le, void 0),
              r.setAttributeStyle(`style`, X.financesListStyles.chevron),
              r.setAttribute(`src`, Nt.default.chevronRightMd),
              r.endRender()),
          r.endRender());
      }
      setWebSearchInputOutline(e) {
        let t = this.searchInputRef.single()?.getNativeNode();
        t !== void 0 && (t.style.outline = e);
      }
    };
    var Jt = class extends K.Component {
      constructor() {
        (super(...arguments),
          (this.openAppUpdate = () => {
            try {
              Gt.platformBrowser.openURL(`https://chatgpt.com/update-app`);
            } catch {
              n.isLoggingEnabled &&
                console.warn(`Could not open the ChatGPT app update page`);
            }
          }));
      }
      onRender() {
        let e = this.viewModel.creditVerificationState;
        if (e === Z.FinanceCreditVerificationState.UpdateRequired) {
          (r.beginComponent(Y.SafeArea, I, void 0, void 0),
            r.setViewModelProperty(`edges`, [Y.SafeAreaEdge.Bottom]),
            r.setViewModelProperty(`style`, $.creditContainer),
            r.setUnnamedSlot(() => {
              (r.beginRender(ue, void 0),
                r.setAttributeStyle(`style`, $.creditTitle),
                r.setAttributeString(
                  `value`,
                  Q.default.financeAccountLinkingCreditUpdateTitle(),
                ),
                r.endRender(),
                r.beginRender(de, void 0),
                r.setAttributeStyle(`style`, $.creditDetail),
                r.setAttributeString(
                  `value`,
                  Q.default.financeAccountLinkingCreditUpdateDescription(),
                ),
                r.endRender(),
                r.beginRender(be, void 0),
                r.setAttributeStyle(`style`, $.creditAction),
                r.beginComponent(G.Button, Se, void 0, void 0),
                r.setViewModelProperty(`style`, $.creditStart),
                r.setViewModelProperty(
                  `label`,
                  Q.default.financeAccountLinkingCreditUpdateAction(),
                ),
                r.setViewModelProperty(`onPress`, this.openAppUpdate),
                r.endComponent(),
                r.endRender());
            }),
            r.endComponent());
          return;
        }
        if (this.viewModel.isLoadingCreditStatus) {
          (r.beginComponent(Y.SafeArea, we, void 0, void 0),
            r.setViewModelProperty(`edges`, [Y.SafeAreaEdge.Bottom]),
            r.setViewModelProperty(`style`, $.creditContainer),
            r.setUnnamedSlot(() => {
              (r.beginComponent(Rt.ActivityIndicator, De, void 0, void 0),
                r.setViewModelProperty(
                  `accessibilityLabel`,
                  Q.default.financeAccountLinkingCreditStatusLoading(),
                ),
                r.endComponent());
            }),
            r.endComponent());
          return;
        }
        let t = this.viewModel.hasCreditStatusLoadError;
        if (t) {
          let e = Q.default.financeAccountLinkingCreditStatusLoadError();
          (r.beginComponent(Y.SafeArea, ke, void 0, void 0),
            r.setViewModelProperty(`edges`, [Y.SafeAreaEdge.Bottom]),
            r.setViewModelProperty(`style`, $.creditContainer),
            r.setUnnamedSlot(() => {
              (r.beginRender(je, void 0),
                r.setAttributeStyle(`style`, $.creditTitle),
                r.setAttributeString(
                  `value`,
                  Q.default.financeAccountLinkingCreditScoreTitle(),
                ),
                r.endRender(),
                r.beginRender(Me, void 0),
                r.setAttributeStyle(`style`, $.creditDetail),
                r.setAttributeString(`accessibilityLabel`, e),
                r.setAttribute(`accessibilityStateLiveRegion`, t),
                r.setAttributeString(`value`, e),
                r.endRender(),
                r.beginRender(Ne, void 0),
                r.setAttributeStyle(`style`, $.creditAction),
                r.beginComponent(G.Button, Pe, void 0, void 0),
                r.setViewModelProperty(`style`, $.creditStart),
                r.setViewModelProperty(
                  `accessibilityLabel`,
                  Q.default.financeAccountLinkingCreditStatusRetryAccessibilityLabel(),
                ),
                r.setViewModelProperty(
                  `label`,
                  Q.default.financeAccountLinkingCreditStatusRetry(),
                ),
                r.setViewModelProperty(
                  `onPress`,
                  this.viewModel.onRetryCreditStatus,
                ),
                r.endComponent(),
                r.endRender());
            }),
            r.endComponent());
          return;
        }
        if (e === Z.FinanceCreditVerificationState.Preparing) {
          this.renderPreparingCredit();
          return;
        }
        if (e === Z.FinanceCreditVerificationState.Connected) {
          this.renderConnectedCredit();
          return;
        }
        if (e === Z.FinanceCreditVerificationState.Available) {
          this.renderAvailableCredit();
          return;
        }
        let n = e === Z.FinanceCreditVerificationState.ReportFailed,
          i = Q.default.financeAccountLinkingCreditScoreTitle(),
          a = n
            ? Q.default.financeAccountLinkingCreditReportFailed()
            : Q.default.financeAccountLinkingCreditScoreUnavailable();
        (r.beginComponent(Y.SafeArea, Fe, void 0, void 0),
          r.setViewModelProperty(`edges`, [Y.SafeAreaEdge.Bottom]),
          r.setViewModelProperty(`style`, $.creditContainer),
          r.setUnnamedSlot(() => {
            (r.beginRender(Ie, void 0),
              r.setAttributeStyle(`style`, $.creditTitle),
              r.setAttributeString(`accessibilityLabel`, i),
              r.setAttributeString(`value`, i),
              r.endRender(),
              r.beginRender(Le, void 0),
              r.setAttributeStyle(`style`, $.creditDetail),
              r.setAttributeString(
                `accessibilityId`,
                n
                  ? `finance-credit-report-failed`
                  : `finance-credit-verification-blocked`,
              ),
              r.setAttributeString(`accessibilityLabel`, a),
              r.setAttribute(`accessibilityStateLiveRegion`, !0),
              r.setAttributeString(`value`, a),
              r.endRender());
          }),
          r.endComponent());
      }
      renderPreparingCredit() {
        let e = Q.default.financeAccountLinkingCreditReportPreparing();
        (r.beginComponent(Y.SafeArea, Re, void 0, void 0),
          r.setViewModelProperty(`edges`, [Y.SafeAreaEdge.Bottom]),
          r.setViewModelProperty(`style`, $.creditContainer),
          r.setUnnamedSlot(() => {
            (!this.viewModel.hasReachedCreditStatusPollLimit &&
              (r.beginComponent(Rt.ActivityIndicator, Be, void 0, void 0),
              r.setViewModelProperty(`accessibilityLabel`, e),
              r.endComponent()),
              r.beginRender(He, void 0),
              r.setAttributeStyle(`style`, $.creditTitle),
              r.setAttributeString(
                `value`,
                Q.default.financeAccountLinkingCreditIdentityVerified(),
              ),
              r.endRender(),
              r.beginRender(Ge, void 0),
              r.setAttributeStyle(`style`, on),
              r.setAttributeString(`value`, e),
              r.endRender(),
              this.viewModel.hasReachedCreditStatusPollLimit &&
                (r.beginRender(Ke, void 0),
                r.setAttributeStyle(`style`, $.creditAction),
                r.beginComponent(G.Button, qe, void 0, void 0),
                r.setViewModelProperty(`style`, $.creditStart),
                r.setViewModelProperty(
                  `label`,
                  Q.default.financeAccountLinkingCreditReportCheckAgain(),
                ),
                r.setViewModelProperty(
                  `onPress`,
                  this.viewModel.onRetryCreditStatus,
                ),
                r.endComponent(),
                r.endRender()));
          }),
          r.endComponent());
      }
      renderAvailableCredit() {
        let e = this.viewModel.creditCopy;
        if (e !== void 0) {
          this.renderCopy(e);
          return;
        }
        let t = this.viewModel.isVerifying,
          n = Q.default.financeAccountLinkingCreditScoreGetStarted(),
          i = Q.default.financeAccountLinkingCreditScoreLearnMore();
        (r.beginRender(Je, void 0),
          r.setAttributeStyle(`style`, $.scroll),
          r.beginComponent(Y.SafeArea, Ye, void 0, void 0),
          r.setViewModelProperty(`style`, $.creditIntroduction),
          r.setViewModelProperty(`edges`, [Y.SafeAreaEdge.Bottom]),
          r.setUnnamedSlot(() => {
            (r.beginRender(Xe, void 0),
              r.setAttributeStyle(`style`, $.creditIntroductionContent),
              r.beginRender(Ze, void 0),
              r.setAttributeStyle(`style`, $.creditIntroductionLogo),
              r.beginRender(Qe, void 0),
              r.setAttributeStyle(`style`, $.creditIntroductionMark),
              r.setAttribute(`src`, At.default.experianMark),
              r.endRender(),
              r.endRender(),
              r.beginRender($e, void 0),
              r.setAttributeStyle(`style`, $.creditIntroductionDetails),
              r.beginRender(et, void 0),
              r.setAttributeStyle(`style`, $.creditIntroductionTitle),
              r.setAttributeString(
                `value`,
                Q.default.financeAccountLinkingCreditScoreExperianTitle(),
              ),
              r.endRender(),
              r.beginRender(tt, void 0),
              r.setAttributeStyle(`style`, $.creditBenefits),
              this.renderCreditBenefit(
                Mt.default.gauge,
                Q.default.financeAccountLinkingCreditScoreReportTitle(),
                Q.default.financeAccountLinkingCreditScoreReportDetail(),
              ),
              r.beginComponent(zt.Divider, nt, void 0, void 0),
              r.setViewModelProperty(`color`, W.OAIColor.BorderLight),
              r.endComponent(),
              this.renderCreditBenefit(
                Mt.default.shield,
                Q.default.financeAccountLinkingCreditScoreMonitoringTitle(),
                Q.default.financeAccountLinkingCreditScoreMonitoringDetail(),
              ),
              r.beginComponent(zt.Divider, rt, void 0, void 0),
              r.setViewModelProperty(`color`, W.OAIColor.BorderLight),
              r.endComponent(),
              this.renderCreditBenefit(
                Mt.default.checkmarkCircle,
                Q.default.financeAccountLinkingCreditScoreGoalsTitle(),
                Q.default.financeAccountLinkingCreditScoreGoalsDetail(),
              ),
              r.endRender(),
              r.endRender(),
              r.beginComponent(G.Button, it, void 0, void 0),
              r.setViewModelProperty(`style`, $.creditIntroductionStart),
              r.setViewModelProperty(
                `labelStyle`,
                $.creditIntroductionStartLabel,
              ),
              r.setViewModelProperty(
                `accessibilityLabel`,
                t
                  ? Q.default.financeAccountLinkingCreditScoreVerifyingAccessibilityLabel()
                  : n,
              ),
              r.setViewModelProperty(`disabled`, t),
              r.setViewModelProperty(`label`, n),
              r.setViewModelProperty(`loading`, t),
              r.setViewModelProperty(`onPress`, this.viewModel.onStart),
              r.endComponent(),
              r.endRender(),
              r.beginRender(at, void 0),
              r.setAttributeStyle(`style`, $.creditIntroductionFooter),
              r.beginRender(ot, void 0),
              r.setAttributeStyle(`style`, $.creditIntroductionFooterText),
              r.setAttributeString(
                `value`,
                Q.default.financeAccountLinkingCreditScoreNoScoreImpact(),
              ),
              r.endRender(),
              r.beginComponent(Vt.Pressable, st, void 0, void 0),
              r.setViewModelProperty(`style`, $.creditLearnMore),
              r.setViewModelProperty(`accessibilityLabel`, i),
              r.setViewModelProperty(`onPress`, this.viewModel.onLearnMore),
              r.setUnnamedSlot(() => {
                (r.beginRender(ct, void 0),
                  r.setAttributeStyle(`style`, $.creditIntroductionFooterText),
                  r.setAttributeString(`value`, i),
                  r.endRender());
              }),
              r.endComponent(),
              r.endRender());
          }),
          r.endComponent(),
          r.endRender());
      }
      renderCopy(e) {
        let t = e.action;
        (r.beginComponent(Y.SafeArea, V, void 0, void 0),
          r.setViewModelProperty(`edges`, [Y.SafeAreaEdge.Bottom]),
          r.setViewModelProperty(`style`, $.creditContainer),
          r.setUnnamedSlot(() => {
            (r.beginRender(H, void 0),
              r.setAttributeStyle(`style`, $.creditTitle),
              r.setAttributeString(
                `value`,
                Q.default.financeAccountLinkingCreditScoreTitle(),
              ),
              r.endRender(),
              r.beginRender(lt, void 0),
              r.setAttributeStyle(`style`, an),
              r.setAttributeString(`value`, e.message),
              r.endRender(),
              t !== void 0 &&
                (r.beginRender(ut, void 0),
                r.setAttributeStyle(`style`, $.creditAction),
                r.beginComponent(G.Button, dt, void 0, void 0),
                r.setViewModelProperty(`style`, $.creditStart),
                r.setViewModelProperty(
                  `accessibilityId`,
                  t === Z.CreditCopyAction.ContactExperian
                    ? `finance-credit-contact-experian`
                    : `finance-credit-verification-start`,
                ),
                r.setViewModelProperty(`label`, Yt(t)),
                r.setViewModelProperty(`disabled`, this.viewModel.isVerifying),
                r.setViewModelProperty(`loading`, this.viewModel.isVerifying),
                r.setViewModelProperty(
                  `onPress`,
                  t === Z.CreditCopyAction.ContactExperian
                    ? this.viewModel.onContactExperian
                    : this.viewModel.onStart,
                ),
                r.endComponent(),
                r.endRender()));
          }),
          r.endComponent());
      }
      renderCreditBenefit(e, t, n) {
        (r.beginRender(ft, void 0),
          r.setAttributeStyle(`style`, $.creditBenefitRow),
          r.beginRender(pt, void 0),
          r.setAttributeStyle(`style`, $.creditBenefitIcon),
          r.setAttribute(`src`, e),
          r.endRender(),
          r.beginRender(mt, void 0),
          r.setAttributeStyle(`style`, $.creditBenefitCopy),
          r.beginRender(_t, void 0),
          r.setAttributeStyle(`style`, $.creditBenefitTitle),
          r.setAttributeString(`value`, t),
          r.endRender(),
          r.beginRender(vt, void 0),
          r.setAttributeStyle(`style`, $.creditBenefitDetail),
          r.setAttributeString(`value`, n),
          r.endRender(),
          r.endRender(),
          r.endRender());
      }
      renderConnectedCredit() {
        let e = this.viewModel.creditScore,
          t = Q.default.financeAccountLinkingCreditScoreConnected();
        (r.beginComponent(Y.SafeArea, yt, void 0, void 0),
          r.setViewModelProperty(`edges`, [Y.SafeAreaEdge.Bottom]),
          r.setViewModelProperty(`style`, $.connectedCreditContainer),
          r.setUnnamedSlot(() => {
            (r.beginRender(bt, void 0),
              r.setAttributeStyle(`style`, $.connectedCreditRow),
              r.beginRender(xt, void 0),
              r.setAttributeStyle(`style`, $.connectedCreditLogo),
              r.beginComponent(
                jt.FinanceCreditInstitutionLogo,
                St,
                void 0,
                void 0,
              ),
              r.endComponent(),
              r.endRender(),
              r.beginRender(Ct, void 0),
              r.setAttributeStyle(`style`, $.connectedCreditCopy),
              r.beginRender(wt, void 0),
              r.setAttributeStyle(`style`, $.connectedCreditName),
              r.setAttributeString(
                `value`,
                Q.default.financeAccountLinkingCreditProviderName(),
              ),
              r.endRender(),
              r.beginRender(Tt, void 0),
              r.setAttributeStyle(`style`, $.connectedCreditScore),
              r.setAttributeString(
                `value`,
                e === void 0
                  ? t
                  : Q.default.financeAccountLinkingCreditScoreSummary(
                      (0, Wt.formatNumber)(e, 0, void 0),
                    ),
              ),
              r.endRender(),
              r.endRender(),
              r.beginRender(Et, void 0),
              r.setAttributeStyle(`style`, $.connectedCreditStatus),
              r.setAttributeString(`accessibilityLabel`, t),
              r.beginRender(Dt, void 0),
              r.setAttributeStyle(`style`, $.connectedCreditCheck),
              r.setAttribute(`src`, Nt.default.checkMd),
              r.endRender(),
              r.endRender(),
              r.endRender(),
              this.viewModel.onCreditScoreChat !== void 0 &&
                (r.beginRender(Ot, void 0),
                r.setAttributeStyle(`style`, $.connectedCreditAction),
                r.beginComponent(G.Button, kt, void 0, void 0),
                r.setViewModelProperty(
                  `label`,
                  Q.default.financeAccountLinkingCreditScoreChatLabel(),
                ),
                r.setViewModelProperty(
                  `onPress`,
                  this.viewModel.onCreditScoreChat,
                ),
                r.setViewModelProperty(
                  `disabled`,
                  this.viewModel.isOpeningAccountChat,
                ),
                r.setViewModelProperty(
                  `loading`,
                  this.viewModel.isOpeningAccountChat,
                ),
                r.endComponent(),
                r.endRender()));
          }),
          r.endComponent());
      }
    };
    function Yt(e) {
      switch (e) {
        case Z.CreditCopyAction.RetryVerification:
          return Q.default.financeAccountLinkingCreditVerificationRetry();
        case Z.CreditCopyAction.ContinueVerification:
          return Q.default.financeAccountLinkingCreditVerificationContinue();
        case Z.CreditCopyAction.ContactExperian:
          return Q.default.financeAccountLinkingCreditVerificationContactExperian();
      }
    }
    var Xt = (0, W.resolveOAITextStyle)(W.OAITextSize.BodyLarge),
      Zt = (0, U.resolveOAITypography)(U.Typography.InlineTitle, {
        font: void 0,
        lineHeight: void 0,
        lineHeightMultiple: void 0,
      }),
      Qt = (0, U.resolveOAITypography)(U.Typography.Body, {
        font: void 0,
        lineHeight: void 0,
        lineHeightMultiple: void 0,
      }),
      $t = (0, U.resolveOAITypography)(
        q.Device.isWeb()
          ? (0, W.resolveOAITextStyle)(W.OAITextSize.LabelLarge)
          : U.Typography.FootnoteSemibold,
        { font: void 0, lineHeight: void 0, lineHeightMultiple: void 0 },
      ),
      en = (0, U.resolveOAITypography)(
        q.Device.isWeb() ? U.Typography.Footnote : U.Typography.Caption,
        { font: void 0, lineHeight: void 0, lineHeightMultiple: void 0 },
      ),
      tn = (0, W.resolveOAITextStyle)(W.OAITextSize.TitleSmall),
      nn = (0, W.resolveOAITextStyle)(W.OAITextSize.BodySmall),
      rn = new J.Style({
        flexDirection: `column`,
        flexGrow: 1,
        flexShrink: 1,
        gap: W.OAISpacing.One,
        minHeight: 0,
        width: `100%`,
      }),
      $ = {
        content: rn,
        picker: J.Style.merge(rn, new J.Style({ gap: W.OAISpacing.None })),
        header: new J.Style({
          alignItems: `center`,
          flexDirection: `row`,
          minHeight: W.OAISpacing.FivePointFive,
          justifyContent: `space-between`,
          paddingBottom: W.OAISpacing.Two,
          paddingLeft: W.OAISpacing.Three,
          paddingRight: W.OAISpacing.Three,
          width: `100%`,
        }),
        headerSpacer: new J.Style({ height: 28, width: 28 }),
        headerTitle: new J.Style(
          Object.assign(Object.assign({}, Zt), {
            color: W.OAIColor.TextPrimary,
            flexGrow: 1,
            flexShrink: 1,
            numberOfLines: 1,
            textAlign: `center`,
          }),
        ),
        dismissButton: new J.Style({
          alignItems: `center`,
          height: 28,
          justifyContent: `center`,
          touchAreaExtension: W.OAISpacing.One,
          width: 28,
        }),
        controls: new J.Style({
          flexDirection: `column`,
          gap: W.OAISpacing.OneAndHalf,
          paddingLeft: W.OAISpacing.Three,
          paddingRight: W.OAISpacing.Three,
          width: `100%`,
        }),
        tabs: new J.Style({
          alignItems: `center`,
          flexDirection: `row`,
          gap: W.OAISpacing.None,
          minHeight: W.OAISpacing.FivePointFive,
        }),
        tabsScroll: new J.Style({
          minHeight: W.OAISpacing.FivePointFive,
          showsHorizontalScrollIndicator: !1,
          width: `100%`,
        }),
        tab: new J.Style({
          alignItems: `center`,
          borderRadius: W.OAIRadius.Pill,
          minHeight: W.OAISpacing.FivePointFive,
          justifyContent: `center`,
          minWidth: 0,
          paddingLeft: W.OAISpacing.Two,
          paddingRight: W.OAISpacing.Two,
          paddingBottom: W.OAISpacing.OnePointTwentyFive,
          paddingTop: W.OAISpacing.OnePointTwentyFive,
        }),
        tabLabel: new J.Style(
          Object.assign(Object.assign({}, Qt), {
            flexShrink: 1,
            numberOfLines: 1,
          }),
        ),
        searchControl: new J.Style({
          alignItems: `center`,
          backgroundColor: W.OAIColor.BgPrimary,
          borderColor: W.OAIColor.BorderDefault,
          borderRadius: W.OAIRadius.Pill,
          borderWidth: 1,
          flexDirection: `row`,
          height: W.OAISpacing.FivePointFive,
          minWidth: 0,
          paddingLeft: W.OAISpacing.Two,
          paddingRight: W.OAISpacing.Two,
          width: `100%`,
        }),
        searchIcon: new J.Style({
          alignItems: `center`,
          flexShrink: 0,
          justifyContent: `center`,
          marginRight: W.OAISpacing.One,
        }),
        searchInput: new J.Style({
          color: W.OAIColor.TextPrimary,
          flexGrow: 1,
          flexShrink: 1,
          font: Xt.font,
          height: Xt.lineHeight,
          minWidth: 0,
          placeholderColor: W.OAIColor.TextTertiary,
        }),
        searchClearButton: new J.Style({
          alignItems: `center`,
          backgroundColor: W.OAIColor.InteractiveBgControlDefault,
          borderRadius: W.OAIRadius.Pill,
          height: W.OAISpacing.TwoPointFive,
          justifyContent: `center`,
          width: W.OAISpacing.TwoPointFive,
        }),
        scroll: new J.Style({
          flexBasis: 0,
          flexGrow: 1,
          flexShrink: 1,
          minHeight: 0,
          width: `100%`,
        }),
        loadingMore: new J.Style({
          alignItems: `center`,
          justifyContent: `center`,
          minHeight: W.OAISpacing.FivePointFive,
          width: `100%`,
        }),
        connectedCreditContainer: new J.Style({ width: `100%` }),
        connectedCreditAction: new J.Style({
          paddingTop: W.OAISpacing.One,
          paddingBottom: W.OAISpacing.Two,
          paddingLeft: W.OAISpacing.Three,
          paddingRight: W.OAISpacing.Three,
          width: `100%`,
        }),
        connectedCreditRow: new J.Style({
          alignItems: `center`,
          flexDirection: `row`,
          flexShrink: 0,
          gap: W.OAISpacing.OneAndHalf,
          marginTop: W.OAISpacing.One,
          paddingBottom: W.OAISpacing.Two,
          paddingLeft: W.OAISpacing.Three,
          paddingRight: W.OAISpacing.Three,
          paddingTop: W.OAISpacing.Two,
          width: `100%`,
        }),
        connectedCreditLogo: new J.Style({
          alignItems: `center`,
          backgroundColor: W.OAIColor.BgPrimary,
          borderColor: W.OAIColor.BorderLight,
          borderRadius: W.OAIRadius.Pill,
          borderWidth: 0.5,
          colorPaletteName: Lt.OAI_LIGHT_THEME,
          flexShrink: 0,
          height: W.OAISpacing.Four,
          justifyContent: `center`,
          width: W.OAISpacing.Four,
        }),
        connectedCreditCopy: new J.Style({
          flexDirection: `column`,
          flexGrow: 1,
          flexShrink: 1,
          minWidth: 0,
        }),
        connectedCreditName: new J.Style({
          color: W.OAIColor.TextPrimary,
          font: Xt.font,
          lineHeight: 26,
          numberOfLines: 1,
        }),
        connectedCreditScore: new J.Style({
          color: W.OAIColor.TextTertiary,
          font: (0, Ut.systemFont)(13),
          lineHeight: 18,
          numberOfLines: 1,
        }),
        connectedCreditStatus: new J.Style({
          accessibilityStateLiveRegion: !0,
          alignItems: `center`,
          backgroundColor: W.OAIColor.ThemeBlueBackground,
          borderRadius: W.OAIRadius.Pill,
          flexShrink: 0,
          height: W.OAISpacing.Four,
          justifyContent: `center`,
          width: W.OAISpacing.Four,
        }),
        connectedCreditCheck: new J.Style({
          accessibilityNavigation: `ignored`,
          height: 18.75,
          objectFit: `contain`,
          tint: W.OAIColor.ThemeBlueDefault,
          width: 18.75,
        }),
        creditIntroduction: new J.Style({
          alignItems: `center`,
          flexDirection: `column`,
          flexGrow: 1,
          gap: W.OAISpacing.One,
          justifyContent: `space-between`,
          paddingLeft: W.OAISpacing.Three,
          paddingRight: W.OAISpacing.Three,
          width: `100%`,
        }),
        creditIntroductionContent: new J.Style({
          alignItems: `center`,
          flexDirection: `column`,
          flexShrink: 0,
          gap: 18,
          paddingTop: q.Device.isWeb() ? W.OAISpacing.Two : W.OAISpacing.Three,
          width: `100%`,
        }),
        creditIntroductionStart: new J.Style({
          height: `auto`,
          marginTop: q.Device.isWeb() ? 0 : W.OAISpacing.OnePointSeventyFive,
          maxWidth: `100%`,
          minHeight: q.Device.isWeb() ? 42 : W.OAISpacing.Five,
          paddingBottom: W.OAISpacing.OnePointTwentyFive,
          paddingTop: W.OAISpacing.OnePointTwentyFive,
        }),
        creditIntroductionStartLabel: new J.Style({
          font: (0, Ut.systemMediumFont)(q.Device.isWeb() ? 14 : 15),
          lineHeightMultiple: q.Device.isWeb() ? 20 / 14 : 20 / 15,
          numberOfLines: 0,
          textAlign: `center`,
        }),
        creditIntroductionLogo: new J.Style({
          alignItems: `center`,
          backgroundColor: W.OAIColor.BgPrimary,
          borderColor: W.OAIColor.BorderLight,
          borderRadius: W.OAIRadius.Lg,
          borderWidth: 1,
          boxShadow: `0 4 6 rgba(0, 0, 0, 0.03)`,
          colorPaletteName: Lt.OAI_LIGHT_THEME,
          flexShrink: 0,
          height: W.OAISpacing.Six,
          justifyContent: `center`,
          width: W.OAISpacing.Six,
        }),
        creditIntroductionMark: new J.Style({
          accessibilityNavigation: `ignored`,
          height: 31,
          objectFit: `contain`,
          width: W.OAISpacing.Three,
        }),
        creditIntroductionDetails: new J.Style({
          flexDirection: `column`,
          gap: W.OAISpacing.TwoPointFive,
          paddingLeft: W.OAISpacing.TwoPointFive,
          paddingRight: W.OAISpacing.TwoPointFive,
          width: `100%`,
        }),
        creditIntroductionTitle: new J.Style({
          color: W.OAIColor.TextPrimary,
          font: q.Device.isWeb() ? (0, Ut.systemSemiboldFont)(16) : Zt.font,
          lineHeightMultiple: q.Device.isWeb() ? 26 / 16 : 22 / 17,
          numberOfLines: 0,
          textAlign: `center`,
          width: `100%`,
        }),
        creditBenefits: new J.Style({
          backgroundColor: W.OAIColor.BgPrimary,
          borderColor: W.OAIColor.BorderDefault,
          borderRadius: 20,
          borderWidth: 1,
          flexDirection: `column`,
          gap: W.OAISpacing.Two,
          padding: W.OAISpacing.Two,
          width: `100%`,
        }),
        creditBenefitRow: new J.Style({
          alignItems: `center`,
          flexDirection: `row`,
          gap: W.OAISpacing.Two,
          width: `100%`,
        }),
        creditBenefitIcon: new J.Style({
          accessibilityNavigation: `ignored`,
          flexShrink: 0,
          height: W.OAISpacing.Three,
          objectFit: `contain`,
          width: W.OAISpacing.Three,
        }),
        creditBenefitCopy: new J.Style({
          flexDirection: `column`,
          flexGrow: 1,
          flexShrink: 1,
          gap: W.OAISpacing.Px,
          minWidth: 0,
        }),
        creditBenefitTitle: new J.Style({
          color: W.OAIColor.TextPrimary,
          font: $t.font,
          lineHeightMultiple: q.Device.isWeb() ? 20 / 14 : 18 / 13,
          minHeight: W.OAISpacing.Three,
          numberOfLines: 0,
          width: `100%`,
        }),
        creditBenefitDetail: new J.Style({
          color: W.OAIColor.TextSecondary,
          font: en.font,
          lineHeightMultiple: q.Device.isWeb() ? 18 / 13 : 16 / 12,
          numberOfLines: 0,
          width: `100%`,
        }),
        creditIntroductionFooter: new J.Style({
          alignItems: `center`,
          flexDirection: `column`,
          gap: W.OAISpacing.Half,
          paddingBottom: W.OAISpacing.OnePointSeventyFive,
          paddingLeft: W.OAISpacing.OnePointSeventyFive,
          paddingRight: W.OAISpacing.OnePointSeventyFive,
          width: `100%`,
        }),
        creditIntroductionFooterText: new J.Style({
          color: W.OAIColor.TextTertiary,
          font: nn.font,
          lineHeightMultiple: 16 / 12,
          numberOfLines: 0,
          textAlign: `center`,
          width: `100%`,
        }),
        creditLearnMore: new J.Style({
          accessibilityId: `finance-credit-learn-more`,
          touchAreaExtension: W.OAISpacing.OnePointSeventyFive,
          width: `100%`,
        }),
        creditContainer: new J.Style({
          alignItems: `center`,
          flexDirection: `column`,
          flexGrow: 1,
          gap: W.OAISpacing.OneAndHalf,
          justifyContent: `center`,
          paddingBottom: W.OAISpacing.Four,
          paddingLeft: W.OAISpacing.Six,
          paddingRight: W.OAISpacing.Six,
          paddingTop: W.OAISpacing.Four,
          width: `100%`,
        }),
        creditTitle: new J.Style({
          color: W.OAIColor.TextPrimary,
          flexShrink: 1,
          font: tn.font,
          lineHeightMultiple: 22 / 16,
          numberOfLines: 2,
          textAlign: `center`,
          width: `100%`,
        }),
        creditDetail: new J.Style({
          color: W.OAIColor.TextSecondary,
          flexShrink: 1,
          font: Xt.font,
          lineHeightMultiple: 24 / 16,
          numberOfLines: 3,
          textAlign: `center`,
          width: `100%`,
        }),
        creditAction: new J.Style({
          paddingTop: W.OAISpacing.One,
          width: `100%`,
        }),
        creditStart: new J.Style({ width: `100%` }),
        messageContainer: new J.Style({
          alignItems: `center`,
          flexDirection: `column`,
          flexGrow: 1,
          gap: W.OAISpacing.One,
          justifyContent: `center`,
          paddingBottom: W.OAISpacing.Four,
          paddingLeft: W.OAISpacing.Six,
          paddingRight: W.OAISpacing.Six,
          paddingTop: W.OAISpacing.Four,
          width: `100%`,
        }),
        messageTitle: new J.Style({
          color: W.OAIColor.TextPrimary,
          font: (0, Ut.systemSemiboldFont)(15),
          textAlign: `center`,
        }),
        messageDetail: new J.Style({
          color: W.OAIColor.TextSecondary,
          font: (0, Ut.systemFont)(13),
          numberOfLines: 2,
          textAlign: `center`,
        }),
        retryButton: new J.Style({
          alignItems: `center`,
          borderColor: W.OAIColor.BorderDefault,
          borderRadius: W.OAIRadius.Pill,
          borderWidth: 1,
          justifyContent: `center`,
          marginTop: W.OAISpacing.One,
          paddingBottom: W.OAISpacing.One,
          paddingLeft: W.OAISpacing.Two,
          paddingRight: W.OAISpacing.Two,
          paddingTop: W.OAISpacing.One,
        }),
        retryLabel: new J.Style({
          color: W.OAIColor.TextPrimary,
          font: (0, Ut.systemSemiboldFont)(13),
        }),
      },
      an = J.Style.merge(
        $.creditDetail,
        new J.Style({
          accessibilityId: `finance-credit-verification-message`,
          accessibilityStateLiveRegion: !0,
          numberOfLines: 0,
        }),
      ),
      on = J.Style.merge(
        $.creditDetail,
        new J.Style({
          accessibilityId: `finance-credit-report-preparing`,
          accessibilityStateLiveRegion: !0,
          numberOfLines: 0,
        }),
      );
  }),
  U = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceAccountLinkingProgress`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceAccountLinkingProgress = void 0));
    var n = B().jsx,
      r = n.makeComponentPrototype(
        [`accessibilityId`, `finance-account-linking-connecting`],
        `AlKhKw7FJNswoMpn`,
      ),
      i = n.makeComponentPrototype(
        [`accessibilityId`, `finance-account-linking-dismiss`],
        `ZLyi11sJ0EZgYJYJ`,
      ),
      a = n.makeNodePrototype(`view`, void 0, `px4hF-UGE6S3_PkC`),
      o = n.makeComponentPrototype(void 0, `6X7K8li1kSGabDiq`),
      s = n.makeNodePrototype(`label`, void 0, `7S3OST_cKSzhKNaW`),
      c = ge(),
      l = R(),
      u = he(),
      d = be(),
      f = me(),
      p = z(),
      m = Oe(),
      h = Te(),
      g = Ve();
    e.FinanceAccountLinkingProgress = class extends f.Component {
      onRender() {
        (n.beginComponent(h.SafeArea, r, void 0, void 0),
          n.setViewModelProperty(`style`, v.progress),
          n.setViewModelProperty(`edges`, [h.SafeAreaEdge.Bottom]),
          n.setUnnamedSlot(() => {
            (n.beginComponent(d.IconButton, i, void 0, void 0),
              n.setViewModelProperty(`style`, v.dismissButton),
              n.setViewModelProperty(
                `accessibilityLabel`,
                g.default.financeAccountLinkingCloseAccessibilityLabel(),
              ),
              n.setViewModelProperty(`iconColor`, l.OAIColor.IconSecondary),
              n.setViewModelProperty(`onPress`, this.viewModel.onDismiss),
              n.setViewModelProperty(`src`, c.default.crossedLg),
              n.endComponent(),
              n.beginRender(a, void 0),
              n.setAttributeStyle(`style`, v.content),
              n.beginComponent(u.ActivityIndicator, o, void 0, void 0),
              n.setViewModelProperty(`size`, u.ActivityIndicatorSize.Medium),
              n.endComponent(),
              n.beginRender(s, void 0),
              n.setAttributeStyle(`style`, v.label),
              n.setAttributeString(
                `value`,
                g.default.financeAccountLinkingConnectingAccounts(),
              ),
              n.endRender(),
              n.endRender());
          }),
          n.endComponent());
      }
    };
    var _ = (0, l.resolveOAITextStyle)(l.OAITextSize.BodyLarge),
      v = {
        dismissButton: new p.Style({
          position: `absolute`,
          right: l.OAISpacing.Three,
          top: 0,
          touchAreaExtension: l.OAISpacing.Half,
        }),
        progress: new p.Style({
          alignItems: `center`,
          flexGrow: 1,
          justifyContent: `center`,
          paddingLeft: l.OAISpacing.Three,
          paddingRight: l.OAISpacing.Three,
          width: `100%`,
        }),
        content: new p.Style({
          alignItems: `center`,
          flexDirection: `column`,
          gap: l.OAISpacing.Two,
        }),
        label: new p.Style({
          color: l.OAIColor.TextPrimary,
          font: (0, m.systemSemiboldFont)(17),
          lineHeight: _.lineHeight,
          textAlign: `center`,
        }),
      };
  }),
  W = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceConnectorAuthorization`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceConnectorAuthorization = void 0));
    var n = I(),
      r = L().getValdiRuntime(),
      i = ft(),
      a = de();
    e.FinanceConnectorAuthorization = class {
      authorize(e, t) {
        return n.__awaiter(this, void 0, void 0, function* () {
          if (!(0, a.isVersionAtLeast)(66))
            throw Error(`Finance connector authorization is unavailable`);
          if (this.pendingAuthorization !== void 0)
            throw Error(
              `Finance connector authorization is already in progress`,
            );
          let n = { host: t };
          this.pendingAuthorization = n;
          let r;
          try {
            r = yield t.authorizeFinancesConnector(e);
          } catch {
            throw this.pendingAuthorization === n
              ? ((this.pendingAuthorization = void 0),
                this.closeAuthorization(t),
                Error(`Finance connector authorization failed`))
              : new i.FinanceAccountLinkingCancelledError();
          }
          if (this.pendingAuthorization !== n)
            throw new i.FinanceAccountLinkingCancelledError();
          switch (((this.pendingAuthorization = void 0), r)) {
            case 0:
              return;
            case 1:
              throw new i.FinanceAccountLinkingCancelledError();
            case 2:
              throw Error(`Finance connector authorization failed`);
            default:
              throw (
                this.closeAuthorization(t),
                Error(
                  `Finance connector authorization returned an unsupported outcome`,
                )
              );
          }
        });
      }
      cancel() {
        let e = this.pendingAuthorization;
        ((this.pendingAuthorization = void 0),
          (0, a.isVersionAtLeast)(66) &&
            e !== void 0 &&
            this.closeAuthorization(e.host));
      }
      closeAuthorization(e) {
        if ((0, a.isVersionAtLeast)(66))
          try {
            e.cancelFinancesConnectorAuthorization();
          } catch {
            r.isLoggingEnabled &&
              console.warn(
                `Finance connector authorization could not be closed`,
              );
          }
      }
    };
  }),
  Rt = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceCreditVerificationAppearance`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FINANCE_CREDIT_VERIFICATION_APPEARANCE = void 0));
    var n = pe(),
      r = R();
    e.FINANCE_CREDIT_VERIFICATION_APPEARANCE = {
      identityVerification: {
        light: Object.assign(Object.assign({}, i(n.OAI_LIGHT_COLOR_PALETTE)), {
          surface: `#F9F9F9`,
          inputBg: `#FFFFFF`,
          border: `#00000026`,
          focusRing: `#00000026`,
          buttonEnabledHoverBg: `#303030`,
          buttonDisabledBg: `#E8E8E8`,
          buttonDisabledText: `#8F8F8F`,
          errorText: `#BA2623`,
          logoVariant: `standard`,
        }),
        dark: Object.assign(Object.assign({}, i(n.OAI_DARK_COLOR_PALETTE)), {
          surface: `#303030`,
          inputBg: `#303030`,
          border: `#FFFFFF26`,
          focusRing: `#FFFFFF40`,
          buttonEnabledHoverBg: `#E8E8E8`,
          buttonDisabledBg: `#414141`,
          buttonDisabledText: `#8F8F8F`,
          errorText: `#FF8583`,
          logoVariant: `reverse`,
        }),
      },
    };
    function i(e) {
      return {
        sheetBg: e[r.OAIColor.BgPrimary],
        headingText: e[r.OAIColor.TextPrimary],
        mutedText: e[r.OAIColor.TextSecondary],
        faintText: e[r.OAIColor.TextTertiary],
        eyebrow: e[r.OAIColor.TextSecondary],
        focusBorder: e[r.OAIColor.InteractiveBorderFocus],
        buttonEnabledBg: e[r.OAIColor.InteractiveBgPrimaryDefault],
        buttonEnabledText: e[r.OAIColor.InteractiveLabelPrimaryDefault],
        errorSurface: e[r.OAIColor.BgStatusError],
      };
    }
  }),
  G = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceCreditVerificationScript`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FINANCE_CREDIT_VERIFICATION_SCRIPT = void 0),
      (e.FINANCE_CREDIT_VERIFICATION_SCRIPT = {
        scriptUrl: `https://persistent.oaistatic.com/experian/connected-web-sdk/2.5.2/dist/esm/index.mjs`,
        scriptIntegrity: `sha384-tpm12n4+JY2t5DT6qhpbEsuwWH4uiZ6AdzTqH7XrykjqA8D5YevJmFr7+bpLBT50`,
      }));
  }),
  zt = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceCreditVerificationFunnel`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceCreditVerificationFunnel = void 0));
    var n = dt(),
      r = Me(),
      i = vt(),
      a = yt();
    e.FinanceCreditVerificationFunnel = class {
      constructor(e) {
        ((this.api = e), (this.flowId = (0, i.v4)()));
      }
      start(e) {
        this.send(
          n.FinanceCreditFunnelStep.FlowStarted,
          Object.assign(Object.assign({}, (0, a.financeFunnelStart)()), {
            credit_entrypoint: (0, r.toEnum)(n.FinanceLinkingEntrypoint, e),
          }),
        );
      }
      record(e) {
        this.send(e, void 0);
      }
      send(e, t) {
        (0, a.sendFinanceFunnelEvent)(
          this.api,
          Object.assign(
            {
              flow_type: `credit`,
              flow_id: this.flowId,
              event_id: (0, i.v4)(),
              step: e,
            },
            t === void 0 ? {} : { start: t },
          ),
        );
      }
    };
  }),
  Bt = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceInstitutionSearch`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceInstitutionSearch = void 0));
    var n = L().getValdiRuntime(),
      r = 250;
    e.FinanceInstitutionSearch = class {
      constructor(e, t, n, r, i) {
        ((this.api = e),
          (this.state = t),
          (this.limit = n),
          (this.isCurrentOwner = r),
          (this.onStateChange = i),
          (this.pagesByQuery = new Map()),
          (this.institutionsByName = new Map()),
          (this.requestGeneration = 0));
      }
      start() {
        this.state.institutions.length === 0 &&
          this.activeRequest === void 0 &&
          this.requestPage(this.state.query, 0);
      }
      search(e) {
        (this.cancel(),
          (this.nextOffset = void 0),
          !this.restoreCachedPage(e, 0) &&
            (this.updateState({
              hasLoadError: !1,
              institutions: [],
              isLoading: !0,
              isLoadingMore: !1,
              query: e,
            }),
            (this.searchDebounceTimer = setTimeout(() => {
              ((this.searchDebounceTimer = void 0), this.requestPage(e, 0));
            }, r))));
      }
      retry() {
        (this.cancel(), this.requestPage(this.state.query, 0));
      }
      loadMore() {
        this.nextOffset !== void 0 &&
          this.activeRequest === void 0 &&
          this.requestPage(this.state.query, this.nextOffset);
      }
      reset() {
        (this.cancel(),
          (this.nextOffset = void 0),
          !this.restoreCachedPage(``, 0) &&
            (this.updateState({
              hasLoadError: !1,
              institutions: [],
              isLoading: !0,
              isLoadingMore: !1,
              query: ``,
            }),
            this.requestPage(``, 0)));
      }
      institutionNamed(e) {
        return this.institutionsByName.get(e.trim().toLowerCase());
      }
      cancel() {
        var e;
        (this.searchDebounceTimer !== void 0 &&
          (clearTimeout(this.searchDebounceTimer),
          (this.searchDebounceTimer = void 0)),
          (this.requestGeneration += 1),
          (e = this.activeRequest) == null || e.cancel(),
          (this.activeRequest = void 0));
      }
      requestPage(e, t) {
        if (!this.isCurrentOwner() || this.restoreCachedPage(e, t)) return;
        let r = t > 0,
          i = ++this.requestGeneration;
        this.updateState(
          Object.assign(Object.assign({}, this.state), {
            hasLoadError: !1,
            isLoading: !r,
            isLoadingMore: r,
          }),
        );
        let a = this.api.listInstitutions({
          query: e,
          limit: this.limit,
          offset: t,
        });
        ((this.activeRequest = a),
          a.result
            .then((t) => {
              this.requestGeneration === i &&
                this.isCurrentOwner() &&
                ((this.activeRequest = void 0),
                this.rememberPage(e, t),
                this.showPage(e, t));
            })
            .catch((t) => {
              this.requestGeneration === i &&
                this.isCurrentOwner() &&
                ((this.activeRequest = void 0),
                n.isLoggingEnabled &&
                  console.warn(`Finance institution search could not load`, {
                    error: t,
                    query: e,
                  }),
                this.updateState(
                  Object.assign(Object.assign({}, this.state), {
                    hasLoadError: !r,
                    institutions: r ? this.state.institutions : [],
                    isLoading: !1,
                    isLoadingMore: !1,
                  }),
                ));
            }));
      }
      restoreCachedPage(e, t) {
        let n = this.pagesByQuery.get(e)?.get(t);
        return n !== void 0 && (this.showPage(e, n), !0);
      }
      rememberPage(e, t) {
        let n = this.pagesByQuery.get(e) ?? new Map();
        (n.set(t.offset, t), this.pagesByQuery.set(e, n));
      }
      showPage(e, t) {
        for (let e of t.institutions)
          this.institutionsByName.set(e.name.trim().toLowerCase(), e);
        let n = t.offset + t.limit;
        ((this.nextOffset = e.trim().length > 0 && n < t.total ? n : void 0),
          this.updateState({
            hasLoadError: !1,
            institutions:
              t.offset > 0
                ? [...this.state.institutions, ...t.institutions]
                : t.institutions,
            isLoading: !1,
            isLoadingMore: !1,
            query: e,
          }));
      }
      updateState(e) {
        ((this.state = e), this.onStateChange(e));
      }
    };
  }),
  Vt = r((e, t) => {
    ((t.path = `chatgpt_finance_connections/src/FinanceAccountLinkingFlowComponent`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceAccountLinkingFlowComponent = void 0));
    var n = I(),
      r = L().getValdiRuntime(),
      i = B().jsx,
      a = i.makeComponentPrototype(void 0, `BaLN7YWS3K3Pgh45`),
      o = i.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-account-linking`],
        `_CyTxVONgLRlQvrG`,
      ),
      s = i.makeComponentPrototype(void 0, `uLA9BU4pFjY2--He`),
      c = i.makeComponentPrototype(void 0, `C7lhbFMQBZgkbvCM`),
      l = i.makeComponentPrototype(void 0, `KHtAcLyF0LiSzgSC`),
      u = Ne(),
      d = dt(),
      f = Ie(),
      p = ft(),
      m = je(),
      h = pt(),
      g = pe(),
      _ = R(),
      v = me(),
      y = de(),
      b = fe(),
      x = z(),
      S = L(),
      ee = ve(),
      C = mt(),
      w = _t(),
      T = bt(),
      E = wt(),
      te = Lt(),
      D = U(),
      O = W(),
      ne = Rt(),
      re = G(),
      ie = zt(),
      k = Ft(),
      A = Bt(),
      j = Ve(),
      ae = { flagName: `3788389430` },
      M = { flagName: `3966137303` },
      oe = 30,
      N = 54,
      P = `https://help.openai.com/en/articles/20001222-finances-in-chatgpt`,
      F = `https://www.experian.com/help/contact/`;
    e.FinanceAccountLinkingFlowComponent = class extends v.StatefulComponent {
      constructor() {
        (super(...arguments),
          (this.hideTabs = !this.isFirstPartyAccountLinkingEnabled()),
          (this.requestedCredit =
            this.viewModel.initialTab ===
            C.FinanceAccountLinkingTab.CreditScore),
          (this.state = {
            isOpeningAccountChat: !1,
            connectedInstitutions: void 0,
            connectingInstitutionId: void 0,
            creditEligibility: void 0,
            creditScore: void 0,
            hasCreditStatusLoadError: !1,
            institutionSearch: {
              hasLoadError: !1,
              institutions: [],
              isLoading: !0,
              isLoadingMore: !1,
              query: this.viewModel.initialQuery ?? ``,
            },
            isConnectingAccounts: !1,
            isVerifyingCredit: !1,
            selectedTab: ce(
              this.viewModel.initialTab,
              this.supportsManualAccountChat,
            ),
          }),
          (this.connectorAuthorization = new O.FinanceConnectorAuthorization()),
          (this.creditStatusPollCount = 0),
          (this.financeApiService = this.platformServices?.apiService),
          (this.hasDismissed = !1),
          (this.hasStartedAccountChat = !1),
          (this.metrics = new E.FinanceAccountLinkingMetrics(
            this.state.selectedTab,
          )),
          (this.metricsRenderGeneration = 0),
          (this.nextLinkingSession = 0),
          (this.nextAccountChatAttempt = 0),
          (this.selectTab = (e) => {
            var t;
            if (
              (e === C.FinanceAccountLinkingTab.CreditScore &&
                !this.canShowCredit) ||
              e === this.state.selectedTab
            )
              return;
            (e === C.FinanceAccountLinkingTab.Accounts &&
              this.startAccountLinkingJourney(),
              this.cancelAccountChat(),
              this.activeLinkingSession !== void 0 &&
                this.cancelAccountLinking());
            let n = this.clearCreditVerificationWork();
            ((this.creditVerificationContext = void 0),
              this.setState(
                Object.assign(Object.assign({}, this.state), {
                  connectingInstitutionId: void 0,
                  creditEligibility: void 0,
                  creditScore: void 0,
                  hasCreditStatusLoadError: !1,
                  isConnectingAccounts: !1,
                  isVerifyingCredit: !1,
                  selectedTab: e,
                }),
              ),
              this.closeCreditVerification(n),
              e === C.FinanceAccountLinkingTab.Accounts &&
                ((t = this.currentInstitutionSearch()) == null || t.start()));
          }),
          (this.updateQuery = (e) => {
            var t;
            (t = this.currentInstitutionSearch()) == null || t.search(e);
          }),
          (this.openCreditLearnMore = () => {
            try {
              ee.platformBrowser.openURL(P);
            } catch {
              r.isLoggingEnabled &&
                console.warn(
                  `Finance credit could not open its Learn more URL`,
                );
            }
          }),
          (this.openCreditSupport = () => {
            try {
              ee.platformBrowser.openURL(F);
            } catch {
              r.isLoggingEnabled &&
                console.warn(
                  `Finance credit could not open its Experian contact URL`,
                );
            }
          }),
          (this.dismiss = () => {
            var e, t;
            ((this.hasDismissed = !0),
              (e = this.institutionSearch) == null || e.cancel(),
              this.cancelAccountChat(),
              this.cancelAccountLinking());
            let n = this.clearCreditVerificationWork();
            ((this.creditVerificationContext = void 0),
              this.platformServices?.apiService !== this.financeApiService &&
                this.setState(
                  Object.assign(Object.assign({}, this.state), {
                    connectedInstitutions: void 0,
                    connectingInstitutionId: void 0,
                    creditEligibility: void 0,
                    creditScore: void 0,
                    institutionSearch: {
                      hasLoadError: !1,
                      institutions: [],
                      isLoading: !1,
                      isLoadingMore: !1,
                      query: ``,
                    },
                    isConnectingAccounts: !1,
                    isVerifyingCredit: !1,
                  }),
                ),
              this.closeCreditVerification(n),
              (t = this.context?.host) == null || t.dismiss());
          }),
          (this.restartAccountLinking = () => {
            var e;
            let t = this.currentInstitutionSearch();
            t !== void 0 &&
              ((e = this.institutionSearch) == null || e.cancel(),
              this.cancelAccountChat(),
              this.cancelAccountLinking(),
              this.setState(
                Object.assign(Object.assign({}, this.state), {
                  connectedInstitutions: void 0,
                  connectingInstitutionId: void 0,
                  isConnectingAccounts: !1,
                  isVerifyingCredit: !1,
                  selectedTab: C.FinanceAccountLinkingTab.Accounts,
                }),
              ),
              t.reset());
          }),
          (this.retryInstitutionLoad = () => {
            var e;
            (e = this.currentInstitutionSearch()) == null || e.retry();
          }),
          (this.loadMoreInstitutions = () => {
            var e;
            (e = this.currentInstitutionSearch()) == null || e.loadMore();
          }),
          (this.openInstitution = (e) => {
            if (
              this.isCurrentFlowOwner() &&
              this.state.connectingInstitutionId === void 0 &&
              (this.metrics.record(
                E.FinanceAccountLinkingCheckpoint.InstitutionSelected,
              ),
              this.accountFunnel.record(
                d.FinanceFunnelStep.InstitutionSelected,
              ),
              this.setState(
                Object.assign(Object.assign({}, this.state), {
                  connectingInstitutionId: e,
                }),
              ),
              (0, y.isVersionAtLeast)(23))
            ) {
              let t = ++this.nextLinkingSession;
              ((this.activeLinkingSession = t),
                this.launchPlaidWhenReady(t, e));
            }
          }),
          (this.openManualAccountChat = (e, t) => {
            this.openAccountChat(
              C.FinanceAccountLinkingTab.ManualAccounts,
              e,
              t,
            );
          }),
          (this.openCreditScoreChat = () => {
            this.isCurrentFlowOwner() &&
              this.canOpenCreditScoreChat &&
              this.openAccountChat(
                C.FinanceAccountLinkingTab.CreditScore,
                `credit_score`,
                j.default.financeAccountLinkingCreditScoreChatPrompt(),
              );
          }),
          (this.retryCreditStatus = () => {
            if (
              (this.synchronizeFlowContext(),
              !(
                this.hasDismissed ||
                this.state.selectedTab !==
                  C.FinanceAccountLinkingTab.CreditScore ||
                this.activeCreditEligibilityRequest !== void 0 ||
                this.activeCreditVerification !== void 0
              ))
            ) {
              if (
                this.creditVerificationContext?.pendingVerificationId !==
                  void 0 &&
                !this.creditVerificationContext.isReportPreparing
              ) {
                this.startCreditVerification();
                return;
              }
              (this.clearCreditVerificationWork(),
                this.setState(
                  Object.assign(Object.assign({}, this.state), {
                    creditEligibility: void 0,
                    creditScore: void 0,
                    hasCreditStatusLoadError: !1,
                  }),
                ));
            }
          }),
          (this.startCreditVerification = () => {
            this.synchronizeFlowContext();
            let e = this.creditVerificationContext;
            if (
              e === void 0 ||
              !this.isCreditVerificationAllowed ||
              this.activeCreditVerification !== void 0
            )
              return;
            (this.clearCreditVerificationWork(),
              (e.pendingVerificationId = (0,
              m.normalizeFinanceCreditVerificationId)(e.pendingVerificationId)),
              e.pendingVerificationId === void 0 || e.funnel === void 0
                ? ((e.funnel = new ie.FinanceCreditVerificationFunnel(
                    this.financeApi,
                  )),
                  e.funnel.start(this.linkingEntrypoint))
                : e.funnel.record(
                    d.FinanceCreditFunnelStep.CompletionRetryRequested,
                  ),
              (e.copy = void 0));
            let t = { context: e, funnel: e.funnel, isProviderRunning: !1 };
            ((this.activeCreditVerification = t),
              this.setState(
                Object.assign(Object.assign({}, this.state), {
                  hasCreditStatusLoadError: !1,
                  isVerifyingCredit: !0,
                }),
              ),
              this.launchCreditVerification(t));
          }),
          (this.isCurrentFlowOwner = () =>
            this.hasDismissed
              ? !1
              : this.platformServices?.apiService === this.financeApiService ||
                (this.dismiss(), !1)));
      }
      onCreate() {
        (this.metrics.record(E.FinanceAccountLinkingCheckpoint.AppStarted),
          this.reportCreditRoute(
            E.FinanceAccountLinkingCheckpoint.CreditRequested,
          ));
        let e = this.platformServices,
          t = this.financeApiService;
        if (this.context?.host === void 0 || e === void 0 || t === void 0)
          throw Error(
            `Finance account linking requires an authenticated platform host`,
          );
        (0, y.isVersionAtLeast)(66) &&
          (this.connectorAuthorizationHost =
            this.context.connectorAuthorizationHost);
        let n = new u.AuthenticatedFinanceApi(
          Object.assign(Object.assign({}, e), { apiService: t }),
        );
        ((this.financeApi = n),
          (this.creditVerificationRepository =
            new h.FinanceCreditVerificationRepository(n)),
          (this.institutionSearch = new A.FinanceInstitutionSearch(
            n,
            this.state.institutionSearch,
            this.viewModel.limit,
            this.isCurrentFlowOwner,
            (e) => {
              this.setState(
                Object.assign(Object.assign({}, this.state), {
                  institutionSearch: e,
                }),
              );
            },
          )),
          this.state.selectedTab === C.FinanceAccountLinkingTab.Accounts &&
            (this.startAccountLinkingJourney(),
            this.institutionSearch.start()));
      }
      onDestroy() {
        var e;
        ((this.hasDismissed = !0),
          (e = this.institutionSearch) == null || e.cancel(),
          this.cancelAccountChat());
        let t = this.clearCreditVerificationWork();
        ((this.creditVerificationContext = void 0),
          this.cancelAccountLinking(),
          this.closeCreditVerification(t));
      }
      onRender() {
        if ((this.synchronizeFlowContext(), this.hasDismissed)) return;
        let e = this.canShowCredit,
          t = this.supportsManualAccountChat,
          n = this.state.institutionSearch,
          r = this.creditVerificationState,
          u = [
            {
              label: j.default.financeAccountLinkingTabAccounts(),
              value: C.FinanceAccountLinkingTab.Accounts,
            },
          ];
        (e &&
          u.push({
            label: j.default.financeAccountLinkingTabCreditScore(),
            value: C.FinanceAccountLinkingTab.CreditScore,
          }),
          t &&
            u.push({
              label: j.default.financeAccountLinkingTabManualAccounts(),
              value: C.FinanceAccountLinkingTab.ManualAccounts,
            }),
          i.beginComponent(g.OAITheme, a, void 0, void 0),
          i.setViewModelProperty(`fill`, !0),
          i.setViewModelProperty(`mode`, this.themeMode),
          i.setUnnamedSlot(() => {
            (i.beginRender(o, void 0),
              i.setAttributeStyle(`style`, le.root),
              this.state.connectedInstitutions === void 0
                ? this.state.isConnectingAccounts
                  ? (i.beginComponent(
                      D.FinanceAccountLinkingProgress,
                      c,
                      void 0,
                      void 0,
                    ),
                    i.setViewModelProperty(`onDismiss`, this.dismiss),
                    i.endComponent())
                  : (i.beginComponent(
                      te.FinanceAccountLinkingPicker,
                      l,
                      void 0,
                      void 0,
                    ),
                    i.setViewModelProperty(
                      `accountsTab`,
                      C.FinanceAccountLinkingTab.Accounts,
                    ),
                    i.setViewModelProperty(
                      `connectingInstitutionId`,
                      this.state.connectingInstitutionId,
                    ),
                    i.setViewModelProperty(
                      `creditScore`,
                      this.state.creditScore,
                    ),
                    i.setViewModelProperty(
                      `creditScoreTab`,
                      C.FinanceAccountLinkingTab.CreditScore,
                    ),
                    i.setViewModelProperty(
                      `creditCopy`,
                      this.creditVerificationCopy,
                    ),
                    i.setViewModelProperty(`creditVerificationState`, r),
                    i.setViewModelProperty(
                      `hasCreditStatusLoadError`,
                      this.state.hasCreditStatusLoadError,
                    ),
                    i.setViewModelProperty(
                      `hasReachedCreditStatusPollLimit`,
                      this.creditStatusPollCount >= N,
                    ),
                    i.setViewModelProperty(
                      `hasInstitutionLoadError`,
                      n.hasLoadError,
                    ),
                    i.setViewModelProperty(`institutions`, n.institutions),
                    i.setViewModelProperty(
                      `isLoadingCreditStatus`,
                      this.state.creditEligibility === void 0 &&
                        this.creditVerificationContext?.reportStatus ===
                          void 0 &&
                        this.creditVerificationContext?.copy === void 0 &&
                        !this.state.hasCreditStatusLoadError,
                    ),
                    i.setViewModelProperty(
                      `isLoadingInstitutions`,
                      n.isLoading,
                    ),
                    i.setViewModelProperty(
                      `isLoadingMoreInstitutions`,
                      n.isLoadingMore,
                    ),
                    i.setViewModelProperty(
                      `isVerifyingCredit`,
                      this.state.isVerifyingCredit,
                    ),
                    i.setViewModelProperty(
                      `manualAccountsTab`,
                      t ? C.FinanceAccountLinkingTab.ManualAccounts : void 0,
                    ),
                    i.setViewModelProperty(
                      `onCreditLearnMore`,
                      this.openCreditLearnMore,
                    ),
                    i.setViewModelProperty(
                      `onCreditSupport`,
                      this.openCreditSupport,
                    ),
                    i.setViewModelProperty(
                      `onCreditScoreChat`,
                      this.canOpenCreditScoreChat
                        ? this.openCreditScoreChat
                        : void 0,
                    ),
                    i.setViewModelProperty(
                      `isOpeningAccountChat`,
                      this.state.isOpeningAccountChat,
                    ),
                    i.setViewModelProperty(
                      `onCreditVerification`,
                      this.startCreditVerification,
                    ),
                    i.setViewModelProperty(`onDismiss`, this.dismiss),
                    i.setViewModelProperty(
                      `onInstitutionSelected`,
                      this.openInstitution,
                    ),
                    i.setViewModelProperty(
                      `onLoadMoreInstitutions`,
                      this.loadMoreInstitutions,
                    ),
                    i.setViewModelProperty(
                      `onManualAccountSelected`,
                      t ? this.openManualAccountChat : void 0,
                    ),
                    i.setViewModelProperty(`onQueryChange`, this.updateQuery),
                    i.setViewModelProperty(
                      `onRetryCreditStatus`,
                      this.retryCreditStatus,
                    ),
                    i.setViewModelProperty(
                      `onRetryInstitutionLoad`,
                      this.retryInstitutionLoad,
                    ),
                    i.setViewModelProperty(`onTabSelected`, this.selectTab),
                    i.setViewModelProperty(`query`, n.query),
                    i.setViewModelProperty(
                      `selectedTab`,
                      this.state.selectedTab,
                    ),
                    i.setViewModelProperty(
                      `tabOptions`,
                      this.hideTabs ? [] : u,
                    ),
                    i.endComponent())
                : (i.beginComponent(
                    w.FinanceAccountLinkingConfirmation,
                    s,
                    void 0,
                    void 0,
                  ),
                  i.setViewModelProperty(
                    `institutions`,
                    this.state.connectedInstitutions,
                  ),
                  i.setViewModelProperty(
                    `onContinue`,
                    this.restartAccountLinking,
                  ),
                  i.endComponent()),
              i.endRender());
          }),
          i.endComponent(),
          this.reportRenderedCheckpoints());
      }
      reportRenderedCheckpoints() {
        let e = ++this.metricsRenderGeneration,
          t = this.state,
          {
            connectedInstitutions: n,
            isConnectingAccounts: r,
            institutionSearch: i,
          } = t,
          a =
            t.selectedTab === C.FinanceAccountLinkingTab.Accounts &&
            n === void 0 &&
            !r;
        this.renderer.onRenderComplete(() => {
          this.hasDismissed ||
            e !== this.metricsRenderGeneration ||
            t !== this.state ||
            this.platformServices?.apiService !== this.financeApiService ||
            (this.metrics.record(
              E.FinanceAccountLinkingCheckpoint.InitialRender,
            ),
            a &&
              !i.isLoading &&
              this.metrics.record(
                i.hasLoadError
                  ? E.FinanceAccountLinkingCheckpoint.PickerLoadFailed
                  : E.FinanceAccountLinkingCheckpoint.PickerReady,
              ));
        });
      }
      get themeMode() {
        return this.viewModel.isDarkMode === void 0
          ? g.OAIThemeMode.System
          : this.viewModel.isDarkMode
            ? g.OAIThemeMode.Dark
            : g.OAIThemeMode.Light;
      }
      openAccountChat(e, t, n) {
        if ((0, y.isVersionAtLeast)(68)) {
          let r = this.context?.host,
            i = this.context?.manualAccountChatHost;
          if (
            r === void 0 ||
            i === void 0 ||
            this.hasDismissed ||
            this.state.selectedTab !== e ||
            this.activeAccountChatAttempt !== void 0 ||
            this.hasStartedAccountChat
          )
            return;
          if (
            e === C.FinanceAccountLinkingTab.ManualAccounts &&
            this.connectorAuthorizationHost !== void 0
          ) {
            let a = ++this.nextAccountChatAttempt;
            ((this.activeAccountChatAttempt = a),
              this.setState(
                Object.assign(Object.assign({}, this.state), {
                  isOpeningAccountChat: !0,
                }),
              ),
              this.openAccountChatWhenAuthorized(a, r, i, e, t, n));
            return;
          }
          this.handOffAccountChat(i, t, n);
        }
      }
      openAccountChatWhenAuthorized(e, t, i, a, o, s) {
        return n.__awaiter(this, void 0, void 0, function* () {
          try {
            yield this.authorizeFinanceConnection();
          } catch (t) {
            if (this.activeAccountChatAttempt !== e) return;
            ((this.activeAccountChatAttempt = void 0),
              this.setState(
                Object.assign(Object.assign({}, this.state), {
                  isOpeningAccountChat: !1,
                }),
              ),
              t instanceof p.FinanceAccountLinkingCancelledError ||
                (r.isLoggingEnabled &&
                  console.warn(`Finance account chat could not start`)));
            return;
          }
          this.activeAccountChatAttempt !== e ||
            this.hasDismissed ||
            this.state.selectedTab !== a ||
            this.context?.host !== t ||
            this.context?.manualAccountChatHost !== i ||
            ((this.activeAccountChatAttempt = void 0),
            this.handOffAccountChat(i, o, s));
        });
      }
      handOffAccountChat(e, t, n) {
        this.hasStartedAccountChat = !0;
        try {
          b.Device.isIOS() && !b.Device.isWeb()
            ? (0, S.getValdiRuntime)().callOnMainThread(
                e.openManualAccountChat,
                [t, n],
              )
            : e.openManualAccountChat(t, n);
        } catch {
          r.isLoggingEnabled &&
            console.warn(
              `Finance account chat could not be handed to its host`,
            );
        }
      }
      cancelAccountChat() {
        let e = this.activeAccountChatAttempt;
        ((this.activeAccountChatAttempt = void 0),
          !this.hasDismissed &&
            this.state.isOpeningAccountChat &&
            this.setState(
              Object.assign(Object.assign({}, this.state), {
                isOpeningAccountChat: !1,
              }),
            ),
          e !== void 0 && this.connectorAuthorization.cancel());
      }
      synchronizeFlowContext() {
        if (!this.isCurrentFlowOwner()) return;
        let e = this.isCreditDiscoveryEnabled;
        if (
          (e ||
            this.reportCreditRoute(
              E.FinanceAccountLinkingCheckpoint.CreditDiscoveryUnavailable,
            ),
          !this.requestedCredit &&
            !e &&
            this.state.selectedTab === C.FinanceAccountLinkingTab.CreditScore &&
            this.selectTab(C.FinanceAccountLinkingTab.Accounts),
          this.state.selectedTab !== C.FinanceAccountLinkingTab.CreditScore)
        )
          return;
        let t = (0, y.isVersionAtLeast)(48)
            ? this.creditVerificationHost
            : void 0,
          n = this.creditVerificationContext;
        if (n !== void 0 && (n.host !== t || n.discoveryEnabled !== e)) {
          let r = this.clearCreditVerificationWork();
          ((n = t === void 0 ? void 0 : { host: t, discoveryEnabled: e }),
            (this.creditVerificationContext = n),
            this.setState(
              Object.assign(Object.assign({}, this.state), {
                creditEligibility: void 0,
                creditScore: void 0,
                hasCreditStatusLoadError: !1,
                isVerifyingCredit: !1,
              }),
            ),
            this.closeCreditVerification(r));
        }
        if (t === void 0) {
          this.reportCreditRoute(
            E.FinanceAccountLinkingCheckpoint.CreditUpdateRequired,
          );
          return;
        }
        (n === void 0 &&
          ((n = { host: t, discoveryEnabled: e }),
          (this.creditVerificationContext = n)),
          this.state.creditEligibility === void 0 &&
            n.reportStatus === void 0 &&
            n.copy === void 0 &&
            !this.state.hasCreditStatusLoadError &&
            this.refreshCreditConnection(n));
      }
      isCurrentCreditContext(e) {
        return (
          !this.hasDismissed &&
          this.creditVerificationContext === e &&
          this.state.selectedTab === C.FinanceAccountLinkingTab.CreditScore &&
          (0, y.isVersionAtLeast)(48) &&
          e.host === this.creditVerificationHost &&
          e.discoveryEnabled === this.isCreditDiscoveryEnabled &&
          (this.requestedCredit || e.discoveryEnabled)
        );
      }
      refreshCreditConnection(e) {
        return n.__awaiter(this, void 0, void 0, function* () {
          if (!this.isCurrentFlowOwner()) return;
          let t = yield this.loadCreditEligibility(e);
          t !== void 0 &&
            (t.connectionStatus ===
              m.FinanceCreditVerificationConnectionStatus.Connected &&
              t.reportStatus === void 0 &&
              !t.pendingDeletion &&
              (this.notifyCreditVerificationCompleted(
                e,
                m.FinanceCreditVerificationStatus.Connected,
                t.retryable,
              ),
              this.loadCreditScore(e)),
            this.scheduleCreditStatusPoll(e));
        });
      }
      loadCreditEligibility(e) {
        return n.__awaiter(this, void 0, void 0, function* () {
          if (!this.isCurrentCreditContext(e)) {
            !this.hasDismissed &&
              this.creditVerificationContext === e &&
              this.synchronizeFlowContext();
            return;
          }
          let t = this.creditVerificationRepository;
          if (
            t === void 0 ||
            this.state.selectedTab !== C.FinanceAccountLinkingTab.CreditScore ||
            this.activeCreditEligibilityRequest !== void 0 ||
            this.activeCreditVerification !== void 0
          )
            return;
          let n = t.eligibility();
          this.activeCreditEligibilityRequest = n;
          let i;
          try {
            if (
              ((i = yield n),
              i.connectionStatus ===
                m.FinanceCreditVerificationConnectionStatus.Unknown)
            )
              throw Error(
                `Finance credit connection returned an unsupported status`,
              );
          } catch (t) {
            this.acceptCreditEligibilityResult(e, n) &&
              (t instanceof p.FinanceAccountLinkingCancelledError ||
                (r.isLoggingEnabled &&
                  console.warn(
                    `Finance credit verification status could not be loaded`,
                  )),
              this.reportCreditRoute(
                E.FinanceAccountLinkingCheckpoint.CreditReadFailed,
              ),
              this.failCreditStatus());
            return;
          }
          if (this.acceptCreditEligibilityResult(e, n))
            return (
              this.reportCreditRoute(
                i.pendingDeletion
                  ? E.FinanceAccountLinkingCheckpoint.CreditUnavailable
                  : i.connectionStatus ===
                      m.FinanceCreditVerificationConnectionStatus.Connected
                    ? E.FinanceAccountLinkingCheckpoint.CreditConnected
                    : i.connectionStatus ===
                        m.FinanceCreditVerificationConnectionStatus.Pending
                      ? E.FinanceAccountLinkingCheckpoint.CreditPending
                      : E.FinanceAccountLinkingCheckpoint.CreditNotConnected,
              ),
              (e.reportStatus = i.reportStatus),
              (i.pendingDeletion || e.reportStatus !== void 0) &&
                ((e.pendingVerificationId = void 0), (e.copy = void 0)),
              (e.isReportPreparing =
                !i.pendingDeletion &&
                e.reportStatus === void 0 &&
                i.connectionStatus ===
                  m.FinanceCreditVerificationConnectionStatus.Pending &&
                i.retryable),
              this.setState(
                Object.assign(Object.assign({}, this.state), {
                  creditEligibility: i,
                  creditScore: void 0,
                  hasCreditStatusLoadError: !1,
                }),
              ),
              i
            );
        });
      }
      loadCreditScore(e) {
        return n.__awaiter(this, void 0, void 0, function* () {
          let t = this.financeApi;
          if (
            t === void 0 ||
            this.activeCreditScoreTask !== void 0 ||
            !this.isCurrentFlowOwner() ||
            !this.isCurrentCreditContext(e)
          )
            return;
          let n = t.creditScore();
          this.activeCreditScoreTask = n;
          let i;
          try {
            i = yield n.result;
          } catch {
            this.acceptCreditScoreResult(e, n) &&
              r.isLoggingEnabled &&
              console.warn(
                `Finance connected credit score could not be loaded`,
              );
            return;
          }
          this.acceptCreditScoreResult(e, n) &&
            this.setState(
              Object.assign(Object.assign({}, this.state), {
                creditScore: i?.scoreValue,
              }),
            );
        });
      }
      acceptCreditScoreResult(e, t) {
        return this.activeCreditScoreTask !== t ||
          ((this.activeCreditScoreTask = void 0), !this.isCurrentFlowOwner())
          ? !1
          : this.isCurrentCreditContext(e)
            ? !0
            : (this.synchronizeFlowContext(), !1);
      }
      acceptCreditEligibilityResult(e, t) {
        return this.activeCreditEligibilityRequest !== t ||
          ((this.activeCreditEligibilityRequest = void 0),
          !this.isCurrentFlowOwner())
          ? !1
          : this.isCurrentCreditContext(e)
            ? !0
            : (this.hasDismissed || this.synchronizeFlowContext(), !1);
      }
      scheduleCreditStatusPoll(e) {
        if (
          !this.isCurrentCreditContext(e) ||
          this.state.selectedTab !== C.FinanceAccountLinkingTab.CreditScore ||
          this.state.hasCreditStatusLoadError ||
          this.creditStatusPollTimer !== void 0 ||
          this.activeCreditEligibilityRequest !== void 0 ||
          this.activeCreditVerification !== void 0 ||
          e.reportStatus !== void 0 ||
          this.state.creditEligibility?.connectionStatus !==
            m.FinanceCreditVerificationConnectionStatus.Pending
        )
          return;
        if (this.creditStatusPollCount >= N) {
          this.creditVerificationState ===
            k.FinanceCreditVerificationState.Blocked &&
            (r.isLoggingEnabled &&
              console.warn(
                `Finance credit verification status refresh timed out`,
              ),
            this.setState(
              Object.assign(Object.assign({}, this.state), {
                hasCreditStatusLoadError: !0,
              }),
            ));
          return;
        }
        let t = this.creditStatusPollCount < oe ? 2e3 : 1e4;
        this.creditStatusPollTimer = setTimeout(() => {
          ((this.creditStatusPollTimer = void 0),
            (this.creditStatusPollCount += 1),
            this.refreshCreditConnection(e));
        }, t);
      }
      failCreditStatus() {
        let e = this.clearCreditVerificationWork();
        (this.setState(
          Object.assign(Object.assign({}, this.state), {
            creditEligibility: void 0,
            creditScore: void 0,
            hasCreditStatusLoadError: !0,
            isVerifyingCredit: !1,
          }),
        ),
          this.closeCreditVerification(e));
      }
      launchCreditVerification(e) {
        return n.__awaiter(this, void 0, void 0, function* () {
          if ((0, y.isVersionAtLeast)(63)) {
            let t = e.context,
              n = e.funnel,
              i,
              a = d.FinanceCreditFunnelStep.CompletionError;
            try {
              let o = this.creditVerificationRepository;
              if (o === void 0 || !this.isActiveCreditVerification(e)) return;
              let s = t.pendingVerificationId;
              if (s === void 0) {
                let i =
                  (0, y.isVersionAtLeast)(66) &&
                  this.connectorAuthorizationHost !== void 0;
                if (
                  ((a = d.FinanceCreditFunnelStep.AuthorizationFailed),
                  yield this.authorizeFinanceConnection(),
                  !this.isActiveCreditVerification(e))
                )
                  return;
                (i &&
                  n.record(d.FinanceCreditFunnelStep.AuthorizationSucceeded),
                  (a = d.FinanceCreditFunnelStep.SessionStartFailed));
                let c = yield o.start();
                if (!this.isActiveCreditVerification(e)) return;
                ((a = d.FinanceCreditFunnelStep.SdkError),
                  n.record(d.FinanceCreditFunnelStep.SdkLaunchRequested),
                  (e.isProviderRunning = !0));
                let l;
                if (
                  ((l = (0, y.isVersionAtLeast)(125)
                    ? yield t.host.runCreditVerification(
                        Object.assign(
                          { environment: c.environment },
                          re.FINANCE_CREDIT_VERIFICATION_SCRIPT,
                        ),
                        c.verificationToken,
                        ne.FINANCE_CREDIT_VERIFICATION_APPEARANCE,
                      )
                    : (0, y.isVersionAtLeast)(100)
                      ? yield t.host.runCreditVerification(
                          c.environment,
                          c.verificationToken,
                          ne.FINANCE_CREDIT_VERIFICATION_APPEARANCE,
                        )
                      : yield t.host.runCreditVerification(
                          c.environment,
                          c.verificationToken,
                        )),
                  (e.isProviderRunning = !1),
                  !this.isActiveCreditVerification(e))
                )
                  return;
                if (l.kind === 1) {
                  (n.record(d.FinanceCreditFunnelStep.SdkCancelled),
                    (t.copy = {
                      message:
                        j.default.financeAccountLinkingCreditVerificationIncomplete(),
                      action: k.CreditCopyAction.ContinueVerification,
                    }));
                  return;
                }
                if (
                  ((s = (0, m.normalizeFinanceCreditVerificationId)(
                    l.verificationId,
                  )),
                  n.record(
                    l.kind === 2
                      ? d.FinanceCreditFunnelStep.SdkFailed
                      : l.kind === 0 && s !== void 0
                        ? d.FinanceCreditFunnelStep.SdkVerified
                        : d.FinanceCreditFunnelStep.SdkError,
                  ),
                  s === void 0)
                ) {
                  ((t.copy = {
                    message:
                      j.default.financeAccountLinkingCreditVerificationError(),
                    action: k.CreditCopyAction.RetryVerification,
                  }),
                    r.isLoggingEnabled &&
                      console.warn(
                        `Finance credit verification provider reported an error`,
                      ));
                  return;
                }
                t.pendingVerificationId = s;
              }
              a = d.FinanceCreditFunnelStep.CompletionError;
              let c = yield o.complete(s, n.flowId);
              if (!this.isActiveCreditVerification(e)) return;
              if (
                (n.record(se(c.status)),
                c.status === m.FinanceCreditVerificationStatus.Unknown)
              ) {
                r.isLoggingEnabled &&
                  console.warn(
                    `Finance credit verification returned an unsupported result`,
                  );
                return;
              }
              switch (
                ((t.reportStatus = c.reportStatus),
                (c.status !== m.FinanceCreditVerificationStatus.Pending ||
                  c.reportStatus !== void 0) &&
                  (t.pendingVerificationId = void 0),
                (t.isReportPreparing =
                  c.reportStatus === void 0 &&
                  c.status === m.FinanceCreditVerificationStatus.Pending &&
                  c.retryable),
                c.status)
              ) {
                case m.FinanceCreditVerificationStatus.Failed:
                  t.copy = {
                    message: c.requiresBureauContact
                      ? j.default.financeAccountLinkingCreditVerificationBureauContact()
                      : j.default.financeAccountLinkingCreditVerificationFailed(),
                    action: c.requiresBureauContact
                      ? void 0
                      : k.CreditCopyAction.ContactExperian,
                  };
                  break;
                case m.FinanceCreditVerificationStatus.Expired:
                  t.copy = {
                    message:
                      j.default.financeAccountLinkingCreditVerificationExpired(),
                    action: k.CreditCopyAction.RetryVerification,
                  };
                  break;
                case m.FinanceCreditVerificationStatus.RequiresAction:
                  t.copy = {
                    message:
                      j.default.financeAccountLinkingCreditVerificationIncomplete(),
                    action: k.CreditCopyAction.ContinueVerification,
                  };
              }
              i = c;
            } catch (i) {
              if (this.isActiveCreditVerification(e)) {
                let e = i instanceof p.FinanceAccountLinkingCancelledError;
                (e && a === d.FinanceCreditFunnelStep.AuthorizationFailed
                  ? n.record(d.FinanceCreditFunnelStep.AuthorizationCancelled)
                  : e || n.record(a),
                  e ||
                    ((t.copy = {
                      message:
                        j.default.financeAccountLinkingCreditVerificationError(),
                      action: k.CreditCopyAction.RetryVerification,
                    }),
                    r.isLoggingEnabled &&
                      console.warn(
                        `Finance credit verification could not be completed`,
                      )));
              }
              return;
            } finally {
              if (this.activeCreditVerification === e) {
                let e = this.clearCreditVerificationWork();
                (this.setState(
                  Object.assign(Object.assign({}, this.state), {
                    creditEligibility:
                      t.copy === void 0 && t.reportStatus === void 0
                        ? void 0
                        : this.state.creditEligibility,
                    creditScore: void 0,
                    hasCreditStatusLoadError:
                      t.pendingVerificationId !== void 0 && i === void 0,
                    isVerifyingCredit: !1,
                  }),
                ),
                  this.closeCreditVerification(e));
              }
            }
            i !== void 0 &&
              i.reportStatus === void 0 &&
              (i.status === m.FinanceCreditVerificationStatus.Connected ||
                i.status === m.FinanceCreditVerificationStatus.Pending) &&
              this.isCurrentCreditContext(e.context) &&
              (this.notifyCreditVerificationCompleted(
                e.context,
                i.status,
                i.retryable,
              ),
              this.refreshCreditConnection(e.context));
          }
        });
      }
      notifyCreditVerificationCompleted(e, t, n) {
        if (
          (0, y.isVersionAtLeast)(48) &&
          this.isCurrentFlowOwner() &&
          this.isCurrentCreditContext(e) &&
          (t !== m.FinanceCreditVerificationStatus.Connected ||
            !e.hasNotifiedConnected)
        ) {
          t === m.FinanceCreditVerificationStatus.Connected &&
            (e.hasNotifiedConnected = !0);
          try {
            e.host.onCreditVerificationCompleted(t, n);
          } catch {
            r.isLoggingEnabled &&
              console.warn(
                `Finance credit verification result could not be delivered to its host`,
              );
          }
        }
      }
      isActiveCreditVerification(e) {
        if (this.activeCreditVerification !== e) return !1;
        if (
          !this.isCurrentFlowOwner() ||
          !this.isCurrentCreditContext(e.context) ||
          this.state.selectedTab !== C.FinanceAccountLinkingTab.CreditScore
        ) {
          e.context.pendingVerificationId = void 0;
          let t = this.clearCreditVerificationWork();
          return (
            this.setState(
              Object.assign(Object.assign({}, this.state), {
                isVerifyingCredit: !1,
              }),
            ),
            this.closeCreditVerification(t),
            !1
          );
        }
        return !0;
      }
      clearCreditVerificationWork() {
        var e;
        let t = this.activeCreditVerification;
        ((this.activeCreditVerification = void 0),
          this.creditStatusPollTimer !== void 0 &&
            (clearTimeout(this.creditStatusPollTimer),
            (this.creditStatusPollTimer = void 0)),
          (this.activeCreditEligibilityRequest = void 0));
        let n = this.activeCreditScoreTask;
        return (
          (this.activeCreditScoreTask = void 0),
          n?.cancel(),
          (e = this.creditVerificationRepository) == null || e.cancel(),
          (this.creditStatusPollCount = 0),
          t !== void 0 && this.connectorAuthorization.cancel(),
          t
        );
      }
      closeCreditVerification(e) {
        var t, n;
        if (e?.isProviderRunning && (0, y.isVersionAtLeast)(60))
          try {
            (n = (t = e.context.host).closeCreditVerification) == null ||
              n.call(t);
          } catch {
            r.isLoggingEnabled &&
              console.warn(
                `Finance credit verification provider could not be closed`,
              );
          }
      }
      startAccountLinkingJourney() {
        (this.cancelAccountLinking(),
          (this.accountFunnel = new T.FinanceAccountLinkingFunnel(
            this.financeApi,
          )),
          (this.accountLinkingRepository =
            new p.FinanceAccountLinkingRepository(this.financeApi, {
              flowId: this.accountFunnel.flowId,
              platform: this.accountLinkingPlatform(),
              androidPackageName: this.androidPackageName,
            })),
          this.accountFunnel.start());
      }
      launchPlaidWhenReady(e, t) {
        return n.__awaiter(this, void 0, void 0, function* () {
          let n = this.context?.host,
            i = this.accountLinkingRepository;
          if (n !== void 0 && i !== void 0 && this.isActiveSession(e))
            try {
              if (
                (yield this.authorizeFinanceConnection(),
                !this.isActiveSession(e))
              )
                return;
              let r = yield i.session(t);
              if (!this.isActiveSession(e)) return;
              (0, y.isVersionAtLeast)(23) &&
                (this.metrics.record(
                  E.FinanceAccountLinkingCheckpoint.PlaidLaunchRequested,
                ),
                this.accountFunnel.record(
                  d.FinanceFunnelStep.PlaidLaunchRequested,
                ),
                n.openPlaidLink(
                  r.linkToken,
                  {
                    oauthStateId: r.oauthStateId,
                    financeKitSyncBehavior: r.financeKitSyncBehavior,
                  },
                  {
                    onSuccess: (t) => {
                      this.finishPlaidLink(e, r, t);
                    },
                    onExit: () => {
                      (this.isActiveSession(e) &&
                        (this.metrics.record(
                          E.FinanceAccountLinkingCheckpoint.PlaidExited,
                        ),
                        this.accountFunnel.record(
                          d.FinanceFunnelStep.PlaidExit,
                        )),
                        this.exitAccountLinking(e));
                    },
                  },
                ));
            } catch (t) {
              if (!this.isActiveSession(e)) return;
              (t instanceof p.FinanceAccountLinkingCancelledError ||
                (this.metrics.record(
                  E.FinanceAccountLinkingCheckpoint.LinkFailed,
                ),
                r.isLoggingEnabled &&
                  console.warn(`Finance account linking could not start`, {
                    error: t,
                  })),
                this.exitAccountLinking(e));
            }
        });
      }
      finishPlaidLink(e, t, i) {
        return n.__awaiter(this, void 0, void 0, function* () {
          let n = this.accountLinkingRepository;
          if (n !== void 0 && this.isActiveSession(e)) {
            (this.accountFunnel.record(d.FinanceFunnelStep.PlaidSuccess),
              this.setState(
                Object.assign(Object.assign({}, this.state), {
                  isConnectingAccounts: !0,
                }),
              ));
            try {
              let r = yield n.complete(t, i);
              this.isActiveSession(e) && this.finishAccountLinking(e, r);
            } catch (t) {
              this.isActiveSession(e) &&
                (t instanceof p.FinanceAccountLinkingCancelledError ||
                  (this.metrics.record(
                    E.FinanceAccountLinkingCheckpoint.LinkFailed,
                  ),
                  r.isLoggingEnabled &&
                    console.warn(
                      `Finance account-linking confirmation failed`,
                      { error: t },
                    )),
                this.exitAccountLinking(e));
            }
          }
        });
      }
      finishAccountLinking(e, t) {
        var n, r;
        if (!this.isActiveSession(e)) return;
        this.metrics.record(E.FinanceAccountLinkingCheckpoint.LinkCompleted);
        let i = t.map((e) => {
          let t = this.institutionSearch?.institutionNamed(e.name);
          return Object.assign(Object.assign({}, e), {
            logo: e.logo ?? t?.logo,
          });
        });
        ((this.activeLinkingSession = void 0),
          (n = this.accountLinkingRepository) == null || n.clearSession(),
          this.setState(
            Object.assign(Object.assign({}, this.state), {
              connectedInstitutions: i,
              connectingInstitutionId: void 0,
              isConnectingAccounts: !1,
            }),
          ),
          (0, y.isVersionAtLeast)(23) &&
            ((r = this.context?.host) == null ||
              r.onAccountsLinked(i.reduce((e, t) => e + t.accountCount, 0))));
      }
      exitAccountLinking(e) {
        var t;
        this.activeLinkingSession === e &&
          ((this.activeLinkingSession = void 0),
          (t = this.accountLinkingRepository) == null || t.clearSession(),
          this.setState(
            Object.assign(Object.assign({}, this.state), {
              connectingInstitutionId: void 0,
              isConnectingAccounts: !1,
            }),
          ));
      }
      isActiveSession(e) {
        return !this.hasDismissed && this.activeLinkingSession === e;
      }
      accountLinkingPlatform() {
        return b.Device.isWeb()
          ? f.FinanceAccountLinkingPlatform.Web
          : b.Device.isAndroid()
            ? f.FinanceAccountLinkingPlatform.Android
            : b.Device.isIOS()
              ? f.FinanceAccountLinkingPlatform.IOS
              : f.FinanceAccountLinkingPlatform.Web;
      }
      get androidPackageName() {
        if ((0, y.isVersionAtLeast)(20))
          return this.viewModel.androidPackageName;
      }
      get platformServices() {
        if ((0, y.isVersionAtLeast)(23)) return this.context?.platformServices;
      }
      get linkingEntrypoint() {
        return (0, y.isVersionAtLeast)(218)
          ? this.viewModel.trackingContext?.entrypoint
          : void 0;
      }
      get creditVerificationHost() {
        if ((0, y.isVersionAtLeast)(63))
          return this.context?.creditVerificationHost;
      }
      authorizeFinanceConnection() {
        return n.__awaiter(this, void 0, void 0, function* () {
          if (
            (0, y.isVersionAtLeast)(66) &&
            this.connectorAuthorizationHost !== void 0
          ) {
            let e = this.financeApiService;
            if (e === void 0)
              throw Error(
                `Finance connection authorization requires an authenticated platform host`,
              );
            yield this.connectorAuthorization.authorize(
              e,
              this.connectorAuthorizationHost,
            );
          }
        });
      }
      get creditVerificationCopy() {
        return this.state.creditEligibility?.requiresBureauContact
          ? {
              message:
                j.default.financeAccountLinkingCreditVerificationBureauContact(),
            }
          : this.creditVerificationContext?.copy;
      }
      get creditVerificationState() {
        if (this.creditVerificationContext === void 0)
          return k.FinanceCreditVerificationState.UpdateRequired;
        let e = this.state.creditEligibility;
        if (e?.pendingDeletion) return k.FinanceCreditVerificationState.Blocked;
        switch (this.creditVerificationContext.reportStatus) {
          case m.FinanceCreditReportStatus.Failed:
            return k.FinanceCreditVerificationState.ReportFailed;
          case m.FinanceCreditReportStatus.Unknown:
            return k.FinanceCreditVerificationState.Blocked;
        }
        if (e === void 0)
          return this.creditVerificationContext?.copy === void 0
            ? k.FinanceCreditVerificationState.Blocked
            : k.FinanceCreditVerificationState.Available;
        switch (e.connectionStatus) {
          case m.FinanceCreditVerificationConnectionStatus.Connected:
            return k.FinanceCreditVerificationState.Connected;
          case m.FinanceCreditVerificationConnectionStatus.Pending:
            return e.retryable
              ? k.FinanceCreditVerificationState.Preparing
              : k.FinanceCreditVerificationState.Available;
          case m.FinanceCreditVerificationConnectionStatus.NotConnected:
            return k.FinanceCreditVerificationState.Available;
          case m.FinanceCreditVerificationConnectionStatus.Unknown:
            return k.FinanceCreditVerificationState.Blocked;
        }
      }
      get isCreditVerificationAllowed() {
        return (
          this.creditVerificationContext !== void 0 &&
          this.isCurrentCreditContext(this.creditVerificationContext) &&
          this.state.selectedTab === C.FinanceAccountLinkingTab.CreditScore &&
          (this.state.hasCreditStatusLoadError
            ? this.creditVerificationContext.pendingVerificationId !== void 0 &&
              !this.creditVerificationContext.isReportPreparing
            : this.creditVerificationState ===
              k.FinanceCreditVerificationState.Available)
        );
      }
      isFirstPartyAccountLinkingEnabled() {
        try {
          return (
            this.platformServices?.experimentService?.isFeatureFlagEnabled(
              M,
            ) === !0
          );
        } catch {
          return (
            r.isLoggingEnabled &&
              console.warn(
                `Finance first-party account-linking flag could not be read`,
              ),
            !1
          );
        }
      }
      get canShowCredit() {
        return this.requestedCredit || this.isCreditDiscoveryEnabled;
      }
      reportCreditRoute(e) {
        this.requestedCredit && this.metrics.record(e);
      }
      get isCreditDiscoveryEnabled() {
        let e = this.platformServices?.experimentService;
        if (e === void 0)
          return (
            (0, y.isVersionAtLeast)(48) &&
            this.creditVerificationHost !== void 0
          );
        try {
          return e.isFeatureFlagEnabled(ae) === !0;
        } catch {
          return !1;
        }
      }
      get supportsManualAccountChat() {
        return (0, y.isVersionAtLeast)(68)
          ? this.context?.manualAccountChatHost !== void 0
          : !1;
      }
      get canOpenCreditScoreChat() {
        return (
          this.supportsManualAccountChat && this.state.creditScore !== void 0
        );
      }
      currentInstitutionSearch() {
        return this.isCurrentFlowOwner() ? this.institutionSearch : void 0;
      }
      cancelAccountLinking() {
        var e;
        let t = this.activeLinkingSession;
        ((this.activeLinkingSession = void 0),
          (e = this.accountLinkingRepository) == null || e.cancel(),
          t !== void 0 && this.connectorAuthorization.cancel());
      }
    };
    function se(e) {
      switch (e) {
        case m.FinanceCreditVerificationStatus.Connected:
          return d.FinanceCreditFunnelStep.CompletionConnected;
        case m.FinanceCreditVerificationStatus.Pending:
          return d.FinanceCreditFunnelStep.CompletionPending;
        case m.FinanceCreditVerificationStatus.Failed:
          return d.FinanceCreditFunnelStep.CompletionFailed;
        case m.FinanceCreditVerificationStatus.Expired:
          return d.FinanceCreditFunnelStep.CompletionExpired;
        case m.FinanceCreditVerificationStatus.RequiresAction:
          return d.FinanceCreditFunnelStep.CompletionRequiresAction;
        case m.FinanceCreditVerificationStatus.Unknown:
          return d.FinanceCreditFunnelStep.CompletionError;
      }
    }
    function ce(e, t) {
      switch (e) {
        case C.FinanceAccountLinkingTab.CreditScore:
          return C.FinanceAccountLinkingTab.CreditScore;
        case C.FinanceAccountLinkingTab.ManualAccounts:
          return t
            ? C.FinanceAccountLinkingTab.ManualAccounts
            : C.FinanceAccountLinkingTab.Accounts;
        default:
          return C.FinanceAccountLinkingTab.Accounts;
      }
    }
    var le = {
      root: new x.Style({
        backgroundColor: _.OAIColor.BgPrimary,
        flexDirection: `column`,
        flexGrow: 1,
        height: `100%`,
        paddingTop: _.OAISpacing.Three,
        width: `100%`,
      }),
    };
  });
function K(e) {
  let t = (0, Gt.c)(40),
    {
      accountId: n,
      userId: r,
      authorize: i,
      signal: a,
      initialTab: c,
      returnTo: l,
      startOnboarding: u,
      onConnected: d,
      onClose: f,
    } = e,
    p = ie(s),
    m = v(),
    { isPending: h } = C(Ge, m.locale),
    g = ne(),
    _ = ae(),
    y = le(),
    b = ce(y),
    x;
  t[0] === b ? (x = t[1]) : ((x = () => b), (t[0] = b), (t[1] = x));
  let w = re(x),
    T = (0, X.useRef)(null),
    D;
  t[2] === a.aborted
    ? (D = t[3])
    : ((D = () => (a.aborted ? null : T.current)),
      (t[2] = a.aborted),
      (t[3] = D));
  let O = re(D),
    k;
  t[4] !== n ||
  t[5] !== i ||
  t[6] !== O ||
  t[7] !== w ||
  t[8] !== m ||
  t[9] !== g ||
  t[10] !== f ||
  t[11] !== d ||
  t[12] !== l ||
  t[13] !== p ||
  t[14] !== a ||
  t[15] !== u ||
  t[16] !== _ ||
  t[17] !== r
    ? ((k = () => {
        let e = () => {
            a.aborted ||
              p.queryClient.invalidateQueries({
                queryKey: [`personal-finance`, n],
              });
          },
          t,
          o,
          s = !1,
          c = ot({
            getContainer: O,
            getTheme: w,
            runVerification: async (e) => {
              let t = await at(e);
              return (t.verificationId != null && (s = !0), t);
            },
            label: m.formatMessage({
              id: `personalFinance.creditScoreLink.verificationLabel`,
              defaultMessage: `Experian identity verification`,
              description: `Accessible label for the provider-hosted identity verification form inside the Finances credit-score connection dialog`,
            }),
            onCompleted: (t, r) => {
              a.aborted ||
                (t !== `connected` && t !== `pending`) ||
                (p.query
                  .snapshot(se, n)
                  .setData((e) =>
                    e == null
                      ? e
                      : { ...e, connection_status: t, retryable: r },
                  ),
                e(),
                s && d(`creditScore`));
            },
          });
        return {
          host: {
            dismiss: f,
            onAccountsLinked: () => {
              a.aborted || (e(), d(`accounts`));
            },
            openPlaidLink: (e, t, r) => {
              if (a.aborted) {
                r.onExit();
                return;
              }
              (o?.abort(), (o = new AbortController()));
              let i = AbortSignal.any([a, o.signal]);
              Je(p, {
                accountId: n,
                linkToken: e,
                oauthStateId: t.oauthStateId,
                returnTo: l,
                startOnboarding: u,
                signal: i,
              })
                .catch(Ut)
                .then((e) => {
                  i.aborted ||
                    (e?.type === `completed`
                      ? r.onSuccess(e.publicToken)
                      : r.onExit());
                });
            },
          },
          manualAccountChatHost: {
            openManualAccountChat: (e, t) => {
              if (a.aborted) return;
              let i = new AbortController(),
                o = p.watch((e) => {
                  let { get: t } = e,
                    a = t(te);
                  (a.authLoading ||
                    a.accountLoading ||
                    a.authenticatedAccountId !== n ||
                    a.authenticatedUserId !== r) &&
                    i.abort();
                });
              (f(),
                Ze(p, {
                  accountId: n,
                  prompt: t,
                  signal: i.signal,
                  requireServerConversation: !0,
                })
                  .catch(J)
                  .then((e) => {
                    i.signal.aborted ||
                      (e == null
                        ? p.get(S).danger(
                            m.formatMessage({
                              id: `personalFinance.creditScoreLink.chatError`,
                              defaultMessage: `Your Finances chat couldn’t be started`,
                              description: `Error toast when a user chooses to discuss their credit score or add a manual account and the Finances chat cannot be started`,
                            }),
                            {
                              errorAnalytics: {
                                toastId: `personalFinance.creditScoreLink.chatError`,
                              },
                            },
                          )
                        : g(E(e)));
                  })
                  .finally(o));
            },
          },
          creditVerificationHost: c,
          connectorAuthorizationHost: {
            async authorizeFinancesConnector() {
              t = new AbortController();
              let e = t,
                n = await i(e.signal).catch(Ht);
              return a.aborted || e.signal.aborted ? 1 : n ? 0 : 2;
            },
            cancelFinancesConnectorAuthorization: () => t?.abort(),
          },
          platformServices: {
            apiService: Be({ accountId: n, userId: r, signal: a }),
            experimentService: Le(_),
          },
        };
      }),
      (t[4] = n),
      (t[5] = i),
      (t[6] = O),
      (t[7] = w),
      (t[8] = m),
      (t[9] = g),
      (t[10] = f),
      (t[11] = d),
      (t[12] = l),
      (t[13] = p),
      (t[14] = a),
      (t[15] = u),
      (t[16] = _),
      (t[17] = r),
      (t[18] = k))
    : (k = t[18]);
  let [A] = (0, X.useState)(k),
    { closeCreditVerification: j } = A.creditVerificationHost,
    M,
    oe;
  (t[19] !== j || t[20] !== a
    ? ((M = () => {
        if (a.aborted) {
          j();
          return;
        }
        a.addEventListener(`abort`, j, { once: !0 });
        let e = q;
        return (
          window.addEventListener(`message`, e, { capture: !0, signal: a }),
          () => {
            (a.removeEventListener(`abort`, j),
              window.removeEventListener(`message`, e, !0));
          }
        );
      }),
      (oe = [j, a]),
      (t[19] = j),
      (t[20] = a),
      (t[21] = M),
      (t[22] = oe))
    : ((M = t[21]), (oe = t[22])),
    (0, X.useEffect)(M, oe));
  let N;
  t[23] === m
    ? (N = t[24])
    : ((N = m.formatMessage({
        id: `personalFinance.creditScoreLink.dialog.title`,
        defaultMessage: `Connect finances`,
        description: `Accessible title for the Finance dialog where users connect bank accounts, credit scores, and manually added assets. Short dialog title.`,
      })),
      (t[23] = m),
      (t[24] = N));
  let P;
  t[25] === N
    ? (P = t[26])
    : ((P = {
        className: `overscroll-contain`,
        onWheel: Wt,
        onTouchMove: Wt,
        "aria-label": N,
        "aria-labelledby": void 0,
        "aria-describedby": void 0,
      }),
      (t[25] = N),
      (t[26] = P));
  let F;
  t[27] !== A || t[28] !== c || t[29] !== h || t[30] !== b
    ? ((F = h
        ? (0, Z.jsx)(o, { className: `icon-sm` })
        : (0, Z.jsx)(Kt, {
            context: A,
            darkModeOverride: b === `dark`,
            hostProps: { className: `h-full min-h-0 w-full` },
            initialTab: c,
            isDarkMode: b === `dark`,
            limit: 20,
          })),
      (t[27] = A),
      (t[28] = c),
      (t[29] = h),
      (t[30] = b),
      (t[31] = F))
    : (F = t[31]);
  let I;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, Z.jsx)(`div`, {
        ref: T,
        className: `absolute inset-0 z-10 overflow-auto bg-surface empty:hidden`,
      })),
      (t[32] = I))
    : (I = t[32]);
  let L;
  t[33] === F
    ? (L = t[34])
    : ((L = (0, Z.jsxs)(`div`, {
        className: `relative h-full`,
        children: [F, I],
      })),
      (t[33] = F),
      (t[34] = L));
  let ue;
  return (
    t[35] !== h || t[36] !== f || t[37] !== L || t[38] !== P
      ? ((ue = (0, Z.jsx)(ee, {
          open: !0,
          showDialogClose: h,
          size: `appLauncher`,
          widthHint: 600,
          contentProps: P,
          onOpenChange: f,
          children: L,
        })),
        (t[35] = h),
        (t[36] = f),
        (t[37] = L),
        (t[38] = P),
        (t[39] = ue))
      : (ue = t[39]),
    ue
  );
}
function q(e) {
  return $e(e);
}
function Ht() {
  return !1;
}
function J() {
  return null;
}
function Ut() {
  return null;
}
function Wt(e) {
  e.target instanceof Element &&
    e.target.closest(`[role="dialog"]`) === e.currentTarget &&
    e.stopPropagation();
}
var Gt, Y, X, Z, Kt;
function qt() {
  return (qt = t(() => {
    ((Gt = M()),
      ut(),
      (Y = Vt()),
      De(),
      O(),
      (X = T()),
      m(),
      x(),
      k(),
      A(),
      oe(),
      u(),
      y(),
      f(),
      l(),
      F(),
      w(),
      Re(),
      Pe(),
      qe(),
      Ke(),
      Ye(),
      P(),
      He(),
      (Z = D()),
      (Kt = we(Y.FinanceAccountLinkingFlowComponent)));
  }))();
}
async function Q(e, t) {
  return (await Yt(e, t, !1))?.closed ?? !1;
}
async function Jt(e, t) {
  return (await Yt(e, { ...t, initialTab: `creditScore` }, !0)) != null;
}
async function Yt(
  e,
  {
    accountId: t,
    signal: n,
    initialTab: r,
    returnTo: i,
    startOnboarding: o,
    onConversationStarted: s,
  },
  c,
) {
  if (p(e, K)) return;
  let {
    accountUserId: l,
    accountStructure: u,
    authenticatedUserId: d,
  } = e.get(te);
  if (l == null || d == null || n.aborted) return;
  let f = u === `personal` ? l.split(`__`)[0] : l,
    m = new AbortController(),
    g = b(),
    v = !1,
    y = !1,
    x = !1,
    S = () => {
      m.signal.aborted ||
        (m.abort(),
        g.resolve(v && (c || !n.aborted)),
        n.removeEventListener(`abort`, S),
        y && h(e, K));
    };
  c || n.addEventListener(`abort`, S, { once: !0 });
  let ee = e.watch(({ get: e }) => {
    let n = e(te);
    (n.authLoading ||
      n.accountLoading ||
      n.authenticatedAccountId !== t ||
      n.authenticatedUserId !== d ||
      n.accountUserId !== l) &&
      ((v = !1), S());
  });
  if (
    (m.signal.addEventListener(`abort`, ee, { once: !0 }), m.signal.aborted)
  ) {
    ee();
    return;
  }
  let C = async (e) => {
    let { links: n } = await a.safePost(
      `/aip/connectors/links/list_accessible`,
      {
        requestBody: { principals: [], link_refresh_strategy: `NONE` },
        additionalHeaders: {
          "OAI-Product-Sku": `CONNECTOR_SETTING`,
          "ChatGPT-Account-ID": t,
        },
        expectedIdentity: { accountId: t, userId: d },
        signal: AbortSignal.any([m.signal, e]),
      },
    );
    return n.some(
      (e) =>
        e.connector_id === `connector_693864f100e4819093e6ed9b651239f1` &&
        e.auth_status === `ACTIVE` &&
        !e.id.startsWith(`implicit_link::`) &&
        e.owners.some((e) => e.type === `USER` && e.id === f),
    );
  };
  try {
    if (!(await C(n)) || n.aborted || m.signal.aborted || p(e, K)) {
      S();
      return;
    }
    ((y = !0),
      _(e, K, {
        accountId: t,
        userId: d,
        authorize: C,
        initialTab: r,
        returnTo: i,
        startOnboarding: o,
        onConnected: (n) => {
          ((v = !0),
            n === `accounts` &&
              o &&
              !x &&
              ((x = !0),
              Qe(e, {
                accountId: t,
                signal: m.signal,
                onConversationStarted: s,
              })
                .then(S)
                .catch((e) => {
                  m.signal.aborted || (g.reject(e), S());
                })));
        },
        signal: m.signal,
        onClose: S,
      }));
    let a = e.watch((e) => {
      p(e, K) || S();
    });
    return (
      m.signal.addEventListener(`abort`, a, { once: !0 }),
      { closed: g.promise }
    );
  } catch (e) {
    let t = n.aborted || m.signal.aborted;
    if ((S(), t)) return;
    throw e;
  }
}
function Xt() {
  return (Xt = t(() => {
    (N(), k(), c(), d(), qt(), j(), Xe());
  }))();
}
Xt();
export {
  Q as openPersonalFinanceAccountLinking,
  Jt as openPersonalFinanceCreditScore,
};
//# sourceMappingURL=account-linking-c99d5bcfb99a.js.map
