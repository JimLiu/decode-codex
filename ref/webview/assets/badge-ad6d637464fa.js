import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  HMt as n,
  KJt as r,
  KT as i,
  R7t as a,
  YMt as o,
  cfn as s,
  eln as c,
  f7t as l,
  m7t as u,
  qT as d,
  sfn as f,
  y7t as p,
} from "./app-shared-122c56612a72.js";
import { JLn as m, YLn as h } from "./app-initial-69cd8dbddec5.js";
import { B as g, V as _, lb as v } from "./app-primary-1a9a7a89414a.js";
import { o as y, t as b } from "./work-onboarding-1d4e3ac4461e.js";
import { a as x, c as S, r as C } from "./state-56fce5fd92b1.js";
function w(e) {
  let n = (0, E.c)(18),
    r = u(t),
    i = p(k),
    a = p(x),
    s = d(`(min-width: 768px)`),
    c = a && s && i && e.value === `chat` && !e.workRequiresUpgrade,
    l = !c,
    f;
  n[0] === l
    ? (f = n[1])
    : ((f = { disableExposureLog: l }), (n[0] = l), (n[1] = f));
  let h = o(`131701769`, f),
    _;
  n[2] !== c || n[3] !== h
    ? ((_ = c && h.get(`show_work_discovery_badge`, !1)),
      (n[2] = c),
      (n[3] = h),
      (n[4] = _))
    : (_ = n[4]);
  let b = _,
    S,
    C;
  (n[5] !== e.value || n[6] !== r
    ? ((S = () => {
        if (e.value === `work`) return r.watch(T);
      }),
      (C = [e.value, r]),
      (n[5] = e.value),
      (n[6] = r),
      (n[7] = S),
      (n[8] = C))
    : ((S = n[7]), (C = n[8])),
    (0, D.useEffect)(S, C));
  let w;
  n[9] !== s || n[10] !== e || n[11] !== r || n[12] !== b
    ? ((w = (t) => {
        (e.onValueChange(t, s && t === `work` ? b : void 0),
          r.set(
            y,
            e.value === `chat` &&
              t === `work` &&
              r.get(x) &&
              r.get(m) === `work`
              ? r.get(v)
              : null,
          ));
      }),
      (n[9] = s),
      (n[10] = e),
      (n[11] = r),
      (n[12] = b),
      (n[13] = w))
    : (w = n[13]);
  let A;
  return (
    n[14] !== e || n[15] !== w || n[16] !== b
      ? ((A = (0, O.jsx)(g, {
          ...e,
          showWorkDiscoveryBadge: b,
          onValueChange: w,
        })),
        (n[14] = e),
        (n[15] = w),
        (n[16] = b),
        (n[17] = A))
      : (A = n[17]),
    A
  );
}
function T(e) {
  let { get: t, set: n } = e,
    r = t(v);
  if (r != null && t(m) === `work`) {
    let e = t(S, r);
    t(e) && n(e, !1);
  }
}
var E, D, O, k;
function A() {
  return (A = e(() => {
    ((E = f()),
      l(),
      (D = s()),
      b(),
      h(),
      _(),
      i(),
      r(),
      n(),
      C(),
      (O = c()),
      (k = a(t, ({ get: e }) => {
        let t = e(v);
        return t != null && e(e(S, t));
      })));
  }))();
}
A();
export { w as WorkOnboardingModeToggle };
//# sourceMappingURL=badge-ad6d637464fa.js.map
