import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  cfn as t,
  eln as n,
  f7t as r,
  g7t as i,
  sfn as a,
  y7t as o,
} from "./app-shared-122c56612a72.js";
import { HPn as s, KPn as c, iFn as l } from "./app-initial-69cd8dbddec5.js";
import { r as u, t as d } from "./load-metrics-state-38aecad8acfa.js";
function f(e) {
  let t = (0, m.c)(10),
    n;
  t[0] !== e.documentId ||
  t[1] !== e.eligible ||
  t[2] !== e.identity ||
  t[3] !== e.kind ||
  t[4] !== e.tabId ||
  t[5] !== e.target
    ? ((n = (0, g.jsx)(p, {
        tabId: e.tabId,
        documentId: e.documentId,
        kind: e.kind,
        identity: e.identity,
        eligible: e.eligible,
        target: e.target,
      })),
      (t[0] = e.documentId),
      (t[1] = e.eligible),
      (t[2] = e.identity),
      (t[3] = e.kind),
      (t[4] = e.tabId),
      (t[5] = e.target),
      (t[6] = n))
    : (n = t[6]);
  let r;
  return (
    t[7] !== e.children || t[8] !== n
      ? ((r = (0, g.jsxs)(g.Fragment, { children: [n, e.children] })),
        (t[7] = e.children),
        (t[8] = n),
        (t[9] = r))
      : (r = t[9]),
    r
  );
}
function p(e) {
  let t = (0, m.c)(10),
    n = i(u, e.tabId),
    r = o(s),
    a = o(c),
    l = (e.target === `bottom` ? r : e.target === `right` && a)
      ? e.identity
      : null,
    d,
    f;
  (t[0] !== l ||
  t[1] !== n ||
  t[2] !== e.documentId ||
  t[3] !== e.eligible ||
  t[4] !== e.kind
    ? ((d = () => n.activate(l, e.eligible, e.documentId, e.kind)),
      (f = [n, l, e.eligible, e.documentId, e.kind]),
      (t[0] = l),
      (t[1] = n),
      (t[2] = e.documentId),
      (t[3] = e.eligible),
      (t[4] = e.kind),
      (t[5] = d),
      (t[6] = f))
    : ((d = t[5]), (f = t[6])),
    (0, h.useLayoutEffect)(d, f));
  let p, g;
  return (
    t[7] === n
      ? ((p = t[8]), (g = t[9]))
      : ((p = () => n.observe()),
        (g = [n]),
        (t[7] = n),
        (t[8] = p),
        (t[9] = g)),
    (0, h.useEffect)(p, g),
    null
  );
}
var m, h, g;
function _() {
  return (_ = e(() => {
    ((m = a()), r(), (h = t()), l(), d(), (g = n()));
  }))();
}
export { _ as n, f as t };
//# sourceMappingURL=load-metrics-eb3e95905409.js.map
