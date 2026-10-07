import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Ucn as i,
  eln as a,
  f7t as o,
  sfn as s,
  y7t as c,
} from "./app-shared-122c56612a72.js";
import {
  Cot as l,
  GFn as u,
  Iot as d,
  Q7 as f,
  e9 as p,
  lot as m,
  qFn as h,
  t9 as g,
} from "./app-initial-69cd8dbddec5.js";
import { o as _, s as v } from "./library-item-layout-4b6fd15870ae.js";
function y(e) {
  let t = (0, x.c)(6),
    { reserveDisclosureSpace: n, showSource: r } = e,
    i = n !== void 0 && n,
    a = r !== void 0 && r,
    o = c(l),
    s = c(d),
    u = i ? 0 : void 0,
    f = o === `shared`,
    p = o === `deleted`,
    m;
  return (
    t[0] !== s || t[1] !== a || t[2] !== u || t[3] !== f || t[4] !== p
      ? ((m = (0, S.jsx)(b, {
          treeDepth: u,
          showSource: a,
          showSharedBy: f,
          showSize: s,
          sizeBeforeDate: p,
        })),
        (t[0] = s),
        (t[1] = a),
        (t[2] = u),
        (t[3] = f),
        (t[4] = p),
        (t[5] = m))
      : (m = t[5]),
    m
  );
}
function b(e) {
  let r = (0, x.c)(23),
    {
      loadingLabel: i,
      rowCount: a,
      showSource: o,
      showSharedBy: s,
      showSize: c,
      sizeBeforeDate: l,
      treeDepth: d,
    } = e,
    m = a === void 0 ? 10 : a,
    h = o !== void 0 && o,
    g = s !== void 0 && s,
    v = c !== void 0 && c,
    y = l !== void 0 && l,
    b;
  r[0] !== v || r[1] !== y
    ? ((b = v
        ? (0, S.jsx)(`div`, {
            className: t(
              `hidden w-22 shrink-0 @lg/library-row:block`,
              y && `@3xl/library-row:w-40`,
            ),
            children: (0, S.jsx)(u, {
              className: `w-16`,
              size: `sm`,
              variant: `chatgpt-project`,
            }),
          })
        : null),
      (r[0] = v),
      (r[1] = y),
      (r[2] = b))
    : (b = r[2]);
  let C = b,
    w;
  r[3] === i
    ? (w = r[4])
    : ((w =
        i ??
        (0, S.jsx)(n, {
          id: `libraryNext.results.loading`,
          defaultMessage: `Loading library`,
          description: `Accessible status while the Library is fetching its first page of results`,
        })),
      (r[3] = i),
      (r[4] = w));
  let T;
  r[5] === w
    ? (T = r[6])
    : ((T = (0, S.jsx)(`span`, { className: `sr-only`, children: w })),
      (r[5] = w),
      (r[6] = T));
  let E;
  if (
    r[7] !== m ||
    r[8] !== g ||
    r[9] !== h ||
    r[10] !== y ||
    r[11] !== C ||
    r[12] !== d
  ) {
    let e;
    (r[14] !== g || r[15] !== h || r[16] !== y || r[17] !== C || r[18] !== d
      ? ((e = (e, n) =>
          (0, S.jsx)(
            p,
            {
              role: `presentation`,
              "aria-hidden": !0,
              children: (0, S.jsx)(f, {
                density: `row`,
                title: ``,
                isSelected: !1,
                hasInteractiveContent: !0,
                buttonProps: { disabled: !0 },
                children: (0, S.jsxs)(`div`, {
                  className: `flex min-h-10 min-w-0 items-center gap-4`,
                  children: [
                    (0, S.jsxs)(`div`, {
                      className: `flex min-w-0 flex-1 items-center`,
                      children: [
                        d == null ? null : (0, S.jsx)(_, { depth: d }),
                        (0, S.jsx)(`div`, {
                          className: `size-8 shrink-0`,
                          children: (0, S.jsx)(u, {
                            size: `fill`,
                            variant: `chatgpt-project`,
                          }),
                        }),
                        (0, S.jsxs)(`div`, {
                          className: `ms-3 min-w-0 flex-1`,
                          children: [
                            (0, S.jsx)(u, {
                              className: `w-1/2`,
                              size: `sm`,
                              variant: `chatgpt-project`,
                            }),
                            (0, S.jsx)(u, {
                              className: `mt-2 w-16 @lg/library-row:hidden`,
                              size: `sm`,
                              variant: `chatgpt-project`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    h
                      ? (0, S.jsx)(`div`, {
                          className: t(
                            `hidden shrink-0 @3xl/library-row:block`,
                            y ? `w-40` : `w-60`,
                          ),
                          children: (0, S.jsx)(u, {
                            className: `w-24`,
                            size: `sm`,
                            variant: `chatgpt-project`,
                          }),
                        })
                      : null,
                    g
                      ? (0, S.jsx)(`div`, {
                          className: `hidden w-2/5 shrink-0 @3xl/library-row:block`,
                          children: (0, S.jsx)(u, {
                            className: `w-16`,
                            size: `sm`,
                            variant: `chatgpt-project`,
                          }),
                        })
                      : null,
                    y ? C : null,
                    (0, S.jsx)(`div`, {
                      className: `hidden w-40 shrink-0 @lg/library-row:block`,
                      children: (0, S.jsx)(u, {
                        className: `w-24`,
                        size: `sm`,
                        variant: `chatgpt-project`,
                      }),
                    }),
                    y ? null : C,
                    (0, S.jsx)(`div`, {
                      className: `w-9 shrink-0 @lg/library-row:w-16`,
                    }),
                  ],
                }),
              }),
            },
            n,
          )),
        (r[14] = g),
        (r[15] = h),
        (r[16] = y),
        (r[17] = C),
        (r[18] = d),
        (r[19] = e))
      : (e = r[19]),
      (E = Array.from({ length: m }, e)),
      (r[7] = m),
      (r[8] = g),
      (r[9] = h),
      (r[10] = y),
      (r[11] = C),
      (r[12] = d),
      (r[13] = E));
  } else E = r[13];
  let D;
  return (
    r[20] !== T || r[21] !== E
      ? ((D = (0, S.jsxs)(`div`, {
          className: `@container/library-row`,
          role: `status`,
          "aria-busy": `true`,
          children: [T, E],
        })),
        (r[20] = T),
        (r[21] = E),
        (r[22] = D))
      : (D = r[22]),
    D
  );
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = s()), i(), o(), r(), g(), h(), m(), v(), (S = a()));
  }))();
}
export { b as n, C as r, y as t };
//# sourceMappingURL=library-list-skeleton-74266bb64ed2.js.map
