import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  _7t as i,
  eln as a,
  f7t as o,
  sfn as s,
} from "./app-shared-122c56612a72.js";
import {
  JY as c,
  Oqt as l,
  Tqt as u,
  YY as d,
} from "./app-initial-69cd8dbddec5.js";
import { r as f, t as p } from "./state-e7ded9175cc2.js";
import { n as m, t as h } from "./row-5bd2cd2ba10b.js";
function g(e) {
  let n = (0, v.c)(11),
    { parent: a, onClose: o } = e,
    s = r(),
    l = i(f, a),
    d;
  n[0] === s
    ? (d = n[1])
    : ((d = s.formatMessage({
        id: `restricted.aeon.topOfMind.closeTasks`,
        defaultMessage: `Close tasks`,
        description: `Accessible label for closing the side panel listing a dot's tasks`,
      })),
      (n[0] = s),
      (n[1] = d));
  let p;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, y.jsx)(t, {
        id: `restricted.aeon.topOfMind.tasksTitle`,
        defaultMessage: `Tasks`,
        description: `Title of the side panel listing all tasks created by a dot`,
      })),
      (n[2] = p))
    : (p = n[2]);
  let m;
  n[3] === l?.all
    ? (m = n[4])
    : ((m = l?.all.map(_)), (n[3] = l?.all), (n[4] = m));
  let h;
  n[5] === m
    ? (h = n[6])
    : ((h = (0, y.jsx)(`div`, {
        className: `min-h-0 flex-1 overflow-y-auto p-panel`,
        children: (0, y.jsx)(c.ItemGroup, {
          className: `select-none`,
          children: m,
        }),
      })),
      (n[5] = m),
      (n[6] = h));
  let g;
  return (
    n[7] !== o || n[8] !== d || n[9] !== h
      ? ((g = (0, y.jsx)(u, {
          closeLabel: d,
          leading: p,
          onClose: o,
          children: h,
        })),
        (n[7] = o),
        (n[8] = d),
        (n[9] = h),
        (n[10] = g))
      : (g = n[10]),
    g
  );
}
function _(e) {
  return (0, y.jsx)(h, { ...e }, `${e.hostId}:${e.threadId}`);
}
var v, y;
function b() {
  return (b = e(() => {
    ((v = s()), o(), n(), l(), d(), m(), p(), (y = a()));
  }))();
}
b();
export { g as TopOfMindTasksPanel };
//# sourceMappingURL=panel-3a2e730fd864.js.map
