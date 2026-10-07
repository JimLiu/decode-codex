import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  HI as n,
  KI as r,
  KJt as i,
  cfn as a,
  eln as o,
  f7t as s,
  m7t as c,
  rF as l,
  sF as u,
  sfn as d,
} from "./app-shared-122c56612a72.js";
import {
  $2t as f,
  Akn as p,
  B0t as m,
  CSn as h,
  Fmn as g,
  Lkn as _,
  Pmn as v,
  Q2t as y,
  Ubn as b,
  Wxn as x,
  X0t as S,
  fpn as C,
  kbn as w,
  ppn as T,
  zmn as E,
} from "./app-initial-69cd8dbddec5.js";
import { Mr as D, Nr as O } from "./app-primary-1a9a7a89414a.js";
function k(e) {
  let r = (0, A.c)(5),
    { conversationId: i } = e,
    a = c(t),
    { mutate: o } = S(),
    s,
    l;
  return (
    r[0] !== i || r[1] !== o || r[2] !== a
      ? ((s = () => {
          let e = !1,
            t = a.watch((t) => {
              let { get: n } = t;
              if (n(C) !== !0) {
                e = !1;
                return;
              }
              if (e) return;
              let r = n(p, i);
              if (r == null) return;
              if (n(_, i) === `tpp`) {
                e = !0;
                return;
              }
              let { data: o } = n(w, r);
              o != null &&
                ((e = !0),
                f(a, r).catch(() => {
                  e = !1;
                }));
            }),
            r = a.watch((e) => {
              let { get: t } = e,
                r = t(C) === !0;
              if ((h(a, i, r), !r)) return;
              let s = t(p, i);
              if (s == null || t(g, s) !== !0) return;
              let c = n(s);
              (u(a, c, a.get(E, c)), o(s));
            });
          return () => {
            (t(), r(), h(a, i, !1));
          };
        }),
        (l = [i, o, a]),
        (r[0] = i),
        (r[1] = o),
        (r[2] = a),
        (r[3] = s),
        (r[4] = l))
      : ((s = r[3]), (l = r[4])),
    (0, j.useEffect)(s, l),
    null
  );
}
var A, j;
function M() {
  return (M = e(() => {
    ((A = d()), s(), (j = a()), T(), m(), i(), l(), v(), r(), b(), y(), x());
  }))();
}
function N(e) {
  let t = (0, F.c)(3),
    { children: n } = e,
    [r] = (0, I.useState)(P),
    i;
  return (
    t[0] !== r || t[1] !== n
      ? ((i = (0, L.jsx)(D, { value: r, children: n })),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function P() {
  let e = null,
    t = new Set(),
    n = (n) => {
      e = n;
      for (let e of t) e();
    };
  return {
    getSnapshot: () => e,
    subscribe: (e) => (
      t.add(e),
      () => {
        t.delete(e);
      }
    ),
    register: (t) => (
      n(t),
      () => {
        e === t && n(null);
      }
    ),
  };
}
var F, I, L;
function R() {
  return (R = e(() => {
    ((F = d()), (I = a()), O(), (L = o()));
  }))();
}
export { M as i, R as n, k as r, N as t };
//# sourceMappingURL=composer-provider-f0b84800cae5.js.map
