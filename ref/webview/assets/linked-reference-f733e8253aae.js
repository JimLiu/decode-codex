import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  cfn as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
import {
  FO as o,
  Is as s,
  JOn as c,
  Ls as l,
  PO as u,
  XOn as d,
  mo as f,
  po as p,
} from "./app-initial-69cd8dbddec5.js";
import { ns as m, ts as h } from "./app-primary-1a9a7a89414a.js";
function g(e) {
  let n = (0, v.c)(19),
    {
      imageAspectClassName: r,
      subtitle: i,
      thumbnailUrl: a,
      title: o,
      url: c,
    } = e,
    l = r === void 0 ? `aspect-[4/3]` : r,
    d = f(),
    p = (0, y.useContext)(s),
    m = d?.shouldBlockExternalEgress === !0 || p === `restricted`,
    h;
  n[0] !== l || n[1] !== m || n[2] !== a || n[3] !== o || n[4] !== c
    ? ((h =
        a == null
          ? (0, b.jsx)(`div`, {
              className: t(
                l,
                `flex w-20 shrink-0 items-center justify-center rounded bg-surface-secondary/85`,
              ),
              children:
                c == null
                  ? null
                  : (0, b.jsx)(u, {
                      className: `icon-md`,
                      href: c,
                      loadRemote: !m,
                    }),
            })
          : m
            ? (0, b.jsx)(`div`, {
                className: t(
                  l,
                  `w-20 shrink-0 rounded bg-surface-secondary/85`,
                ),
              })
            : (0, b.jsx)(`img`, {
                alt: o,
                className: t(l, `m-0 w-20 shrink-0 rounded object-cover`),
                src: a,
              })),
      (n[0] = l),
      (n[1] = m),
      (n[2] = a),
      (n[3] = o),
      (n[4] = c),
      (n[5] = h))
    : (h = n[5]);
  let g;
  n[6] === o
    ? (g = n[7])
    : ((g = (0, b.jsx)(`div`, {
        className: `line-clamp-2 font-medium text-default`,
        children: o,
      })),
      (n[6] = o),
      (n[7] = g));
  let x;
  n[8] === i
    ? (x = n[9])
    : ((x =
        i == null
          ? null
          : (0, b.jsx)(`div`, {
              className: `mt-1 line-clamp-2 text-secondary`,
              children: i,
            })),
      (n[8] = i),
      (n[9] = x));
  let S;
  n[10] !== g || n[11] !== x
    ? ((S = (0, b.jsxs)(`div`, { className: `min-w-0`, children: [g, x] })),
      (n[10] = g),
      (n[11] = x),
      (n[12] = S))
    : (S = n[12]);
  let C;
  n[13] !== h || n[14] !== S
    ? ((C = (0, b.jsxs)(`div`, {
        className: `flex min-w-0 gap-3 rounded-md border border-subtle bg-surface-secondary p-2`,
        children: [h, S],
      })),
      (n[13] = h),
      (n[14] = S),
      (n[15] = C))
    : (C = n[15]);
  let w = C,
    T;
  return (
    n[16] !== w || n[17] !== c
      ? ((T =
          c == null
            ? w
            : (0, b.jsx)(_, {
                className: `block no-underline`,
                href: c,
                children: w,
              })),
        (n[16] = w),
        (n[17] = c),
        (n[18] = T))
      : (T = n[18]),
    T
  );
}
function _(e) {
  let n = (0, v.c)(9),
    { ref: r, children: i, className: a, href: o } = e,
    s;
  n[0] === o
    ? (s = n[1])
    : ((s = o == null ? null : c(o)), (n[0] = o), (n[1] = s));
  let l = s;
  if (l == null) return null;
  let u;
  n[2] === a
    ? (u = n[3])
    : ((u = t(`cursor-interaction`, a)), (n[2] = a), (n[3] = u));
  let d;
  return (
    n[4] !== i || n[5] !== r || n[6] !== l || n[7] !== u
      ? ((d = (0, b.jsx)(h, {
          ref: r,
          className: u,
          href: l,
          initiator: `markdown_link_click`,
          children: i,
        })),
        (n[4] = i),
        (n[5] = r),
        (n[6] = l),
        (n[7] = u),
        (n[8] = d))
      : (d = n[8]),
    d
  );
}
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = a()), n(), (y = r()), o(), d(), l(), m(), p(), (b = i()));
  }))();
}
export { _ as n, x as r, g as t };
//# sourceMappingURL=linked-reference-f733e8253aae.js.map
