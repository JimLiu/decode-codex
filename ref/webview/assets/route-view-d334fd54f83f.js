import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  P$ as n,
  Y5t as r,
  cfn as i,
  f7t as a,
  m7t as o,
  n7t as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import {
  Bp as l,
  D5t as u,
  GF as d,
  Jen as f,
  Rp as p,
  UF as m,
  VF as h,
  WF as g,
  _Ln as _,
  dLn as v,
  i5 as y,
  nI as b,
  o5 as x,
  tI as S,
} from "./app-initial-69cd8dbddec5.js";
import { a as C, n as w } from "./actions-61ae8b004001.js";
import { n as T, t as E } from "./open-b0157c21e797.js";
function D(e) {
  let n = (0, O.c)(14),
    { navigationKey: r, target: i, preserveRestoredSelection: a } = e,
    c = a === void 0 || a,
    l = o(t),
    u = s(),
    h;
  n[0] !== u || n[1] !== r || n[2] !== c || n[3] !== l || n[4] !== i.collection
    ? ((h = () => {
        p(u) != null ||
          l.get(d) ||
          l.get(m).clientThreadId !== l.value.clientThreadId ||
          l.get(g) === r ||
          (c && l.get(b) === r) ||
          (l.get(C)?.clientThreadId === l.value.clientThreadId &&
            l.get(C)?.navigationKey === r) ||
          T(l, i.collection, {
            addToHistory: !1,
            collectionHref:
              i.collection === `sites` ? u.pathname + u.search : void 0,
            reuseBrowseTab: i.collection === `all`,
          });
      }),
      (n[0] = u),
      (n[1] = r),
      (n[2] = c),
      (n[3] = l),
      (n[4] = i.collection),
      (n[5] = h))
    : (h = n[5]);
  let _ = (0, k.useEffectEvent)(h),
    y;
  n[6] !== _ || n[7] !== l
    ? ((y = () =>
        l.watch((e) => {
          let { get: t } = e;
          t(f) != null && t(x) && t(v) && !t(d) && _();
        })),
      (n[6] = _),
      (n[7] = l),
      (n[8] = y))
    : (y = n[8]);
  let S;
  return (
    n[9] !== r || n[10] !== c || n[11] !== l || n[12] !== i.collection
      ? ((S = [r, c, l, i.collection]),
        (n[9] = r),
        (n[10] = c),
        (n[11] = l),
        (n[12] = i.collection),
        (n[13] = S))
      : (S = n[13]),
    (0, k.useLayoutEffect)(y, S),
    null
  );
}
var O, k;
function A() {
  return (A = e(() => {
    ((O = c()),
      a(),
      (k = i()),
      r(),
      _(),
      u(),
      n(),
      S(),
      l(),
      w(),
      y(),
      h(),
      E());
  }))();
}
A();
export { D as SpacesWorkspaceContentRoute };
//# sourceMappingURL=route-view-d334fd54f83f.js.map
