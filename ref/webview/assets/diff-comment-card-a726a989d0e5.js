import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
var a, o;
function s() {
  return (s = e(() => {
    ((a = `_footer_szv62_1`), (o = { footer: a }));
  }))();
}
function c(e) {
  let t = (0, u.c)(10),
    { children: n, action: r, footer: i } = e,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = (0, d.jsx)(`div`, {
        className: `min-h-token-button-composer-sm min-w-0 flex-1 break-words whitespace-pre-wrap`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = a));
  let o;
  t[2] === r
    ? (o = t[3])
    : ((o =
        r ??
        (0, d.jsx)(`span`, {
          "aria-hidden": `true`,
          className: `size-token-button-composer-sm shrink-0`,
        })),
      (t[2] = r),
      (t[3] = o));
  let s;
  t[4] !== a || t[5] !== o
    ? ((s = (0, d.jsxs)(`div`, {
        className: `flex min-w-0 items-start gap-2`,
        children: [a, o],
      })),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s))
    : (s = t[6]);
  let c;
  return (
    t[7] !== i || t[8] !== s
      ? ((c = (0, d.jsxs)(`div`, {
          className: `px-3 pt-1 pb-2 text-sm leading-5`,
          children: [s, i],
        })),
        (t[7] = i),
        (t[8] = s),
        (t[9] = c))
      : (c = t[9]),
    c
  );
}
function l(e) {
  let n = (0, u.c)(30),
    {
      authorAvatar: r,
      authorLabel: i,
      body: a,
      className: s,
      footer: c,
      headerAccessory: l,
      headerLayout: f,
      headerSuffix: p,
      surfaceVariant: m,
      onHeaderClick: h,
      onPointerDownCapture: g,
    } = e,
    _ = f === void 0 ? `wrap` : f,
    v = m === void 0 ? `default` : m,
    y = a != null,
    b = v !== `inline` && `border border-default`,
    x = v === "default" && `bg-primary-soft-alpha`,
    S;
  n[0] !== s || n[1] !== b || n[2] !== x
    ? ((S = t(`group/comment overflow-hidden rounded-lg`, b, x, s)),
      (n[0] = s),
      (n[1] = b),
      (n[2] = x),
      (n[3] = S))
    : (S = n[3]);
  let C = _ === `wrap` && `flex-wrap`,
    w = y || p != null ? `pb-0.5` : `pb-2`,
    T = h != null && `cursor-interaction`,
    E;
  n[4] !== C || n[5] !== w || n[6] !== T
    ? ((E = t(
        `flex items-center justify-between gap-2 px-3 pt-2 select-none`,
        C,
        w,
        T,
      )),
      (n[4] = C),
      (n[5] = w),
      (n[6] = T),
      (n[7] = E))
    : (E = n[7]);
  let D = _ === `truncate` && `flex-1`,
    O;
  n[8] === D
    ? (O = n[9])
    : ((O = t(`flex min-h-6 min-w-0 items-center gap-2.5`, D)),
      (n[8] = D),
      (n[9] = O));
  let k;
  n[10] === i
    ? (k = n[11])
    : ((k = (0, d.jsx)(`div`, {
        className: `flex min-w-0 items-center gap-1.5`,
        children: (0, d.jsx)(`span`, {
          className: `flex min-w-0 items-center truncate text-xs leading-4 text-codex-description`,
          children: i,
        }),
      })),
      (n[10] = i),
      (n[11] = k));
  let A;
  n[12] !== r || n[13] !== O || n[14] !== k
    ? ((A = (0, d.jsxs)(`div`, { className: O, children: [r, k] })),
      (n[12] = r),
      (n[13] = O),
      (n[14] = k),
      (n[15] = A))
    : (A = n[15]);
  let j;
  n[16] !== l || n[17] !== h || n[18] !== A || n[19] !== E
    ? ((j = (0, d.jsxs)(`div`, {
        className: E,
        role: `presentation`,
        onClick: h,
        children: [A, l],
      })),
      (n[16] = l),
      (n[17] = h),
      (n[18] = A),
      (n[19] = E),
      (n[20] = j))
    : (j = n[20]);
  let M = y ? a : null,
    N;
  n[21] === c
    ? (N = n[22])
    : ((N =
        c == null
          ? null
          : (0, d.jsx)(`div`, {
              className: t(
                o.footer,
                `flex items-center justify-end px-3 py-2 text-sm leading-5 text-codex-description`,
              ),
              children: c,
            })),
      (n[21] = c),
      (n[22] = N));
  let P;
  return (
    n[23] !== p ||
    n[24] !== g ||
    n[25] !== j ||
    n[26] !== M ||
    n[27] !== N ||
    n[28] !== S
      ? ((P = (0, d.jsxs)(`div`, {
          className: S,
          onPointerDownCapture: g,
          children: [j, p, M, N],
        })),
        (n[23] = p),
        (n[24] = g),
        (n[25] = j),
        (n[26] = M),
        (n[27] = N),
        (n[28] = S),
        (n[29] = P))
      : (P = n[29]),
    P
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = i()), n(), s(), (d = r()));
  }))();
}
export { c as n, f as r, l as t };
//# sourceMappingURL=diff-comment-card-a726a989d0e5.js.map
