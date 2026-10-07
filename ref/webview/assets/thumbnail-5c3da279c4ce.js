import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GC as t,
  GJt as n,
  KJt as r,
  Nin as i,
  O5t as a,
  O7 as o,
  Oin as s,
  Rin as c,
  UC as l,
  _7t as u,
  cfn as d,
  eln as f,
  f7t as p,
  hW as m,
  m7t as h,
  mW as g,
  sfn as _,
  vYt as v,
  vtt as y,
} from "./app-shared-122c56612a72.js";
import {
  $wn as b,
  Cbn as x,
  Fj as S,
  Ij as C,
  Sbn as w,
  nTn as T,
} from "./app-initial-69cd8dbddec5.js";
import { t as E } from "./format-bytes-9f828acaa58f.js";
function D(e) {
  let t = (0, O.c)(15),
    { icon: n, title: r, path: a, format: o, sizeBytes: s } = e,
    u = c(),
    d;
  t[0] !== n || t[1] !== a
    ? ((d = n ?? (0, k.createElement)(l(a), { className: `icon-sm` })),
      (t[0] = n),
      (t[1] = a),
      (t[2] = d))
    : (d = t[2]);
  let f = o ?? `unknown`,
    p = s != null,
    m;
  t[3] !== u || t[4] !== s
    ? ((m = s == null ? null : E(s, u)), (t[3] = u), (t[4] = s), (t[5] = m))
    : (m = t[5]);
  let h;
  t[6] !== f || t[7] !== p || t[8] !== m
    ? ((h = [
        {
          kind: `text`,
          lines: 1,
          variant: `caption`,
          content: (0, A.jsx)(i, {
            id: `tabThumbnail.file.formatDescription`,
            defaultMessage: `{format, select, image {Image} pdf {PDF} audio {Audio} video {Video} archive {Archive} binary {Binary file} docx {Document} ipynb {Notebook} pptx {Slides} csv {Spreadsheet} tsv {Spreadsheet} xlsx {Spreadsheet} tex {LaTeX} other {File}}{hasSize, select, true { · {size}} other {}}`,
            description: `Known source file format and optional saved file size in a tab thumbnail`,
            values: { format: f, hasSize: p, size: m },
          }),
        },
      ]),
      (t[6] = f),
      (t[7] = p),
      (t[8] = m),
      (t[9] = h))
    : (h = t[9]);
  let g;
  return (
    t[10] !== a || t[11] !== d || t[12] !== h || t[13] !== r
      ? ((g = (0, A.jsx)(S, { title: r, subtitle: a, icon: d, sections: h })),
        (t[10] = a),
        (t[11] = d),
        (t[12] = h),
        (t[13] = r),
        (t[14] = g))
      : (g = t[14]),
    g
  );
}
var O, k, A;
function j() {
  return (j = e(() => {
    ((O = _()), (k = d()), s(), C(), t(), (A = f()));
  }))();
}
function M(e) {
  let t = (0, P.c)(23),
    {
      conversationId: r,
      hostId: i,
      icon: s,
      imageAssetResolver: c,
      title: l,
      sources: d,
      path: f,
      sizeBytes: p,
    } = e,
    m = h(n),
    _;
  t[0] === r
    ? (_ = t[1])
    : ((_ = r == null ? null : { kind: `app-server`, conversationId: a(r) }),
      (t[0] = r),
      (t[1] = _));
  let v = u(x, _),
    y = v != null && v.hostId === i ? v.environmentId : void 0,
    C;
  t[2] !== r ||
  t[3] !== y ||
  t[4] !== i ||
  t[5] !== c ||
  t[6] !== m ||
  t[7] !== d
    ? ((C = () => {
        if (d == null) return null;
        for (let e of d) {
          if (e.startsWith(`data:image/`)) return e;
          let t =
            b(m.queryClient, e, c) ??
            (i == null ? null : g(e, i, m.queryClient, r, y));
          if (t != null) return t;
        }
        return d.find(N) ?? null;
      }),
      (t[2] = r),
      (t[3] = y),
      (t[4] = i),
      (t[5] = c),
      (t[6] = m),
      (t[7] = d),
      (t[8] = C))
    : (C = t[8]);
  let [w] = (0, F.useState)(C);
  if (w == null) {
    let e;
    return (
      t[9] !== s || t[10] !== f || t[11] !== p || t[12] !== l
        ? ((e =
            f == null
              ? null
              : (0, I.jsx)(D, {
                  icon: s,
                  title: l,
                  path: f,
                  format: `image`,
                  sizeBytes: p,
                })),
          (t[9] = s),
          (t[10] = f),
          (t[11] = p),
          (t[12] = l),
          (t[13] = e))
        : (e = t[13]),
      e
    );
  }
  let T;
  t[14] === s
    ? (T = t[15])
    : ((T = s ?? (0, I.jsx)(o, {})), (t[14] = s), (t[15] = T));
  let E;
  t[16] === w
    ? (E = t[17])
    : ((E = [{ kind: `image`, src: w }]), (t[16] = w), (t[17] = E));
  let O;
  return (
    t[18] !== f || t[19] !== T || t[20] !== E || t[21] !== l
      ? ((O = (0, I.jsx)(S, { icon: T, subtitle: f, title: l, sections: E })),
        (t[18] = f),
        (t[19] = T),
        (t[20] = E),
        (t[21] = l),
        (t[22] = O))
      : (O = t[22]),
    O
  );
}
function N(e) {
  return e.startsWith(`blob:`);
}
var P, F, I;
function L() {
  return (L = e(() => {
    ((P = _()),
      p(),
      v(),
      (F = d()),
      C(),
      y(),
      j(),
      m(),
      r(),
      w(),
      T(),
      (I = f()));
  }))();
}
export { j as i, L as n, D as r, M as t };
//# sourceMappingURL=thumbnail-5c3da279c4ce.js.map
