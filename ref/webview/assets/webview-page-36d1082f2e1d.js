import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  B5t as n,
  CMt as r,
  FG as i,
  G0t as a,
  GDt as o,
  GJt as s,
  HMt as c,
  Hcn as l,
  Hdn as u,
  KDt as d,
  KJt as f,
  L7t as p,
  ME as m,
  N5t as ee,
  Nin as h,
  Oin as g,
  PE as _,
  PG as v,
  RM as te,
  Rdn as y,
  Ucn as b,
  XMt as x,
  Y5t as S,
  YMt as C,
  _7t as w,
  cfn as T,
  d7t as ne,
  eln as E,
  f7t as D,
  kDt as re,
  m7t as ie,
  n7t as ae,
  ndn as oe,
  nv as O,
  qMt as se,
  sfn as k,
  tdn as A,
  tv as j,
  udn as M,
  vYt as N,
  xMt as ce,
  y7t as P,
  zM as F,
} from "./app-shared-122c56612a72.js";
import {
  B0t as I,
  BWt as L,
  HGt as R,
  RWt as z,
  VGt as le,
  aGt as B,
  ett as ue,
  eyn as V,
  q0t as de,
  tyn as H,
} from "./app-initial-69cd8dbddec5.js";
import { n as fe, t as pe } from "./surface-59ec0eaa8600.js";
import { n as me, t as U } from "./analytics-9d1b45125117.js";
function he(e) {
  let t = (0, W.c)(14),
    { accountId: n, onRetry: r } = e,
    i = ie(s),
    a,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, G.jsx)(h, {
        id: `workspaceSettings.webview.loadFailed`,
        defaultMessage: `Couldn't load workspace settings`,
        description: `Title shown in Codex when the authenticated workspace-settings page still cannot load after automatic retries`,
      })),
      (o = (0, G.jsx)(h, {
        id: `workspaceSettings.webview.loadFailed.description`,
        defaultMessage: `Try again or open this workspace's settings in your browser`,
        description: `Recovery guidance for a workspace administrator when embedded settings fail to load; the browser action opens the same workspace`,
      })),
      (t[0] = a),
      (t[1] = o))
    : ((a = t[0]), (o = t[1]));
  let c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, G.jsx)(h, {
        id: `workspaceSettings.webview.retry`,
        defaultMessage: `Try again`,
        description: `Button that retries loading the current workspace's settings inside Codex after an embedded-page failure`,
      })),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] === r
    ? (l = t[4])
    : ((l = (0, G.jsx)(m, { color: `primary`, onClick: r, children: c })),
      (t[3] = r),
      (t[4] = l));
  let u;
  t[5] !== n || t[6] !== i
    ? ((u = (e) => {
        me(i, {
          action: `browser_fallback_requested`,
          destination: `browser_link`,
        });
        let t = new URL(L);
        (t.searchParams.set(`account_id`, n),
          H({
            event: e,
            href: t.toString(),
            initiator: `open_in_browser_bridge`,
            openTarget: `external-browser`,
          }));
      }),
      (t[5] = n),
      (t[6] = i),
      (t[7] = u))
    : (u = t[7]);
  let d;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, G.jsx)(h, {
        id: `workspaceSettings.webview.openInBrowser`,
        defaultMessage: `Open in browser`,
        description: `Button that opens the same workspace's settings in the external browser when the embedded settings page cannot load`,
      })),
      (t[8] = d))
    : (d = t[8]);
  let f;
  t[9] === u
    ? (f = t[10])
    : ((f = (0, G.jsx)(m, { color: `secondary`, onClick: u, children: d })),
      (t[9] = u),
      (t[10] = f));
  let p;
  return (
    t[11] !== l || t[12] !== f
      ? ((p = (0, G.jsx)(j, {
          className: `select-none`,
          icon: null,
          title: a,
          description: o,
          actions: (0, G.jsxs)(G.Fragment, { children: [l, f] }),
        })),
        (t[11] = l),
        (t[12] = f),
        (t[13] = p))
      : (p = t[13]),
    p
  );
}
var W, G;
function K() {
  return (K = e(() => {
    ((W = k()), D(), g(), B(), _(), O(), V(), f(), U(), (G = E()));
  }))();
}
function ge() {
  let e = (0, Ce.c)(2),
    [t] = ne(),
    r;
  return (
    e[0] === t
      ? (r = e[1])
      : ((r = be(t) == null ? (0, Z.jsx)(n, { to: `/`, replace: !0 }) : null),
        (e[0] = t),
        (e[1] = r)),
    r
  );
}
function q() {
  let e = (0, Ce.c)(73),
    t = ie(s),
    { authMethod: a, isLoading: o, userId: c } = i(),
    { data: u, isLoading: f } = de(),
    p = ae(),
    m;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = { disableExposureLog: !0 }), (e[0] = m))
    : (m = e[0]);
  let ee = C(Ae, m),
    h = x(),
    g = se(),
    _;
  e[1] === g
    ? (_ = e[2])
    : ((_ = g.getContext().user.customIDs?.workspace_id),
      (e[1] = g),
      (e[2] = _));
  let v = _,
    te = u?.id,
    y;
  e[3] !== te || e[4] !== c
    ? ((y = ye({ accountId: te, userId: c })),
      (e[3] = te),
      (e[4] = c),
      (e[5] = y))
    : (y = e[5]);
  let b = y,
    S;
  e[6] !== p.pathname || e[7] !== p.search
    ? ((S =
        p.pathname === `/workspace-settings/web`
          ? (be(new URLSearchParams(p.search))?.accountId ?? null)
          : null),
      (e[6] = p.pathname),
      (e[7] = p.search),
      (e[8] = S))
    : (S = e[8]);
  let T = S,
    ne =
      !r() &&
      a === `chatgpt` &&
      !o &&
      c != null &&
      !h &&
      u?.structure === `workspace` &&
      u.plan_type !== `quorum` &&
      v === u.id &&
      ee.get(`enable_workspace_settings_webview`, !1)
        ? u.id
        : null,
    E = o || f || h,
    D = !E && T === ne ? T : null,
    O = D,
    k;
  e[9] !== O || e[10] !== g || e[11] !== v
    ? ((k =
        (O != null &&
          v === O &&
          g
            .getDynamicConfig(`762342243`, { disableExposureLog: !0 })
            .get(`override`, ``)
            .trim()
            .toLowerCase()) ||
        void 0),
      (e[9] = O),
      (e[10] = g),
      (e[11] = v),
      (e[12] = k))
    : (k = e[12]);
  let A = k,
    j = w($, b),
    M = O != null && j.accountId === O && j.userId === c,
    N = M ? j.generation : j.generation + 1,
    ce = (0, X.useRef)(null),
    P,
    F;
  (e[13] !== b || e[14] !== D
    ? ((P = () => (
        oe.dispatchMessage(`workspace-settings-webview-presentation-changed`, {
          partition: b,
          presented: D != null,
        }),
        () => {
          oe.dispatchMessage(
            `workspace-settings-webview-presentation-changed`,
            { partition: b, presented: !1 },
          );
        }
      )),
      (F = [b, D]),
      (e[13] = b),
      (e[14] = D),
      (e[15] = P),
      (e[16] = F))
    : ((P = e[15]), (F = e[16])),
    (0, X.useLayoutEffect)(P, F));
  let I, L;
  (e[17] !== O ||
  e[18] !== N ||
  e[19] !== o ||
  e[20] !== f ||
  e[21] !== h ||
  e[22] !== b ||
  e[23] !== t ||
  e[24] !== c
    ? ((I = () => {
        let e = t.get($, b);
        if (O == null) {
          e.accountId != null &&
            !o &&
            !f &&
            !h &&
            t.set($, b, {
              accountId: null,
              failedAttemptCount: 0,
              generation: e.generation + 1,
              loadState: `loading`,
              userId: void 0,
            });
          return;
        }
        (e.accountId !== O || e.userId !== c) &&
          t.set($, b, {
            accountId: O,
            failedAttemptCount: 0,
            generation: N,
            loadState: `loading`,
            userId: c,
          });
      }),
      (L = [O, N, o, f, h, b, t, c]),
      (e[17] = O),
      (e[18] = N),
      (e[19] = o),
      (e[20] = f),
      (e[21] = h),
      (e[22] = b),
      (e[23] = t),
      (e[24] = c),
      (e[25] = I),
      (e[26] = L))
    : ((I = e[25]), (L = e[26])),
    (0, X.useLayoutEffect)(I, L));
  let R, z;
  (e[27] !== b || e[28] !== D || e[29] !== t || e[30] !== c
    ? ((R = () => {
        let e = ce.current,
          n = D != null && e !== D;
        if (
          ((ce.current = D),
          e != null &&
            e !== D &&
            t.queryClient
              .cancelQueries({ queryKey: [`accounts`, `settings`, e] })
              .then(() => d(e))
              .catch(_e)
              .then(() => t.query.invalidate(re, e)),
          !n)
        )
          return;
        let r = t.get($, b);
        if (
          r.accountId !== D ||
          r.userId !== c ||
          r.loadState !== `failed` ||
          r.failedAttemptCount < Q
        )
          return;
        let i = {
          ...r,
          failedAttemptCount: 0,
          generation: r.generation + 1,
          loadState: `loading`,
        };
        t.set($, b, i);
      }),
      (z = [b, D, t, c]),
      (e[27] = b),
      (e[28] = D),
      (e[29] = t),
      (e[30] = c),
      (e[31] = R),
      (e[32] = z))
    : ((R = e[31]), (z = e[32])),
    (0, X.useLayoutEffect)(R, z));
  let B;
  e[33] !== O || e[34] !== N || e[35] !== b || e[36] !== t || e[37] !== c
    ? ((B = (e, n) => {
        let r = t.get($, b);
        if (
          r.accountId === O &&
          r.generation === N &&
          r.userId === c &&
          r.loadState !== e &&
          !(
            e === `loading` &&
            r.loadState === `failed` &&
            r.failedAttemptCount >= Q
          )
        ) {
          if (e === `failed` || e === `ready`) {
            let i = r.failedAttemptCount + +(e === `failed`);
            me(t, {
              action: e === `failed` ? `webview_failed` : `webview_ready`,
              destination: `embedded_webview`,
              failedAttemptCount: i,
              retriesExhausted: e === `failed` ? i >= Q : void 0,
              failure: n,
            });
          }
          t.set($, b, {
            ...r,
            failedAttemptCount:
              e === `failed`
                ? r.failedAttemptCount + 1
                : e === `ready`
                  ? 0
                  : r.failedAttemptCount,
            loadState: e,
          });
        }
      }),
      (e[33] = O),
      (e[34] = N),
      (e[35] = b),
      (e[36] = t),
      (e[37] = c),
      (e[38] = B))
    : (B = e[38]);
  let ue = B,
    V,
    H;
  if (
    (e[39] !== j.accountId ||
    e[40] !== j.failedAttemptCount ||
    e[41] !== j.generation ||
    e[42] !== j.loadState ||
    e[43] !== j.userId ||
    e[44] !== b ||
    e[45] !== D ||
    e[46] !== t
      ? ((V = () => {
          if (
            j.accountId == null ||
            (D != null && j.loadState !== `failed`) ||
            (j.loadState === `failed` && j.failedAttemptCount >= Q)
          )
            return;
          let e = window.setTimeout(
            () => {
              let e = t.get($, b);
              if (
                e.accountId !== j.accountId ||
                e.generation !== j.generation ||
                e.userId !== j.userId
              )
                return;
              e.loadState === `failed` &&
                me(t, {
                  action: `automatic_retry`,
                  destination: `embedded_webview`,
                  failedAttemptCount: e.failedAttemptCount,
                });
              let n = {
                ...e,
                generation: e.generation + 1,
                loadState: `loading`,
              };
              t.set($, b, n);
            },
            j.loadState === `failed`
              ? Math.min(Ne * 2 ** Math.max(0, j.failedAttemptCount - 1), Pe)
              : je,
          );
          return () => {
            window.clearTimeout(e);
          };
        }),
        (H = [
          j.accountId,
          j.failedAttemptCount,
          j.generation,
          j.loadState,
          j.userId,
          b,
          D,
          t,
        ]),
        (e[39] = j.accountId),
        (e[40] = j.failedAttemptCount),
        (e[41] = j.generation),
        (e[42] = j.loadState),
        (e[43] = j.userId),
        (e[44] = b),
        (e[45] = D),
        (e[46] = t),
        (e[47] = V),
        (e[48] = H))
      : ((V = e[47]), (H = e[48])),
    (0, X.useEffect)(V, H),
    T != null && !E && D == null)
  ) {
    let t;
    return (
      e[49] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Z.jsx)(n, { to: `/`, replace: !0 })), (e[49] = t))
        : (t = e[49]),
      t
    );
  }
  if (O == null) return null;
  let fe = D != null,
    pe = le(),
    U = !fe,
    W = !fe,
    G = !fe && `pointer-events-none invisible`,
    K;
  e[50] === G
    ? (K = e[51])
    : ((K = l(
        `fixed inset-x-0 bottom-0 z-[45]`,
        pe ? `top-(--height-toolbar-sm)` : `top-0`,
        G,
      )),
      (e[50] = G),
      (e[51] = K));
  let ge = `${c ?? ``}|${O}|${A ?? ``}|${N}`,
    q;
  e[52] !== j.failedAttemptCount ||
  e[53] !== j.loadState ||
  e[54] !== O ||
  e[55] !== N ||
  e[56] !== M ||
  e[57] !== b ||
  e[58] !== t ||
  e[59] !== c
    ? ((q =
        M && j.loadState === `failed` && j.failedAttemptCount >= Q
          ? (0, Z.jsx)(he, {
              accountId: O,
              onRetry: () => {
                let e = t.get($, b);
                if (e.accountId !== O || e.userId !== c || e.generation !== N)
                  return;
                me(t, {
                  action: `manual_retry`,
                  destination: `embedded_webview`,
                  failedAttemptCount: e.failedAttemptCount,
                });
                let n = {
                  ...e,
                  failedAttemptCount: 0,
                  generation: N + 1,
                  loadState: `loading`,
                };
                t.set($, b, n);
              },
            })
          : void 0),
      (e[52] = j.failedAttemptCount),
      (e[53] = j.loadState),
      (e[54] = O),
      (e[55] = N),
      (e[56] = M),
      (e[57] = b),
      (e[58] = t),
      (e[59] = c),
      (e[60] = q))
    : (q = e[60]);
  let J;
  e[61] !== O ||
  e[62] !== ue ||
  e[63] !== b ||
  e[64] !== ge ||
  e[65] !== q ||
  e[66] !== A
    ? ((J = (0, Z.jsx)(
        ve,
        {
          accountId: O,
          loadingContent: q,
          onLoadStateChange: ue,
          partition: b,
          routingOverride: A,
        },
        ge,
      )),
      (e[61] = O),
      (e[62] = ue),
      (e[63] = b),
      (e[64] = ge),
      (e[65] = q),
      (e[66] = A),
      (e[67] = J))
    : (J = e[67]);
  let Y;
  return (
    e[68] !== U || e[69] !== W || e[70] !== K || e[71] !== J
      ? ((Y = (0, Z.jsx)(`div`, {
          "aria-hidden": U,
          inert: W,
          className: K,
          children: J,
        })),
        (e[68] = U),
        (e[69] = W),
        (e[70] = K),
        (e[71] = J),
        (e[72] = Y))
      : (Y = e[72]),
    Y
  );
}
function _e() {}
function ve(e) {
  let t = (0, Ce.c)(24),
    {
      accountId: n,
      loadingContent: r,
      onLoadStateChange: i,
      partition: a,
      routingOverride: o,
    } = e,
    { data: s, isLoading: c } = P(te),
    l = s?.chatGptDesktopAuthOrigin ?? Te,
    [u, d] = (0, X.useState)(!0),
    [f, p] = (0, X.useState)(null),
    m;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (e) => {
        p(Se(e) ? e : null);
      }),
      (t[0] = m))
    : (m = t[0]);
  let ee = m,
    h,
    g;
  if (
    (t[1] !== l || t[2] !== c || t[3] !== i || t[4] !== f
      ? ((h = () => {
          if (f == null || c) return;
          let e = !1,
            t = !1,
            n = !1,
            r = null,
            a = () => {
              r != null && (window.clearTimeout(r), (r = null));
            },
            o = () => {
              (a(),
                (r = window.setTimeout(() => {
                  let e = J(f);
                  (t || e == null || !Y(e, l) || f.isLoading()) &&
                    (i(`failed`, {
                      failureReason: `load_timeout`,
                      navigationPhase: xe(e, l),
                    }),
                    n || d(!0));
                }, Me)));
            },
            s = () => {
              if (t) return;
              let r = J(f);
              if (r != null && r.protocol !== `about:`) {
                if (Y(r, l)) {
                  if (f.isLoading()) return;
                  ((e = !0), a(), i(`ready`), n || d(!1));
                  return;
                }
                r.origin === l &&
                  !r.pathname.startsWith(Ee) &&
                  (i(`failed`, {
                    failureReason: `unexpected_navigation`,
                    navigationPhase: xe(r, l),
                  }),
                  n || d(!0));
              }
            },
            u = (r) => {
              r.isMainFrame !== !1 &&
                ((t = !1), o(), i(`loading`), !n && !e && d(!0));
            },
            p = (e) => {
              let r = e;
              if (r.isMainFrame !== !1) {
                if (r.errorCode === -3) {
                  s();
                  return;
                }
                ((t = !0),
                  i(`failed`, {
                    failureReason: `navigation_failed`,
                    navigationPhase: xe(J(f, r.validatedURL), l),
                    navigationErrorCode: r.errorCode,
                  }),
                  n || d(!0));
              }
            };
          return (
            f.addEventListener(`dom-ready`, s),
            f.addEventListener(`did-start-navigation`, u),
            f.addEventListener(`did-fail-load`, p),
            f.addEventListener(`did-finish-load`, s),
            f.addEventListener(`did-stop-loading`, s),
            f.addEventListener(`did-navigate-in-page`, s),
            o(),
            s(),
            () => {
              ((n = !0),
                a(),
                f.removeEventListener(`dom-ready`, s),
                f.removeEventListener(`did-start-navigation`, u),
                f.removeEventListener(`did-fail-load`, p),
                f.removeEventListener(`did-finish-load`, s),
                f.removeEventListener(`did-stop-loading`, s),
                f.removeEventListener(`did-navigate-in-page`, s));
            }
          );
        }),
        (g = [l, c, i, f]),
        (t[1] = l),
        (t[2] = c),
        (t[3] = i),
        (t[4] = f),
        (t[5] = h),
        (t[6] = g))
      : ((h = t[5]), (g = t[6])),
    (0, X.useEffect)(h, g),
    c)
  )
    return null;
  let _;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = new URL(z)), (t[7] = _))
    : (_ = t[7]);
  let v = _,
    y,
    b,
    x,
    S,
    C;
  if (t[8] !== n || t[9] !== u || t[10] !== r || t[11] !== a || t[12] !== o) {
    let e = new URL(`about:blank`);
    (e.searchParams.set(`toUrl`, `${v.pathname}${v.search}`),
      e.searchParams.set(`accountId`, n),
      o != null && e.searchParams.set(`routingOverride`, o),
      (y = pe),
      (b = u),
      (x = r),
      (S = a),
      (C = e.toString()),
      (t[8] = n),
      (t[9] = u),
      (t[10] = r),
      (t[11] = a),
      (t[12] = o),
      (t[13] = y),
      (t[14] = b),
      (t[15] = x),
      (t[16] = S),
      (t[17] = C));
  } else ((y = t[13]), (b = t[14]), (x = t[15]), (S = t[16]), (C = t[17]));
  let w;
  return (
    t[18] !== y || t[19] !== b || t[20] !== x || t[21] !== S || t[22] !== C
      ? ((w = (0, Z.jsx)(y, {
          isLoading: b,
          loadingContent: x,
          partition: S,
          src: C,
          webviewRef: ee,
        })),
        (t[18] = y),
        (t[19] = b),
        (t[20] = x),
        (t[21] = S),
        (t[22] = C),
        (t[23] = w))
      : (w = t[23]),
    w
  );
}
function ye({ accountId: e, userId: t }) {
  let n = JSON.stringify([t, e]),
    r = Fe.get(n);
  return (r ?? ((r = `${a}${crypto.randomUUID()}`), Fe.set(n, r)), r);
}
function be(e) {
  let t = we.safeParse(Object.fromEntries(e.entries()));
  return t.success ? t.data : null;
}
function J(e, t) {
  try {
    return new URL(t ?? e.getURL());
  } catch {
    return null;
  }
}
function Y(e, t) {
  return (
    e.origin === t &&
    (e.pathname === ke ||
      e.pathname.startsWith(`${ke}/`) ||
      e.pathname.startsWith(De) ||
      e.pathname === Oe)
  );
}
function xe(e, t) {
  return e == null || e.protocol === `about:`
    ? `startup`
    : e.origin === t
      ? e.pathname.startsWith(Ee)
        ? `authentication`
        : Y(e, t)
          ? e.pathname.startsWith(ke)
            ? `workspace_settings`
            : `checkout`
          : `other`
      : `other`;
}
function Se(e) {
  return (
    e != null &&
    `getURL` in e &&
    typeof e.getURL == `function` &&
    `isLoading` in e &&
    typeof e.isLoading == `function`
  );
}
var Ce, X, Z, we, Te, Ee, De, Oe, ke, Ae, je, Me, Ne, Pe, Q, Fe, $;
function Ie() {
  return (Ie = e(() => {
    ((Ce = k()),
      b(),
      D(),
      N(),
      (X = T()),
      S(),
      M(),
      R(),
      o(),
      t(),
      v(),
      I(),
      ce(),
      B(),
      fe(),
      F(),
      A(),
      f(),
      c(),
      U(),
      ue(),
      K(),
      (Z = E()),
      (we = y({ accountId: u().min(1) })),
      (Te = new URL(ee).origin),
      (Ee = `/api/auth/`),
      (De = `/checkout/`),
      (Oe = `/payments/success-credit-purchase`),
      (ke = `/admin`),
      (Ae = `2493655517`),
      (je = 24e4),
      (Me = 3e4),
      (Ne = 1e3),
      (Pe = 6e4),
      (Q = 5),
      (Fe = new Map()),
      ($ = p(s, (e) => ({
        accountId: null,
        failedAttemptCount: 0,
        generation: 0,
        loadState: `loading`,
        userId: void 0,
      }))));
  }))();
}
Ie();
export {
  q as WorkspaceSettingsWebviewHost,
  ge as WorkspaceSettingsWebviewPage,
};
//# sourceMappingURL=webview-page-36d1082f2e1d.js.map
