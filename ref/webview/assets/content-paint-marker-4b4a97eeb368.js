import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  cfn as t,
  eln as n,
  f7t as r,
  g7t as i,
  m7t as a,
  sfn as o,
  y7t as s,
} from "./app-shared-122c56612a72.js";
import {
  $L as c,
  Ck as l,
  Ek as u,
  QL as d,
  X9t as f,
  Z9t as p,
  wk as m,
} from "./app-initial-69cd8dbddec5.js";
import { n as h, t as g } from "./page-ancestry-completion-8fbe8ecd11f1.js";
import { r as _, t as v } from "./load-metrics-state-38aecad8acfa.js";
function y(e) {
  let t = (0, S.c)(8),
    n;
  t[0] !== e.loadAncestry || t[1] !== e.pageId
    ? ((n =
        e.pageId != null &&
        e.loadAncestry !== !1 &&
        (0, w.jsx)(g, { pageId: e.pageId })),
      (t[0] = e.loadAncestry),
      (t[1] = e.pageId),
      (t[2] = n))
    : (n = t[2]);
  let r;
  t[3] === e
    ? (r = t[4])
    : ((r =
        e.panelTabId == null
          ? (0, w.jsx)(b, { ...e })
          : (0, w.jsx)(x, { ...e, panelTabId: e.panelTabId })),
      (t[3] = e),
      (t[4] = r));
  let i;
  return (
    t[5] !== n || t[6] !== r
      ? ((i = (0, w.jsxs)(w.Fragment, { children: [n, r] })),
        (t[5] = n),
        (t[6] = r),
        (t[7] = i))
      : (i = t[7]),
    i
  );
}
function b(e) {
  let t = (0, S.c)(23),
    {
      pageId: n,
      documentType: r,
      isCurrent: i,
      onPaint: o,
      panelLoadMetrics: s,
      fullEditor: c,
      synchronized: u,
      previewSource: f,
      contentRevision: h,
    } = e,
    g = r === void 0 ? `page` : r,
    _ = a(l),
    v = (0, C.useRef)(null),
    y,
    b,
    x,
    T;
  if (t[0] !== o || t[1] !== n || t[2] !== s || t[3] !== _) {
    x = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      if (
        ((T = m(_)),
        (b = s == null && _.value.tabId == null ? p.getDebugLoad(n) : null),
        (y = T?.snapshot.pageId === n ? T : b?.debug),
        y == null && s == null && o == null)
      ) {
        x = null;
        break bb0;
      }
      y?.renderStarted();
    }
    ((t[0] = o),
      (t[1] = n),
      (t[2] = s),
      (t[3] = _),
      (t[4] = y),
      (t[5] = b),
      (t[6] = x),
      (t[7] = T));
  } else ((y = t[4]), (b = t[5]), (x = t[6]), (T = t[7]));
  if (x !== Symbol.for(`react.early_return_sentinel`)) return x;
  let E = `${b?.attributes.navigationId ?? s?.id ?? y?.snapshot.id}:${c}:${f}:${u ? `synchronized` : h}`,
    D;
  t[8] !== y ||
  t[9] !== g ||
  t[10] !== c ||
  t[11] !== i ||
  t[12] !== b ||
  t[13] !== o ||
  t[14] !== s ||
  t[15] !== f ||
  t[16] !== u ||
  t[17] !== T
    ? ((D = () => {
        (b?.observeDocumentType(g),
          s?.observeDocumentType(g),
          T != null &&
            y?.contentPaintSource(null) === `unknown` &&
            (y.documentReady(f ?? `session`),
            u && y.point(`initial_sync`, void 0, `reused`)),
          y?.renderCommitted());
        let e =
            g === `page`
              ? (b?.contentPaintSource(f) ??
                (f === `cache` ? `local_cache` : (f ?? `unknown`)))
              : `realtime`,
          t = y?.contentPaintSource(f);
        v.current = () => {
          i?.() !== !1 &&
            (o?.(),
            T != null && t != null && T.rendered(t),
            s == null
              ? (g !== `page` && c && b?.paintOpportunity(),
                b?.contentPaintOpportunity(u, e))
              : (c && s.finish(`readable`),
                s.finish(`first_visible`, void 0, `none`, e),
                u && s.finish(`synchronized_visible`, void 0, `none`, e)));
        };
      }),
      (t[8] = y),
      (t[9] = g),
      (t[10] = c),
      (t[11] = i),
      (t[12] = b),
      (t[13] = o),
      (t[14] = s),
      (t[15] = f),
      (t[16] = u),
      (t[17] = T),
      (t[18] = D))
    : (D = t[18]);
  let O;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = () => v.current?.()), (t[19] = O))
    : (O = t[19]);
  let k;
  return (
    t[20] !== E || t[21] !== D
      ? ((k = (0, w.jsx)(
          d,
          { requireVisibleAtPaint: !0, onCommit: D, onPaint: O },
          E,
        )),
        (t[20] = E),
        (t[21] = D),
        (t[22] = k))
      : (k = t[22]),
    k
  );
}
function x(e) {
  let t = (0, S.c)(9),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ panelTabId: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let a = i(_, n),
    o = s(a.activation$),
    c;
  t[3] !== o || t[4] !== a
    ? ((c = a.getLoad(o)), (t[3] = o), (t[4] = a), (t[5] = c))
    : (c = t[5]);
  let l = c,
    u;
  return (
    t[6] !== l || t[7] !== r
      ? ((u =
          l == null && r.onPaint == null
            ? null
            : (0, w.jsx)(b, {
                ...r,
                pageId: l == null ? null : r.pageId,
                panelLoadMetrics: l,
              })),
        (t[6] = l),
        (t[7] = r),
        (t[8] = u))
      : (u = t[8]),
    u
  );
}
var S, C, w;
function T() {
  return (T = e(() => {
    ((S = o()), r(), (C = t()), f(), h(), c(), u(), v(), (w = n()));
  }))();
}
export { T as n, y as t };
//# sourceMappingURL=content-paint-marker-4b4a97eeb368.js.map
