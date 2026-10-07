import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CEt as t,
  cfn as n,
  eln as r,
  f7t as i,
  jEt as a,
  sfn as o,
  vYt as s,
  y7t as c,
  yZt as l,
} from "./app-shared-122c56612a72.js";
import {
  Jft as u,
  Qft as d,
  e1t as f,
  n1t as p,
  oft as m,
  t1t as h,
  uft as g,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as _,
  i as v,
  r as y,
  t as b,
} from "./register-pierre-themes-c8b5f9a9419a.js";
var x;
function S() {
  return (S = e(() => {
    x = `` + new URL(`worker-1315d491af6d.js`, import.meta.url).href;
  }))();
}
function C() {
  return new Worker(x, { type: `module` });
}
function w() {
  return (w = e(() => {
    S();
  }))();
}
function T(e) {
  let t = (0, D.c)(13),
    { children: n } = e,
    r = h(),
    i = p(r),
    o = a(l.lightCodeThemeId),
    s = a(l.darkCodeThemeId),
    u = c(g),
    f;
  t[0] !== i || t[1] !== s || t[2] !== o
    ? ((f = i === `light` ? d(o, `light`) : d(s, `dark`)),
      (t[0] = i),
      (t[1] = s),
      (t[2] = o),
      (t[3] = f))
    : (f = t[3]);
  let m = f.name,
    _ = u ? `word-alt` : `none`,
    v;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = { workerFactory: C, poolSize: A, totalASTLRUCacheSize: j }),
      (t[4] = v))
    : (v = t[4]);
  let b, x;
  t[5] !== _ || t[6] !== m
    ? ((b = { theme: m, lineDiffType: _, langs: M }),
      (x = (0, k.jsx)(E, { lineDiffType: _, theme: m })),
      (t[5] = _),
      (t[6] = m),
      (t[7] = b),
      (t[8] = x))
    : ((b = t[7]), (x = t[8]));
  let S;
  return (
    t[9] !== n || t[10] !== b || t[11] !== x
      ? ((S = (0, k.jsxs)(y, {
          poolOptions: v,
          highlighterOptions: b,
          children: [x, n],
        })),
        (t[9] = n),
        (t[10] = b),
        (t[11] = x),
        (t[12] = S))
      : (S = t[12]),
    S
  );
}
function E(e) {
  let t = (0, D.c)(5),
    { lineDiffType: n, theme: r } = e,
    i = _(),
    a,
    o;
  return (
    t[0] !== n || t[1] !== r || t[2] !== i
      ? ((a = () => {
          i?.setRenderOptions({ lineDiffType: n, theme: r });
        }),
        (o = [n, r, i]),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i),
        (t[3] = a),
        (t[4] = o))
      : ((a = t[3]), (o = t[4])),
    (0, O.useEffect)(a, o),
    null
  );
}
var D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    ((D = o()),
      v(),
      i(),
      s(),
      (O = n()),
      t(),
      u(),
      f(),
      m(),
      w(),
      b(),
      (k = r()),
      (A = 4),
      (j = 100),
      (M = [`typescript`, `javascript`, `css`, `html`, `python`]));
  }))();
}
N();
export { T as ShikiHighlightProvider };
//# sourceMappingURL=shiki-highlight-provider-eb580e99a584.js.map
