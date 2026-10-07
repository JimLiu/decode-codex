import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $k as n,
  Dqt as r,
  GJt as i,
  KJt as a,
  QMt as o,
  R7t as s,
  W7t as c,
  X3t as l,
  eA as u,
  f7t as d,
  fTt as f,
  g2 as p,
  h2 as m,
  jTt as h,
  kqt as g,
  vYt as _,
  yTt as v,
} from "./app-shared-122c56612a72.js";
import { a as y, r as b } from "./computer-history-query-75d4796db2a4.js";
function x(e, t) {
  if (t == null) return e;
  if (e.knownSuggestions == null)
    return { knownSuggestions: t, unreadSkillsSuggestions: [] };
  let n = [...e.knownSuggestions],
    r = [];
  for (let e of t) {
    let t = n.findIndex((t) => C(t, e));
    t === -1 ? (n.push(e), e.type === `skill` && r.push(e)) : (n[t] = e);
  }
  return {
    knownSuggestions: n,
    unreadSkillsSuggestions: [...S(e.unreadSkillsSuggestions, t), ...r],
  };
}
function S(e, t) {
  return e.flatMap((e) => {
    let n = t.find((t) => C(e, t));
    return n == null ? [] : [n];
  });
}
function C(e, t) {
  return (
    e.type === t.type &&
    e.name.trim().toLowerCase() === t.name.trim().toLowerCase() &&
    e.interval.startMs < t.interval.endMs &&
    t.interval.startMs < e.interval.endMs
  );
}
var w, T, E, D;
function O() {
  return (O = e(() => {
    (d(),
      _(),
      y(),
      m(),
      v(),
      u(),
      a(),
      g(),
      o(),
      (w = s(i, ({ get: e }) => {
        if (n?.chronicle == null || e(p) !== `macOS` || !e(t, `3488289778`))
          return !1;
        let i = e(h, r);
        if (!i.isSuccess || l(i.data?.config, `chronicle`) !== !0) return !1;
        let a = e(f, { hostId: r });
        return !(
          a.isPending ||
          a.data?.requirements?.featureRequirements?.chronicle === !1
        );
      })),
      (T = s(i, ({ get: e }) => {
        if (!e(w)) return null;
        let t = e(b);
        return !t.isSuccess || t.data == null ? null : t.data;
      })),
      (E = c(
        i,
        () => ({ knownSuggestions: null, unreadSkillsSuggestions: [] }),
        {
          onMount: (e, t) =>
            t.watch(({ get: t }) => {
              let n = t(T);
              e((e) => x(e, n));
            }),
        },
      )),
      (D = c(i, null, {
        onMount: (e, t) =>
          t.watch(({ get: e }) => {
            e(E).unreadSkillsSuggestions.length > 0 &&
              t.set(E, (e) => ({ ...e, unreadSkillsSuggestions: [] }));
          }),
      })));
  }))();
}
export { O as a, w as i, E as n, T as r, D as t };
//# sourceMappingURL=computer-history-suggestions-8f16417229b3.js.map
