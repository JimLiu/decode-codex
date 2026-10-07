import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BH as t,
  D$ as n,
  GJt as r,
  HH as i,
  Hdn as a,
  IH as o,
  KJt as s,
  ME as c,
  Nin as l,
  Oin as u,
  P$ as d,
  P7t as f,
  PE as p,
  Rdn as m,
  Rin as h,
  Sdn as g,
  _7t as _,
  _B as v,
  cfn as y,
  eln as b,
  f7t as x,
  m7t as S,
  sfn as C,
  udn as w,
  vB as T,
} from "./app-shared-122c56612a72.js";
import {
  MGt as E,
  Mqt as ee,
  NGt as D,
  jqt as O,
  n6 as te,
  t6 as ne,
} from "./app-initial-69cd8dbddec5.js";
import { It as k, Rt as A } from "./app-primary-1a9a7a89414a.js";
import { c as j, m as M, p as N, s as re } from "./widget-94a87e9874c1.js";
import { n as P, t as F } from "./view-frame-2842518d8813.js";
import { r as ie, t as ae } from "./plugin-view-frame-e1f4c44dd011.js";
function oe(e) {
  let t = (0, I.c)(13),
    { actions: n, description: r, isLoading: i, onRetry: a } = e,
    [o, s] = (0, L.useState)(!1),
    u = h(),
    d;
  t[0] !== u || t[1] !== i
    ? ((d = i
        ? u.formatMessage({
            id: `codex.mcpTool.mcpAppLoading`,
            defaultMessage: `Loading app`,
            description: `Accessible label for the MCP app loading placeholder`,
          })
        : u.formatMessage({
            id: `openaiMcpCapabilities.unavailable.title`,
            defaultMessage: `App unavailable`,
            description: `Title shown when an MCP app view could not be loaded`,
          })),
      (t[0] = u),
      (t[1] = i),
      (t[2] = d))
    : (d = t[2]);
  let f = d,
    p;
  t[3] !== n ||
  t[4] !== r ||
  t[5] !== o ||
  t[6] !== i ||
  t[7] !== a ||
  t[8] !== f
    ? ((p = i
        ? (0, R.jsxs)(R.Fragment, {
            children: [
              (0, R.jsx)(`span`, { className: `sr-only`, children: f }),
              (0, R.jsx)(re, {
                fullSurface: !0,
                height: `100%`,
                showLoadingStatus: !1,
              }),
            ],
          })
        : (0, R.jsx)(`div`, {
            className: `flex h-full min-h-0 items-center justify-center select-none`,
            children: (0, R.jsx)(O, {
              title: f,
              description:
                r ??
                (o
                  ? (0, R.jsx)(l, {
                      id: `openaiMcpCapabilities.unavailable.retryFailed`,
                      defaultMessage: `The app is still unavailable after retrying`,
                      description: `Message shown when the single retry did not make an MCP app view available; no further retry is offered`,
                    })
                  : (0, R.jsx)(l, {
                      id: `openaiMcpCapabilities.unavailable.description`,
                      defaultMessage: `Try again to load the app`,
                      description: `Recovery guidance when an MCP app view is missing; the underlying cause is unknown`,
                    })),
              actions:
                n ??
                (!o &&
                  (0, R.jsx)(c, {
                    color: `secondary`,
                    onClick: () => {
                      (s(!0), a());
                    },
                    children: (0, R.jsx)(l, {
                      id: `openaiMcpCapabilities.unavailable.retry`,
                      defaultMessage: `Retry`,
                      description: `Button that retries discovering an MCP app view once`,
                    }),
                  })),
            }),
          })),
      (t[3] = n),
      (t[4] = r),
      (t[5] = o),
      (t[6] = i),
      (t[7] = a),
      (t[8] = f),
      (t[9] = p))
    : (p = t[9]);
  let m;
  return (
    t[10] !== f || t[11] !== p
      ? ((m = (0, R.jsx)(`div`, {
          className: `relative h-full min-h-0`,
          role: `status`,
          "aria-label": f,
          children: p,
        })),
        (t[10] = f),
        (t[11] = p),
        (t[12] = m))
      : (m = t[12]),
    m
  );
}
var I, L, R;
function z() {
  return (z = e(() => {
    ((I = C()), (L = y()), u(), p(), ee(), j(), (R = b()));
  }))();
}
function B(e) {
  let t = (0, V.c)(6),
    r = S(n),
    i;
  t[0] !== e || t[1] !== r
    ? ((i = (t) =>
        ne(r, e.view, { ...t, call: () => e.onToolCall?.(t) ?? t.call() })),
      (t[0] = e),
      (t[1] = r),
      (t[2] = i))
    : (i = t[2]);
  let a;
  return (
    t[3] !== e || t[4] !== i
      ? ((a = (0, H.jsx)(F, { ...e, onToolCall: i })),
        (t[3] = e),
        (t[4] = i),
        (t[5] = a))
      : (a = t[5]),
    a
  );
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = C()), x(), P(), d(), te(), (H = b()));
  }))();
}
function W(e) {
  let t = (0, G.c)(6),
    { view: n } = e;
  if (n.server === `code-review` && n.tool.name === `pull_requests.open`) {
    let n;
    return (
      t[0] === e
        ? (n = t[1])
        : ((n = (0, K.jsx)(ae, { ...e })), (t[0] = e), (t[1] = n)),
      n
    );
  }
  if (n.server === `chatgpt-meetings` && n.tool.name === `meetings.open`) {
    let n;
    return (
      t[2] === e
        ? (n = t[3])
        : ((n = (0, K.jsx)(B, { ...e })), (t[2] = e), (t[3] = n)),
      n
    );
  }
  let r;
  return (
    t[4] === e
      ? (r = t[5])
      : ((r = (0, K.jsx)(F, { ...e })), (t[4] = e), (t[5] = r)),
    r
  );
}
var G, K;
function q() {
  return (q = e(() => {
    ((G = C()), ie(), U(), P(), (K = b()));
  }))();
}
var J, Y;
function X() {
  return (X = e(() => {
    (x(),
      w(),
      s(),
      v(),
      (J = m({ app_ids: g(a()).catch([]), mcp_servers: g(a()).catch([]) })),
      (Y = f(r, (e, { get: t }) => {
        let n = J.safeParse(t(T, `4121611816`)?.value);
        return n.success
          ? e.connectorId == null
            ? !n.data.mcp_servers.includes(e.server)
            : !n.data.app_ids.includes(e.connectorId)
          : !0;
      })));
  }))();
}
function se(e) {
  let t = (0, Z.c)(19),
    {
      title: n,
      source: r,
      mcpAppId: a,
      children: s,
      actions: c,
      globalHeader: l,
    } = e,
    u = _(M, a),
    d = _(Y, r),
    f = r.pluginId ?? null,
    p;
  t[0] !== r.hostId || t[1] !== f
    ? ((p = o({ hostId: r.hostId, pluginId: f })),
      (t[0] = r.hostId),
      (t[1] = f),
      (t[2] = p))
    : (p = t[2]);
  let m = r.pluginId != null,
    h;
  t[3] === m ? (h = t[4]) : ((h = { enabled: m }), (t[3] = m), (t[4] = h));
  let { data: g } = _(i, p, h),
    v = u ?? void 0,
    y;
  t[5] === v
    ? (y = t[6])
    : ((y = { backgroundColor: v }), (t[5] = v), (t[6] = y));
  let b;
  t[7] !== c || t[8] !== l || t[9] !== d || t[10] !== g?.summary || t[11] !== n
    ? ((b =
        (l === !0 || d) &&
        (0, Q.jsx)(`header`, {
          className: `h-toolbar shrink-0 px-2 select-none`,
          "data-mcp-extension-header": !0,
          children: (0, Q.jsx)(k, {
            start: (0, Q.jsx)(E, {
              children:
                g?.summary.interface?.displayName ?? g?.summary.name ?? n,
            }),
            trailing: c,
          }),
        })),
      (t[7] = c),
      (t[8] = l),
      (t[9] = d),
      (t[10] = g?.summary),
      (t[11] = n),
      (t[12] = b))
    : (b = t[12]);
  let x;
  t[13] === s
    ? (x = t[14])
    : ((x = (0, Q.jsx)(`div`, { className: `min-h-0 flex-1`, children: s })),
      (t[13] = s),
      (t[14] = x));
  let S;
  return (
    t[15] !== y || t[16] !== b || t[17] !== x
      ? ((S = (0, Q.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col bg-surface text-default`,
          "data-mcp-extension-surface": !0,
          style: y,
          children: [b, x],
        })),
        (t[15] = y),
        (t[16] = b),
        (t[17] = x),
        (t[18] = S))
      : (S = t[18]),
    S
  );
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = C()), x(), N(), X(), t(), D(), A(), (Q = b()));
  }))();
}
export { oe as a, q as i, $ as n, z as o, W as r, se as t };
//# sourceMappingURL=global-view-30b54b4371a3.js.map
