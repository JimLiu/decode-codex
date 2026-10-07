import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { iJt as a, oJt as o, sJt as s } from "./app-initial-69cd8dbddec5.js";
import {
  n as c,
  t as l,
} from "./chatgpt-entity-side-panel-content-2affe43078bb.js";
import { n as u, r as d } from "./detail-panel-a85deea48bc1.js";
function f(e) {
  let n = (0, p.c)(29),
    { accountId: r, conversationId: i, params: s, onRestart: c } = e,
    d = s.category === `ledger_detail_sidebar`,
    f;
  if (d) {
    let e;
    n[0] !== i || n[1] !== c || n[2] !== s
      ? ((e = (0, m.jsx)(l, {
          onRestart: c,
          conversationId: i,
          params: s,
          flushTop: !0,
        })),
        (n[0] = i),
        (n[1] = c),
        (n[2] = s),
        (n[3] = e))
      : (e = n[3]);
    let t;
    (n[4] !== r || n[5] !== i || n[6] !== s || n[7] !== e
      ? ((t = (0, m.jsx)(u, {
          accountId: r,
          conversationId: i,
          params: s,
          children: e,
        })),
        (n[4] = r),
        (n[5] = i),
        (n[6] = s),
        (n[7] = e),
        (n[8] = t))
      : (t = n[8]),
      (f = t));
  } else if (s.memorySource != null) {
    let e;
    n[9] !== c || n[10] !== s
      ? ((e = s.category === `ask_sidebar` ? () => c(s, !1) : void 0),
        (n[9] = c),
        (n[10] = s),
        (n[11] = e))
      : (e = n[11]);
    let t;
    (n[12] !== i || n[13] !== c || n[14] !== s || n[15] !== e
      ? ((t = (0, m.jsx)(`div`, {
          className: `min-h-0 flex-1 overflow-y-auto p-panel`,
          children: (0, m.jsx)(l, {
            onRestart: c,
            conversationId: i,
            params: s,
            flushTop: !0,
            onRetry: e,
          }),
        })),
        (n[12] = i),
        (n[13] = c),
        (n[14] = s),
        (n[15] = e),
        (n[16] = t))
      : (t = n[16]),
      (f = t));
  } else {
    let e;
    n[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = t(a, `relative flex min-h-full flex-col pb-8`)), (n[17] = e))
      : (e = n[17]);
    let r;
    n[18] !== c || n[19] !== s
      ? ((r = s.category === `ask_sidebar` ? () => c(s, !1) : void 0),
        (n[18] = c),
        (n[19] = s),
        (n[20] = r))
      : (r = n[20]);
    let o;
    (n[21] !== i || n[22] !== c || n[23] !== s || n[24] !== r
      ? ((o = (0, m.jsx)(`div`, {
          className: `[container-type:inline-size] h-full flex-1 overflow-y-auto pt-(--thread-content-top-inset) [--thread-sticky-header-top:calc(var(--spacing)*8)] [container-name:thread-content] browser:[--thread-sticky-header-top:var(--thread-content-top-inset,0px)] electron:[scrollbar-gutter:stable_both-edges]`,
          children: (0, m.jsx)(`div`, {
            className: e,
            children: (0, m.jsx)(`div`, {
              className: `-mx-(--padding-toolbar) flex flex-1 flex-col px-6`,
              children: (0, m.jsx)(l, {
                onRestart: c,
                conversationId: i,
                params: s,
                onRetry: r,
              }),
            }),
          }),
        })),
        (n[21] = i),
        (n[22] = c),
        (n[23] = s),
        (n[24] = r),
        (n[25] = o))
      : (o = n[25]),
      (f = o));
  }
  let h;
  n[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = !1), (n[26] = h))
    : (h = n[26]);
  let g;
  return (
    n[27] === f
      ? (g = n[28])
      : ((g = (0, m.jsxs)(o, { header: null, children: [h, f] })),
        (n[27] = f),
        (n[28] = g)),
    g
  );
}
var p, m;
function h() {
  return (h = e(() => {
    ((p = i()), n(), d(), s(), c(), (m = r()));
  }))();
}
h();
export { f as ChatGptEntitySidePanelTab };
//# sourceMappingURL=chatgpt-entity-side-panel-tab-acdbf4c648e3.js.map
