import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  EJt as t,
  GC as n,
  HC as r,
  Nin as i,
  Oin as a,
  WC as o,
  _Q as s,
  eln as c,
  gQ as l,
  sfn as u,
  vQ as d,
  wJt as f,
} from "./app-shared-122c56612a72.js";
import {
  Fj as p,
  Ij as m,
  dHn as h,
  uHn as g,
} from "./app-initial-69cd8dbddec5.js";
import { t as _ } from "./markdown-outline-d52559b55f40.js";
function v(e) {
  let t = (0, y.c)(31),
    {
      title: n,
      path: a,
      isMarkdown: s,
      icon: c,
      hideFilePath: u,
      hasUnsavedChanges: m,
      content: h,
    } = e,
    v = u !== void 0 && u,
    S;
  if (t[0] !== s || t[1] !== a) {
    let e = s ? `markdown` : null;
    (a != null && (e = l(a) ?? f(a).toLowerCase()),
      (S = g.find((t) => {
        let { id: n, aliases: r } = t;
        return n === e || (e != null && r?.includes(e));
      })?.name),
      (t[0] = s),
      (t[1] = a),
      (t[2] = S));
  } else S = t[2];
  let C = S;
  if ((a == null || a === n) && h == null && !m && C == null) return null;
  let w = h != null && h.length <= x ? 1 : null;
  if (h != null && w != null) for (let e of h.matchAll(/\r\n|\r|\n/g)) w += 1;
  let T;
  t[3] !== h || t[4] !== s || t[5] !== a
    ? ((T = h != null && (s ?? (a != null && d(a))) ? _(h.slice(0, x)) : null),
      (t[3] = h),
      (t[4] = s),
      (t[5] = a),
      (t[6] = T))
    : (T = t[6]);
  let E = T,
    D = a == null ? null : r[o(a)],
    O;
  t[7] !== D || t[8] !== c
    ? ((O = c ?? (D ? (0, b.jsx)(D, { className: `icon-sm` }) : null)),
      (t[7] = D),
      (t[8] = c),
      (t[9] = O))
    : (O = t[9]);
  let k = v || a === n ? null : a,
    A;
  t[10] === n
    ? (A = t[11])
    : ((A = (0, b.jsx)(`span`, {
        className: `line-clamp-2 min-w-0`,
        children: n,
      })),
      (t[10] = n),
      (t[11] = A));
  let j;
  t[12] === m
    ? (j = t[13])
    : ((j =
        m &&
        (0, b.jsxs)(`span`, {
          className: `flex h-5 shrink-0 items-center text-codex-description`,
          children: [
            (0, b.jsx)(`span`, {
              "aria-hidden": !0,
              className: `h-1 w-1 rounded-full bg-text-secondary`,
            }),
            (0, b.jsx)(`span`, {
              className: `sr-only`,
              children: (0, b.jsx)(i, {
                id: `tabThumbnail.file.unsaved`,
                defaultMessage: `Unsaved changes`,
                description: `Status of a file with an unsaved draft in a tab thumbnail`,
              }),
            }),
          ],
        })),
      (t[12] = m),
      (t[13] = j));
  let M;
  t[14] !== A || t[15] !== j
    ? ((M = (0, b.jsxs)(`span`, {
        className: `flex min-w-0 items-start gap-2`,
        children: [A, j],
      })),
      (t[14] = A),
      (t[15] = j),
      (t[16] = M))
    : (M = t[16]);
  let N;
  t[17] !== C || t[18] !== w
    ? ((N = (C != null || w != null) && {
        kind: `text`,
        lines: 1,
        variant: `caption`,
        content:
          w == null
            ? C
            : (0, b.jsx)(i, {
                id: `tabThumbnail.file.metadata`,
                defaultMessage: `{hasLanguage, select, true {{language} · } other {}}{lineCount, plural, one {# line} other {# lines}}`,
                description: `File language when known, followed by the number of lines in its full cached text or unsaved draft`,
                values: { hasLanguage: C != null, language: C, lineCount: w },
              }),
      }),
      (t[17] = C),
      (t[18] = w),
      (t[19] = N))
    : (N = t[19]);
  let P;
  t[20] !== h || t[21] !== E
    ? ((P = !!h && {
        kind: `text`,
        content: E ?? h.slice(0, 600),
        lines: 8,
        variant: E ? `body` : `code`,
      }),
      (t[20] = h),
      (t[21] = E),
      (t[22] = P))
    : (P = t[22]);
  let F;
  t[23] !== P || t[24] !== N
    ? ((F = [N, P]), (t[23] = P), (t[24] = N), (t[25] = F))
    : (F = t[25]);
  let I;
  return (
    t[26] !== F || t[27] !== O || t[28] !== k || t[29] !== M
      ? ((I = (0, b.jsx)(p, { icon: O, subtitle: k, title: M, sections: F })),
        (t[26] = F),
        (t[27] = O),
        (t[28] = k),
        (t[29] = M),
        (t[30] = I))
      : (I = t[30]),
    I
  );
}
var y, b, x;
function S() {
  return (S = e(() => {
    ((y = u()), a(), h(), m(), s(), n(), t(), (b = c()), (x = 65536));
  }))();
}
export { S as n, v as t };
//# sourceMappingURL=thumbnail-7b3331a390c7.js.map
