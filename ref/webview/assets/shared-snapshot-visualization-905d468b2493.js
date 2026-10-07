import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  Vht as o,
  cfn as s,
  dYt as c,
  eln as l,
  f7t as u,
  m7t as d,
  r1t as f,
  sfn as p,
  t1t as m,
  uYt as h,
} from "./app-shared-122c56612a72.js";
import { Ss as g, Yi as _, xs as v } from "./app-initial-69cd8dbddec5.js";
import { i as y, r as b } from "./mcp-sandbox-rpc-19a7a68f39a9.js";
import { l as x } from "./visualization-sandbox-config-6b6f7f81aeb3.js";
import { a as S, i as C } from "./visualization-theme-5e6eb0bf8790.js";
import {
  a as w,
  c as T,
  n as E,
  o as D,
  r as O,
  s as k,
  t as A,
} from "./visualization-sandbox-runtime-30e5d8c64c31.js";
import {
  i as j,
  r as M,
  t as ee,
} from "./shared-snapshot-asset-reference-33214426cc96.js";
import {
  i as N,
  n as P,
  r as F,
  t as I,
} from "./shared-snapshot-asset-scope-6d63456cc326.js";
function L(e) {
  let r = (0, X.c)(34),
    { attributes: i, directiveId: a } = e,
    { shareId: o, usesAssetLoader: s } = d(I).value,
    l;
  if (r[0] !== i) {
    let e = _(i, `asset`);
    ((l = e == null ? null : ee(e)), (r[0] = i), (r[1] = l));
  } else l = r[1];
  let u = l,
    [f, p] = (0, Z.useState)(null),
    [m, h] = (0, Z.useState)(R),
    v,
    y;
  (r[2] !== f || r[3] !== m
    ? ((v = () => {
        if (f == null || m || typeof IntersectionObserver > `u`) return;
        let e = new IntersectionObserver(
          (e) => {
            let [t] = e;
            t?.isIntersecting && h(!0);
          },
          { rootMargin: `400px` },
        );
        return (e.observe(f), () => e.disconnect());
      }),
      (y = [f, m]),
      (r[2] = f),
      (r[3] = m),
      (r[4] = v),
      (r[5] = y))
    : ((v = r[4]), (y = r[5])),
    (0, Z.useEffect)(v, y));
  let b = !s && o != null && u != null && a != null && m,
    x;
  r[6] !== u || r[7] !== a || r[8] !== o || r[9] !== s
    ? ((x = async (e) => {
        let { signal: t } = e;
        if (s || o == null || u == null || a == null) return null;
        let n = await F(M({ assetId: u, shareId: o }), { signal: t });
        if (!n.ok) throw Error(`Shared visualization is unavailable`);
        return n.text();
      }),
      (r[6] = u),
      (r[7] = a),
      (r[8] = o),
      (r[9] = s),
      (r[10] = x))
    : (x = r[10]);
  let S;
  r[11] !== u || r[12] !== o
    ? ((S = [`shared-codex-visualization`, o, u]),
      (r[11] = u),
      (r[12] = o),
      (r[13] = S))
    : (S = r[13]);
  let C;
  r[14] !== b || r[15] !== x || r[16] !== S
    ? ((C = { enabled: b, queryFn: x, queryKey: S, retry: !1, staleTime: 3e5 }),
      (r[14] = b),
      (r[15] = x),
      (r[16] = S),
      (r[17] = C))
    : (C = r[17]);
  let { data: w } = c(C);
  if (u == null || o == null || a == null) return null;
  if (s) {
    let e;
    return (
      r[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(`p`, {
            className: `text-secondary`,
            children: (0, Q.jsx)(n, {
              id: `codex.sharedSnapshot.preview.openVisualization`,
              defaultMessage: `Open shared chat to view this visualization`,
              description: `Placeholder for an interactive visualization in a shared chat hover preview, where embedded visualizations cannot run`,
            }),
          })),
          (r[18] = e))
        : (e = r[18]),
      e
    );
  }
  let T;
  r[19] === i ? (T = r[20]) : ((T = _(i, `mode`)), (r[19] = i), (r[20] = T));
  let E = T === `wide`,
    D = E && g.VisualizationWideBlock,
    O = w == null && `min-h-60`,
    k;
  r[21] !== O || r[22] !== D
    ? ((k = t(g.VisualizationBlock, D, O)),
      (r[21] = O),
      (r[22] = D),
      (r[23] = k))
    : (k = r[23]);
  let A = E ? `true` : void 0,
    j = E ? `visualization` : void 0,
    N;
  r[24] !== u || r[25] !== a || r[26] !== w || r[27] !== o
    ? ((N =
        w == null
          ? null
          : (0, Q.jsx)(z, {
              assetId: u,
              directiveId: a,
              embeddedHtml: w,
              shareId: o,
            })),
      (r[24] = u),
      (r[25] = a),
      (r[26] = w),
      (r[27] = o),
      (r[28] = N))
    : (N = r[28]);
  let P;
  return (
    r[29] !== k || r[30] !== A || r[31] !== j || r[32] !== N
      ? ((P = (0, Q.jsx)(`div`, {
          ref: p,
          className: k,
          "data-wide-markdown-block": A,
          "data-wide-markdown-block-kind": j,
          children: N,
        })),
        (r[29] = k),
        (r[30] = A),
        (r[31] = j),
        (r[32] = N),
        (r[33] = P))
      : (P = r[33]),
    P
  );
}
function R() {
  return typeof IntersectionObserver > `u`;
}
function z(e) {
  let t = (0, X.c)(23),
    { assetId: n, directiveId: r, embeddedHtml: a, shareId: s } = e,
    c = i(),
    [l, u] = (0, Z.useState)(null),
    [d, f] = (0, Z.useState)(240),
    [p, h] = (0, Z.useState)(null),
    g = (0, Z.useSyncExternalStore)(oe, Y, Y),
    _,
    v;
  (t[0] !== n ||
  t[1] !== r ||
  t[2] !== a ||
  t[3] !== l ||
  t[4] !== c.locale ||
  t[5] !== s
    ? ((_ = () => {
        if (l == null) return;
        let e = new AbortController(),
          t = `visualization-${o(`${s}:${r}:${n}`)}`,
          i = O({ locale: c.locale, scopeId: `${s}:${r}:${n}` }),
          u = m(i, { requireSkybridge: !0 });
        if (u == null) return;
        let d = ie,
          p = (e) => {
            let t = T.safeParse(e);
            t.success && f(t.data);
          },
          g = null;
        return (
          b({
            hostApiHandlers: {
              callMcp: d,
              callTool: async (e, t) => {
                if (e !== `__codex_inline_visualization_height__`) return d();
                p(t);
              },
              notifyBackgroundColor: re,
              notifyEnvironmentError: ne,
              notifyIntrinsicHeight: p,
              notifyIntrinsicWidth: te,
              notifyNavigation: J,
              notifySecurityPolicyViolation: q,
              openExternal: K,
              requestDisplayMode: G,
              sendFollowUpMessage: d,
              sendInstrument: W,
              updateWidgetState: U,
            },
            origin: u,
            sandboxId: t,
            signal: e.signal,
            sourceUrl: i,
            webview: l,
          })
            .then(async (t) => {
              e.signal.aborted ||
                ((g = t),
                h(t),
                await ae({
                  allowInteractions: !1,
                  canExpand: !1,
                  fragment: a,
                  locale: c.locale,
                  lockDocumentOverflow: !1,
                  maxHeight: E,
                  maxWidth: l.clientWidth - A,
                  sandboxApi: t,
                  signal: e.signal,
                  styleVariables: C(),
                }));
            })
            .catch(H),
          () => {
            (e.abort(),
              g?.requestMcpAppsResourceTeardown({ timeoutMs: 500 }).catch(V));
          }
        );
      }),
      (v = [n, r, a, l, c.locale, s]),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = l),
      (t[4] = c.locale),
      (t[5] = s),
      (t[6] = _),
      (t[7] = v))
    : ((_ = t[6]), (v = t[7])),
    (0, Z.useEffect)(_, v));
  let y, x;
  (t[8] !== l || t[9] !== c.locale || t[10] !== g || t[11] !== p
    ? ((y = () => {
        l != null &&
          p != null &&
          k({
            canExpand: !1,
            contentWidth: l.clientWidth - A,
            displayMode: `inline`,
            locale: c.locale,
            maxHeight: E,
            sandboxApi: p,
            styleVariables: C(),
            theme: g ? `dark` : `light`,
          }).catch(B);
      }),
      (x = [l, c.locale, g, p]),
      (t[8] = l),
      (t[9] = c.locale),
      (t[10] = g),
      (t[11] = p),
      (t[12] = y),
      (t[13] = x))
    : ((y = t[12]), (x = t[13])),
    (0, Z.useEffect)(y, x));
  let S = d + A,
    w;
  t[14] === S ? (w = t[15]) : ((w = { height: S }), (t[14] = S), (t[15] = w));
  let D;
  t[16] === c
    ? (D = t[17])
    : ((D = c.formatMessage({
        id: `codex.visualization.frame.title`,
        defaultMessage: `Interactive visualization`,
        description: `Accessible title for an inline interactive visualization`,
      })),
      (t[16] = c),
      (t[17] = D));
  let j;
  t[18] === D
    ? (j = t[19])
    : ((j = (0, Q.jsx)(`iframe`, {
        ref: u,
        className: `h-full w-full overflow-hidden border-0 bg-surface`,
        loading: `lazy`,
        referrerPolicy: `no-referrer`,
        sandbox: `allow-scripts allow-same-origin`,
        title: D,
      })),
      (t[18] = D),
      (t[19] = j));
  let M;
  return (
    t[20] !== w || t[21] !== j
      ? ((M = (0, Q.jsx)(`div`, {
          className: `relative !-m-[5px] w-[calc(100%+10px)]`,
          style: w,
          children: j,
        })),
        (t[20] = w),
        (t[21] = j),
        (t[22] = M))
      : (M = t[22]),
    M
  );
}
function B() {}
function V() {}
function H() {}
function U() {}
function W() {}
function G() {
  return { mode: `inline` };
}
function K() {}
function q() {}
function J() {}
function te() {}
function ne() {}
function re() {}
function ie() {
  return Promise.reject(Error(`Shared visualizations cannot call tools`));
}
async function ae(e) {
  for await (let t of D(e));
}
function oe(e) {
  let t = window.matchMedia?.(`(prefers-color-scheme: dark)`);
  return (
    t?.addEventListener(`change`, e),
    () => t?.removeEventListener(`change`, e)
  );
}
function Y() {
  return window.matchMedia?.(`(prefers-color-scheme: dark)`).matches ?? !1;
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = p()),
      h(),
      a(),
      u(),
      f(),
      (Z = s()),
      r(),
      N(),
      y(),
      x(),
      w(),
      S(),
      j(),
      P(),
      v(),
      (Q = l()));
  }))();
}
$();
export { L as SharedSnapshotVisualization };
//# sourceMappingURL=shared-snapshot-visualization-905d468b2493.js.map
