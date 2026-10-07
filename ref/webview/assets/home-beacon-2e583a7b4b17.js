const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./account-linking-c99d5bcfb99a.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./CompilerIntrinsics-6c455d02932c.js",
      "./LocaleResolver-18772a29cc05.js",
      "./src-6fce1607dcba.js",
      "./Buffer-894a440955a0.js",
      "./CancelablePromise-1b4ea2c20d28.js",
      "./experiment-service-ac280e4df6ad.js",
      "./valdi-locale-27295dfc111c.js",
      "./plaid-link-172809e4c5d5.js",
      "./plaid-link-fb2ecd2502fa.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $un as n,
  BPt as r,
  GJt as i,
  GV as a,
  IKt as o,
  KH as s,
  KJt as c,
  KNt as l,
  Oin as u,
  PKt as d,
  QMt as f,
  Qun as ee,
  RKt as te,
  Rin as p,
  UPt as m,
  YH as h,
  YPt as g,
  YV as _,
  ZRt as v,
  cbt as ne,
  eNt as y,
  eln as b,
  f7t as x,
  fbt as S,
  ikt as C,
  m7t as re,
  mkt as w,
  nNt as ie,
  pbt as T,
  qG as ae,
  sbt as E,
  sfn as D,
  tH as O,
  vYt as k,
  zPt as A,
} from "./app-shared-122c56612a72.js";
import {
  Bbt as j,
  Ebt as M,
  Ekt as N,
  JB as P,
  MEt as F,
  Mrn as I,
  Nrn as L,
  Vbt as R,
  YB as z,
  brn as B,
  jbt as V,
  l6 as oe,
  qPt as H,
  u6 as U,
  yrn as W,
  zbt as G,
} from "./app-initial-69cd8dbddec5.js";
import { n as K, s as q } from "./chatgpt_finance-6f5d98dfb009.js";
import {
  f as se,
  n as ce,
  p as le,
  r as ue,
} from "./plaid-link-172809e4c5d5.js";
function J(e) {
  let t = (0, Y.c)(14),
    { onConnected: n, onClose: r } = e,
    a = re(i),
    o = p(),
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = S(
        o.formatMessage({
          id: `personalFinance.accounts.connectorName`,
          defaultMessage: `ChatGPT Personal Finance`,
          description: `Display name of the first-party ChatGPT Personal Finance app shown in the existing Codex connector consent and privacy-disclosure dialog`,
        }),
      )),
      (t[0] = o),
      (t[1] = s));
  let c;
  t[2] === a
    ? (c = t[3])
    : ((c = (e) => {
        let { app: t } = e;
        return a.get(R).createConnectorLink(t.id, t.name, `CONNECTOR_SETTING`);
      }),
      (t[2] = a),
      (t[3] = c));
  let l;
  t[4] !== n || t[5] !== a
    ? ((l = () => {
        (a.query.invalidate(oe, a.get(C)), n());
      }),
      (t[4] = n),
      (t[5] = a),
      (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] === r
    ? (u = t[8])
    : ((u = (e) => {
        e || r();
      }),
      (t[7] = r),
      (t[8] = u));
  let d;
  return (
    t[9] !== s || t[10] !== c || t[11] !== l || t[12] !== u
      ? ((d = (0, X.jsx)(P, {
          app: s,
          authTypeOverride: `NONE`,
          connectApp: c,
          postConnectSource: null,
          showResultToasts: !1,
          onConnected: l,
          onOpenChange: u,
        })),
        (t[9] = s),
        (t[10] = c),
        (t[11] = l),
        (t[12] = u),
        (t[13] = d))
      : (d = t[13]),
    d
  );
}
var Y, X;
function Z() {
  return (Z = e(() => {
    ((Y = D()), x(), u(), w(), c(), z(), U(), j(), T(), (X = b()));
  }))();
}
async function Q(
  e,
  {
    accountId: n,
    accountType: i,
    beacon: o,
    onConversationStarted: c,
    signal: l,
    suppressAnalytics: u,
  },
) {
  let f = e.get(r),
    p = i === `credit_score`,
    m = () => !l.aborted && e.get(C) === n;
  try {
    let r = await e.query.getOrFetch(G, n);
    if (
      !m() ||
      r?.finances !== !0 ||
      e.get(ie, `4135903789`) ||
      !e.get(y, `4135903789`) ||
      e.get(V, n)
    )
      return !1;
    let i = await s(e, {
      productContext: `chatgpt`,
      signal: l,
      surface: `finance`,
    });
    if (!m()) return !1;
    let h = i.find(
      (e) =>
        e.canonicalAppId != null &&
        ae(e.canonicalAppId) === `connector_693864f100e4819093e6ed9b651239f1`,
    );
    if (
      h?.plugin.availability === `DISABLED_BY_ADMIN` ||
      h?.plugin.installPolicy === `NOT_AVAILABLE` ||
      h?.plugin.disabledReason === `plan_not_eligible`
    )
      throw Error(`Finances is unavailable for this account`);
    if (!h?.plugin.enabled) {
      let t = await I(e, E);
      if (
        !m() ||
        t == null ||
        !(await new Promise((n) => {
          if (
            !B(
              e,
              {
                displayName: t.displayName,
                remotePluginId: t.pluginId,
                remoteMarketplaceName: `chatgpt-workspace`,
              },
              {
                hostId: `local`,
                onSuccess: () => {
                  n(!0);
                },
                onCancel: () => n(!1),
                onError: () => n(!1),
              },
            )
          ) {
            n(!1);
            return;
          }
          let r = e.get(O);
          l.addEventListener(
            `abort`,
            () => {
              let t = e.get(O);
              (t.kind !== `closed` &&
                r.kind !== `closed` &&
                t.requestId === r.requestId &&
                e.set(O, a(t)),
                n(!1));
            },
            { once: !0 },
          );
        })) ||
        !m()
      )
        return !1;
    }
    let { link: g } = await e.get(R).getConnectorLink(E, `CONNECTOR_SETTING`);
    if (!m()) return !1;
    if (g?.auth_status !== `ACTIVE`) {
      let t = await new Promise((t) => {
        (te(e, J, { onConnected: () => t(!0), onClose: () => t(!1) }),
          l.addEventListener(
            `abort`,
            () => {
              (d(e, J), t(!1));
            },
            { once: !0 },
          ));
      });
      if ((d(e, J), !t || !m())) return !1;
    }
    if (p) {
      let { openPersonalFinanceCreditScore: t } = await ee(
        async () => {
          let { openPersonalFinanceCreditScore: e } = await import(
            `./account-linking-c99d5bcfb99a.js`
          );
          return { openPersonalFinanceCreditScore: e };
        },
        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
        import.meta.url,
      );
      return await t(e, { accountId: n, signal: l });
    }
    if (!(await ue(e, { accountId: n, signal: l })) || !m()) return !1;
    let _ = f.formatMessage({
        id: `personalFinance.homeBeacon.onboardingPrompt`,
        defaultMessage: `What can I do with my newly connected accounts once they finish syncing?`,
        description: `User message submitted after connecting bank accounts from a Finance homepage banner or modal, asking ChatGPT to explain how the connected accounts can be used`,
      }),
      v = await le(e, {
        accountId: n,
        forceOnboarding: !0,
        prompt: _,
        requireServerConversation: !0,
        signal: l,
        userCompletionMessages: N({
          prompt: _,
          systemHints: [ne],
          messageMetadata: {
            starter_prompt_id: `finance-onboarding-connect-ledger`,
            suggestion_type: `starter`,
          },
        }),
      });
    return v == null || !m()
      ? !1
      : (u ||
          t(e, K, {
            surfaceName: `home`,
            entrypoint: H(o) ? `homepage_banner` : `homepage_modal`,
            step: `account_linking`,
            provider: `plaid`,
            result: `success`,
          }),
        c(v),
        !0);
  } catch {
    return (
      m() &&
        e.get(g).danger(
          f.formatMessage({
            id: `personalFinance.homeBeacon.connectionError`,
            defaultMessage: `Couldn’t finish setting up Finances. Please try again.`,
            description: `Error toast when connecting accounts or starting the Finance onboarding conversation from a homepage banner or modal fails`,
          }),
          {
            errorAnalytics: {
              toastId: `personalFinance.homeBeacon.connectionError`,
            },
          },
        ),
      !1
    );
  }
}
function $() {
  return ($ = e(() => {
    (q(),
      k(),
      w(),
      F(),
      o(),
      m(),
      A(),
      _(),
      L(),
      W(),
      h(),
      v(),
      l(),
      f(),
      j(),
      T(),
      se(),
      Z(),
      ce(),
      M(),
      n());
  }))();
}
$();
export { Q as connectPersonalFinanceFromHomeBeacon };
//# sourceMappingURL=home-beacon-2e583a7b4b17.js.map
