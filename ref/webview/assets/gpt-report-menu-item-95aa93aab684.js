const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./gpt-report-dialog-3756e71e0a5c.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./report-dialog-4e05cdbf5f1f.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  GJt as n,
  IKt as r,
  KJt as i,
  Nin as a,
  Oin as o,
  Qun as s,
  RKt as c,
  TE as l,
  b8 as u,
  cC as d,
  eln as f,
  f7t as p,
  ikt as m,
  m7t as h,
  mkt as g,
  pC as _,
  sfn as v,
  vtt as y,
  wE as b,
  y7t as x,
} from "./app-shared-122c56612a72.js";
function S(e) {
  let t = (0, C.c)(9),
    { resource: r, onSelect: i } = e,
    o = h(n),
    s = x(m);
  if (
    s == null ||
    r.gizmo.tags?.includes(`first_party`) ||
    (r.gizmo.share_recipient !== `marketplace` &&
      r.gizmo.share_recipient !== `link`)
  )
    return null;
  let l;
  t[0] !== s || t[1] !== i || t[2] !== r || t[3] !== o
    ? ((l = () => {
        (i?.(), c(o, T, { accountId: s, resource: r }));
      }),
      (t[0] = s),
      (t[1] = i),
      (t[2] = r),
      (t[3] = o),
      (t[4] = l))
    : (l = t[4]);
  let f, p;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, w.jsx)(d.ItemIcon, { children: (0, w.jsx)(u, {}) })),
      (p = (0, w.jsx)(a, {
        id: `chatgptConversations.gpts.report.action`,
        defaultMessage: `Report GPT`,
        description: `Menu action to report a publicly shared third-party GPT`,
      })),
      (t[5] = f),
      (t[6] = p))
    : ((f = t[5]), (p = t[6]));
  let g;
  return (
    t[7] === l
      ? (g = t[8])
      : ((g = (0, w.jsxs)(d.Item, { onSelect: l, children: [f, p] })),
        (t[7] = l),
        (t[8] = g)),
    g
  );
}
var C, w, T;
function E() {
  return (E = e(() => {
    ((C = v()),
      p(),
      o(),
      g(),
      _(),
      y(),
      b(),
      r(),
      i(),
      (w = f()),
      t(),
      (T = l(
        async () =>
          (
            await s(
              async () => {
                let { GptReportDialog: e } = await import(
                  `./gpt-report-dialog-3756e71e0a5c.js`
                );
                return { GptReportDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
              import.meta.url,
            )
          ).GptReportDialog,
      )));
  }))();
}
export { E as n, S as t };
//# sourceMappingURL=gpt-report-menu-item-95aa93aab684.js.map
