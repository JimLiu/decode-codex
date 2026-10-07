const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./account-dialog-fb6e600a38ed.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./apps-availability-a6dc310fcea9.js",
      "./new-chat-page-suggestions-eligibility-579c9bb94ff3.js",
      "./connector-logo-stack-57890c28e654.js",
      "./writing-style-demo-cab6908153aa.js",
      "./contracts-88d362955f7a.js",
      "./preference-6cd2a980d145.js",
      "./background-91813ef7d497.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  $un as n,
  ADt as r,
  BPt as i,
  C5t as a,
  Dqt as o,
  Ey as s,
  FE as c,
  FG as l,
  Fy as u,
  GJt as d,
  IE as f,
  IKt as p,
  KJt as m,
  ME as h,
  Nin as g,
  Ny as _,
  Oin as v,
  PE as y,
  PG as b,
  Qun as x,
  RKt as S,
  Rin as C,
  Ty as w,
  UPt as T,
  UTt as E,
  YPt as D,
  YTt as ee,
  ZTt as O,
  _7t as k,
  cfn as A,
  dkt as j,
  eln as M,
  ept as N,
  f7t as te,
  gC as ne,
  gOt as P,
  kqt as re,
  m7t as ie,
  mC as ae,
  mkt as F,
  oEt as I,
  rEt as oe,
  rFt as se,
  sfn as L,
  tFt as ce,
  vOt as le,
  vYt as R,
  y7t as z,
  zDt as B,
  zPt as V,
} from "./app-shared-122c56612a72.js";
import {
  XS as H,
  ZS as U,
  bxt as ue,
  o_ as de,
  s_ as fe,
  xxt as pe,
} from "./app-initial-69cd8dbddec5.js";
import { n as me, r as W, t as he } from "./preference-6cd2a980d145.js";
async function ge(e, t, n) {
  let r = e.get(N),
    s = e.get(j).userId,
    c = () =>
      !n?.aborted &&
      e.get(N) === r &&
      e.get(j).userId === s &&
      e.get(B).status === `allowed`;
  if (r != null && s != null && c())
    try {
      let { AccountWritingStyleDialog: n } = await x(
        async () => {
          let { AccountWritingStyleDialog: e } = await import(
            `./account-dialog-fb6e600a38ed.js`
          );
          return { AccountWritingStyleDialog: e };
        },
        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
        import.meta.url,
      );
      if (!c()) return;
      if (pe(t.hostId) || t.hostId === `durable`) {
        S(e, n, {
          ...t,
          project: null,
          workspaceRoots: [],
          accountId: r,
          userId: s,
        });
        return;
      }
      if (
        t.project === void 0 &&
        e.get(I) === void 0 &&
        (await e.query.getOrFetch(P, a.SELECTED_PROJECT),
        !c() || e.get(I) !== void 0)
      )
        return;
      let i = t.project === void 0 ? e.get(O) : t.project;
      if (i != null) {
        let n = i.type === `remote` ? a.REMOTE_PROJECTS : a.LOCAL_PROJECTS;
        if ((e.query.getData(P, n) ?? (await e.query.getOrFetch(P, n)), !c()))
          return;
        let r = e.get(O);
        if (
          t.project === void 0 &&
          (r?.type !== i.type || r.projectId !== i.projectId)
        )
          return;
      }
      let l = i?.type === `remote` ? e.get(ee, i.projectId)?.hostId : o,
        u = e.get(oe, i);
      ((l !== t.hostId ||
        (t.workspaceRoots != null &&
          !t.workspaceRoots.every((e) => u.includes(e)))) &&
        (i = null),
        S(e, n, {
          ...t,
          project: i,
          workspaceRoots: t.workspaceRoots ?? (i == null ? [] : u),
          accountId: r,
          userId: s,
        }));
    } catch {
      if (!c()) return;
      e.get(D).danger(
        e.get(i).formatMessage({
          id: `writingStyle.notReady`,
          defaultMessage: `Writing style isn't ready yet. Try again.`,
          description: `Recoverable error when the Writing style setup dialog could not be loaded`,
        }),
        { errorAnalytics: { toastId: `writingStyle.notReady` } },
      );
    }
}
function G() {
  return (G = e(() => {
    (R(), ue(), t(), F(), r(), p(), T(), le(), V(), E(), re(), n());
  }))();
}
function _e(e) {
  let t = (0, K.c)(15),
    {
      disabled: n,
      enabled: r,
      error: i,
      pending: a,
      onEnabledChange: o,
      onRetry: s,
    } = e,
    l = C(),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, q.jsx)(H.Header, {
        size: `large`,
        title: (0, q.jsx)(g, {
          id: `writingStyle.settings.section`,
          defaultMessage: `Writing`,
          description: `Heading in Personalization settings for the optional writing-style preference`,
        }),
      })),
      (t[0] = u))
    : (u = t[0]);
  let d, f;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, q.jsx)(g, {
        id: `writingStyle.settings.label`,
        defaultMessage: `Reference my writing style`,
        description: `Toggle for enabling the Writing style plugin in Personalization settings; refers to written voice, not typography`,
      })),
      (f = (0, q.jsx)(g, {
        id: `writingStyle.settings.description`,
        defaultMessage: `Let ChatGPT use your chats, Library files, and connected apps to write in your style`,
        description: `Supporting text beneath the Writing style preference. Library is ChatGPT's file library, and connecting external apps is optional.`,
      })),
      (t[1] = d),
      (t[2] = f))
    : ((d = t[1]), (f = t[2]));
  let p;
  t[3] !== n || t[4] !== r || t[5] !== o || t[6] !== a
    ? ((p = (0, q.jsx)(w, {
        children: (0, q.jsx)(_, {
          label: d,
          description: f,
          control: (e) =>
            (0, q.jsxs)(q.Fragment, {
              children: [
                a ? (0, q.jsx)(c, {}) : null,
                (0, q.jsx)(ae, {
                  ...e,
                  "aria-busy": a,
                  checked: r,
                  disabled: a || (!r && n),
                  onChange: o,
                }),
                a
                  ? (0, q.jsx)(`span`, {
                      className: `sr-only`,
                      role: `status`,
                      children: (0, q.jsx)(g, {
                        id: `writingStyle.settings.saving`,
                        defaultMessage: `Checking writing style setting…`,
                        description: `Accessible status while the saved Writing style preference is loading or a change is awaiting confirmation`,
                      }),
                    })
                  : null,
              ],
            }),
        }),
      })),
      (t[3] = n),
      (t[4] = r),
      (t[5] = o),
      (t[6] = a),
      (t[7] = p))
    : (p = t[7]);
  let m;
  t[8] !== i || t[9] !== l || t[10] !== s
    ? ((m = i
        ? (0, q.jsxs)(`div`, {
            role: `alert`,
            className: `flex items-center gap-2`,
            children: [
              (0, q.jsx)(`p`, {
                children: (0, q.jsx)(g, {
                  id: `writingStyle.settings.error`,
                  defaultMessage: `Writing style couldn't be updated. Try again.`,
                  description: `Recoverable error saving Writing style; the user can retry the change`,
                }),
              }),
              (0, q.jsx)(h, {
                className: `shrink-0`,
                "aria-label": l.formatMessage({
                  id: `writingStyle.settings.retryLabel`,
                  defaultMessage: `Retry updating writing style`,
                  description: `Accessible name of the action that retries a failed Writing style setting change or read`,
                }),
                color: `secondary`,
                onClick: s,
                size: `toolbar`,
                children: (0, q.jsx)(g, {
                  id: `writingStyle.settings.retry`,
                  defaultMessage: `Retry`,
                  description: `Button to retry a failed Writing style setting change or read without reversing a change that already saved`,
                }),
              }),
            ],
          })
        : null),
      (t[8] = i),
      (t[9] = l),
      (t[10] = s),
      (t[11] = m))
    : (m = t[11]);
  let v;
  return (
    t[12] !== p || t[13] !== m
      ? ((v = (0, q.jsxs)(H, {
          className: `select-none`,
          children: [u, p, m],
        })),
        (t[12] = p),
        (t[13] = m),
        (t[14] = v))
      : (v = t[14]),
    v
  );
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = L()), v(), y(), f(), ne(), U(), u(), s(), (q = M()));
  }))();
}
function Y(e) {
  let t = (0, X.c)(7),
    { hostId: n } = e,
    { accountId: r, userId: i } = l();
  if (r == null || i == null) return null;
  let a = `${r}:${i}:${n}`,
    o;
  t[0] !== r || t[1] !== n || t[2] !== i
    ? ((o = { accountId: r, userId: i, hostId: n }),
      (t[0] = r),
      (t[1] = n),
      (t[2] = i),
      (t[3] = o))
    : (o = t[3]);
  let s;
  return (
    t[4] !== a || t[5] !== o
      ? ((s = (0, Q.jsx)(ve, { account: o }, a)),
        (t[4] = a),
        (t[5] = o),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
function ve(e) {
  let t = (0, X.c)(19),
    { account: n } = e,
    r = ie(d),
    i = z(N),
    { data: a, error: o, isFetching: s, refetch: c } = k(me, n),
    { isPending: l, mutateAsync: u, data: f, error: p, variables: m } = k(W, n),
    h = (0, Z.useRef)(null),
    g =
      m?.hostId === n.hostId && (f?.status === `failed` || p != null)
        ? m.enabled
        : void 0,
    _ = l || (a == null && s) || i !== n.accountId,
    v,
    y;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = () => () => h.current?.abort()), (y = []), (t[0] = v), (t[1] = y))
    : ((v = t[0]), (y = t[1])),
    (0, Z.useEffect)(v, y));
  let b;
  t[2] !== n || t[3] !== u || t[4] !== r
    ? ((b = async (e) => {
        if (
          r.get(N) !== n.accountId ||
          r.get(j).userId !== n.userId ||
          r.get(W, n).isPending
        )
          return;
        h.current?.abort();
        let t = new AbortController();
        h.current = t;
        try {
          let i = await u({ enabled: e, signal: t.signal, hostId: n.hostId });
          if (e && i.status === `saved` && !t.signal.aborted) {
            let e = r
              .get(ce)
              .prepareNavigation(r.get(fe) ?? `/`, { replace: !0 });
            if (
              e == null ||
              ((h.current = null),
              await e(),
              r.get(N) !== n.accountId || r.get(j).userId !== n.userId)
            )
              return;
            await ge(r, { hostId: n.hostId });
          }
        } catch {}
      }),
      (t[2] = n),
      (t[3] = u),
      (t[4] = r),
      (t[5] = b))
    : (b = t[5]);
  let x = b,
    S = _ || a?.canInstall !== !0,
    C = a?.enabled === !0,
    w = !_ && (g != null || o != null),
    T;
  t[6] === x
    ? (T = t[7])
    : ((T = (e) => {
        x(e);
      }),
      (t[6] = x),
      (t[7] = T));
  let E;
  t[8] !== x || t[9] !== g || t[10] !== c
    ? ((E = () => {
        g == null ? c() : x(g);
      }),
      (t[8] = x),
      (t[9] = g),
      (t[10] = c),
      (t[11] = E))
    : (E = t[11]);
  let D;
  return (
    t[12] !== _ ||
    t[13] !== S ||
    t[14] !== C ||
    t[15] !== w ||
    t[16] !== T ||
    t[17] !== E
      ? ((D = (0, Q.jsx)(_e, {
          disabled: S,
          enabled: C,
          error: w,
          pending: _,
          onEnabledChange: T,
          onRetry: E,
        })),
        (t[12] = _),
        (t[13] = S),
        (t[14] = C),
        (t[15] = w),
        (t[16] = T),
        (t[17] = E),
        (t[18] = D))
      : (D = t[18]),
    D
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = L()),
      te(),
      (Z = A()),
      se(),
      t(),
      F(),
      b(),
      m(),
      de(),
      G(),
      he(),
      J(),
      (Q = M()));
  }))();
}
$();
export { Y as WritingStyleSettings };
//# sourceMappingURL=settings-a6284950e93b.js.map
