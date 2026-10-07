const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./shiki-highlight-provider-eb580e99a584.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./register-pierre-themes-c8b5f9a9419a.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  CEt as n,
  CMt as r,
  Qun as i,
  bE as a,
  cfn as o,
  eln as s,
  jEt as c,
  sfn as l,
  vYt as u,
  xE as d,
  xMt as f,
  yZt as p,
} from "./app-shared-122c56612a72.js";
import {
  Jft as m,
  Qft as h,
  Xft as g,
  aYt as _,
  e1t as v,
  iYt as y,
  n1t as b,
  oYt as x,
  t1t as S,
} from "./app-initial-69cd8dbddec5.js";
import { n as C, t as w } from "./file-diff-presentation-eaabd748f5f2.js";
import { a as T, i as E } from "./register-pierre-themes-c8b5f9a9419a.js";
import {
  n as D,
  r as O,
} from "./virtualized-file-diff-line-position-ea3c74ff65e3.js";
function k(e) {
  let t = (0, A.c)(3),
    { children: n } = e,
    r = T();
  if (N) return n;
  let i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i =
          r == null
            ? (0, M.jsx)(j.Suspense, {
                fallback: null,
                children: (0, M.jsx)(P, { children: n }),
              })
            : n),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
var A, j, M, N, P;
function F() {
  return (F = e(() => {
    ((A = l()),
      E(),
      (j = o()),
      f(),
      (M = s()),
      t(),
      (N = r()),
      (P = (0, j.lazy)(async () => ({
        default: (
          await i(
            async () => {
              let { ShikiHighlightProvider: e } = await import(
                `./shiki-highlight-provider-eb580e99a584.js`
              );
              return { ShikiHighlightProvider: e };
            },
            __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
            import.meta.url,
          )
        ).ShikiHighlightProvider,
      }))));
  }))();
}
function I(e) {
  let t = (0, R.c)(41),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ alignCommentGutter: i, lineDiffType: n, ...r } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a = i !== void 0 && i,
    o = S(),
    s = b(o),
    l = c(p.lightCodeThemeId),
    u = c(p.darkCodeThemeId),
    f = c(p.diffMarkerStyle);
  d();
  let m = f === `symbols`,
    v;
  t[4] !== s || t[5] !== u || t[6] !== l
    ? ((v = s === `light` ? h(l, `light`) : h(u, `dark`)),
      (t[4] = s),
      (t[5] = u),
      (t[6] = l),
      (t[7] = v))
    : (v = t[7]);
  let y = v,
    x,
    C,
    T,
    E,
    D,
    A,
    j,
    M,
    N,
    P;
  if (t[8] !== a || t[9] !== n || t[10] !== r || t[11] !== y || t[12] !== m) {
    g(void 0);
    let e;
    t[23] === r.fileDiff
      ? (e = t[24])
      : ((e = _(r.fileDiff)), (t[23] = r.fileDiff), (t[24] = e));
    let i = e;
    ((C = k),
      t[25] === n
        ? (T = t[26])
        : ((T = n == null ? null : (0, B.jsx)(L, { lineDiffType: n })),
          (t[25] = n),
          (t[26] = T)),
      (x = w),
      (E = r),
      (D = i),
      (A = a),
      (j = m ? `classic` : `bars`),
      (M = n),
      (N = O),
      (P = y.name),
      (t[8] = a),
      (t[9] = n),
      (t[10] = r),
      (t[11] = y),
      (t[12] = m),
      (t[13] = x),
      (t[14] = C),
      (t[15] = T),
      (t[16] = E),
      (t[17] = D),
      (t[18] = A),
      (t[19] = j),
      (t[20] = M),
      (t[21] = N),
      (t[22] = P));
  } else
    ((x = t[13]),
      (C = t[14]),
      (T = t[15]),
      (E = t[16]),
      (D = t[17]),
      (A = t[18]),
      (j = t[19]),
      (M = t[20]),
      (N = t[21]),
      (P = t[22]));
  let F = s,
    I;
  t[27] !== x ||
  t[28] !== F ||
  t[29] !== E ||
  t[30] !== D ||
  t[31] !== A ||
  t[32] !== j ||
  t[33] !== M ||
  t[34] !== N ||
  t[35] !== P
    ? ((I = (0, B.jsx)(x, {
        ...E,
        fileDiff: D,
        alignCommentGutter: A,
        diffIndicators: j,
        lineDiffType: M,
        onPostRenderInstance: N,
        theme: P,
        themeType: F,
      })),
      (t[27] = x),
      (t[28] = F),
      (t[29] = E),
      (t[30] = D),
      (t[31] = A),
      (t[32] = j),
      (t[33] = M),
      (t[34] = N),
      (t[35] = P),
      (t[36] = I))
    : (I = t[36]);
  let z;
  return (
    t[37] !== C || t[38] !== T || t[39] !== I
      ? ((z = (0, B.jsxs)(C, { children: [T, I] })),
        (t[37] = C),
        (t[38] = T),
        (t[39] = I),
        (t[40] = z))
      : (z = t[40]),
    z
  );
}
function L(e) {
  let t = (0, R.c)(4),
    { lineDiffType: n } = e,
    r = T(),
    i,
    a;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = () => {
          if (r == null) return;
          let e = r.getDiffRenderOptions();
          e.lineDiffType !== n && r.setRenderOptions({ ...e, lineDiffType: n });
        }),
        (a = [n, r]),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i),
        (t[3] = a))
      : ((i = t[2]), (a = t[3])),
    (0, z.useEffect)(i, a),
    null
  );
}
var R, z, B;
function V() {
  return (V = e(() => {
    ((R = l()),
      E(),
      u(),
      (z = o()),
      C(),
      y(),
      F(),
      D(),
      n(),
      m(),
      v(),
      a(),
      x(),
      (B = s()));
  }))();
}
export { F as i, V as n, k as r, I as t };
//# sourceMappingURL=file-diff-e453bdb9267b.js.map
