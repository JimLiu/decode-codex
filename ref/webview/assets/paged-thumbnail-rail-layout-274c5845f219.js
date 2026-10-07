import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ev as t,
  Hcn as n,
  LE as r,
  Nin as i,
  Oin as a,
  QT as o,
  RE as s,
  Rin as c,
  Ucn as l,
  Uv as ee,
  Wv as u,
  XT as te,
  cE as d,
  cfn as f,
  eln as p,
  ix as m,
  lE as ne,
  ort as h,
  sfn as g,
  srt as _,
} from "./app-shared-122c56612a72.js";
import { ox as v, sx as y } from "./app-primary-1a9a7a89414a.js";
function b(e) {
  let t = (0, w.c)(36),
    {
      containerRef: n,
      initialPage: r,
      isPageLayoutReady: i,
      onPageChange: a,
      pageSelector: o,
      totalPages: s,
    } = e,
    c = r === void 0 ? 1 : r,
    [l, ee] = (0, T.useState)(c),
    u = (0, T.useRef)(c),
    te = (0, T.useRef)(c),
    d = (0, T.useRef)(null),
    f = (0, T.useRef)(null),
    p = S(l, s),
    m;
  t[0] === a
    ? (m = t[1])
    : ((m = (e) => {
        e !== u.current && ((u.current = e), ee(e), a?.(e));
      }),
      (t[0] = a),
      (t[1] = m));
  let h = ne(m),
    g;
  t[2] !== n || t[3] !== o || t[4] !== h
    ? ((g = (e, t) => {
        let r = n.current;
        if (r == null) return;
        let i = x(r, o).at(e - 1);
        if (i == null) return;
        (f.current?.(), (f.current = null), (d.current = e));
        let a = null,
          s = () => {
            (a != null && (clearTimeout(a), (a = null)),
              r.removeEventListener(`scroll`, l));
          },
          c = () => {
            if (d.current !== e) return;
            ((d.current = null), s());
            let t = C({
              container: r,
              pageElements: x(r, o),
              pageVisibilityByElement: new Map(),
            });
            t != null && h(t);
          },
          l = () => {
            (a != null && clearTimeout(a), (a = setTimeout(c, D)));
          };
        ((f.current = s),
          i.scrollIntoView(
            t == null ? { block: `start` } : { behavior: t, block: `start` },
          ),
          h(e),
          l(),
          r.addEventListener(`scroll`, l));
      }),
      (t[2] = n),
      (t[3] = o),
      (t[4] = h),
      (t[5] = g))
    : (g = t[5]);
  let _ = ne(g),
    v,
    y;
  (t[6] !== n ||
  t[7] !== i ||
  t[8] !== o ||
  t[9] !== _ ||
  t[10] !== s ||
  t[11] !== h
    ? ((v = () => {
        let e = n.current;
        if (
          !i ||
          e == null ||
          s < 1 ||
          te.current == null ||
          x(e, o).length === 0
        )
          return;
        let t = S(te.current, s);
        ((te.current = null), t > 1 ? _(t, void 0) : h(t));
      }),
      (y = [n, i, o, _, s, h]),
      (t[6] = n),
      (t[7] = i),
      (t[8] = o),
      (t[9] = _),
      (t[10] = s),
      (t[11] = h),
      (t[12] = v),
      (t[13] = y))
    : ((v = t[12]), (y = t[13])),
    (0, T.useLayoutEffect)(v, y));
  let b, O;
  (t[14] !== n || t[15] !== i || t[16] !== o || t[17] !== s || t[18] !== h
    ? ((b = () => {
        let e = n.current;
        if (!i || e == null || s < 1 || typeof IntersectionObserver > `u`)
          return;
        let t = x(e, o);
        if (t.length === 0) return;
        let r = new Map(),
          a = new IntersectionObserver(
            (n) => {
              for (let e of n) r.set(e.target, e.intersectionRatio);
              let i = C({
                container: e,
                pageElements: t,
                pageVisibilityByElement: r,
              });
              i != null &&
                (d.current == null || i === d.current) &&
                (i === d.current &&
                  ((d.current = null), f.current?.(), (f.current = null)),
                h(i));
            },
            { root: e, threshold: E },
          );
        for (let e of t) (r.set(e, 0), a.observe(e));
        let c = C({
          container: e,
          pageElements: t,
          pageVisibilityByElement: r,
        });
        return (
          c != null && d.current == null && h(c),
          () => {
            (a.disconnect(),
              (d.current = null),
              f.current?.(),
              (f.current = null));
          }
        );
      }),
      (O = [n, i, o, s, h]),
      (t[14] = n),
      (t[15] = i),
      (t[16] = o),
      (t[17] = s),
      (t[18] = h),
      (t[19] = b),
      (t[20] = O))
    : ((b = t[19]), (O = t[20])),
    (0, T.useEffect)(b, O));
  let k;
  t[21] !== _ || t[22] !== s
    ? ((k = (e, t) => {
        let n = t === void 0 ? `smooth` : t;
        _(S(e, s), n);
      }),
      (t[21] = _),
      (t[22] = s),
      (t[23] = k))
    : (k = t[23]);
  let A = k,
    j;
  t[24] !== p || t[25] !== A
    ? ((j = () => {
        let e = p - 1;
        e < 1 || A(e);
      }),
      (t[24] = p),
      (t[25] = A),
      (t[26] = j))
    : (j = t[26]);
  let M = j,
    N;
  t[27] !== p || t[28] !== A || t[29] !== s
    ? ((N = () => {
        let e = p + 1;
        e > s || A(e);
      }),
      (t[27] = p),
      (t[28] = A),
      (t[29] = s),
      (t[30] = N))
    : (N = t[30]);
  let P = N,
    F;
  return (
    t[31] !== p || t[32] !== P || t[33] !== A || t[34] !== M
      ? ((F = {
          currentPage: p,
          goToPage: A,
          goToNextPage: P,
          goToPreviousPage: M,
        }),
        (t[31] = p),
        (t[32] = P),
        (t[33] = A),
        (t[34] = M),
        (t[35] = F))
      : (F = t[35]),
    F
  );
}
function x(e, t) {
  return Array.from(e.querySelectorAll(t));
}
function S(e, t) {
  return Math.min(Math.max(e, 1), Math.max(t, 1));
}
function C({ container: e, pageElements: t, pageVisibilityByElement: n }) {
  if (t.length === 0) return null;
  let r = 0,
    i = -1;
  for (let [e, a] of t.entries()) {
    let t = n.get(a) ?? 0;
    t > i && ((i = t), (r = e));
  }
  if (i > 0) return r + 1;
  let a = e.getBoundingClientRect().top,
    o = 0,
    s = 1 / 0;
  for (let [e, n] of t.entries()) {
    let t = Math.abs(n.getBoundingClientRect().top - a);
    t < s && ((s = t), (o = e));
  }
  return o + 1;
}
var w, T, E, D;
function O() {
  return (O = e(() => {
    ((w = g()), (T = f()), d(), (E = [0, 0.25, 0.5, 0.75, 1]), (D = 100));
  }))();
}
function k(e, t, n, r, i) {
  let a = e.find((e) => i(e) === n),
    o = a ?? t.find((e) => i(e) === n);
  if (o == null) return e;
  let s = { ...o, content: [{ content_type: `text`, text: r }] };
  return a == null ? [...e, s] : e.map((e) => (e === a ? s : e));
}
function A() {
  return (A = e(() => {}))();
}
function j(e) {
  let t = (0, M.c)(73),
    {
      currentPage: a,
      isDocked: o,
      onDockedChange: s,
      onPageSelect: l,
      renderThumbnail: u,
      totalPages: d,
    } = e,
    f = c(),
    p = (0, N.useRef)(null),
    ne = (0, N.useRef)(null),
    [h, g] = (0, N.useState)(!1),
    [v, y] = (0, N.useState)(!1),
    b = o || v;
  if (d <= 1) return null;
  let x;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (e) => {
        let t = e !== void 0 && e;
        window.requestAnimationFrame(() => {
          let e = p.current,
            n = ne.current;
          if (e && n) {
            let t = n.offsetTop,
              r = t + n.offsetHeight;
            t < e.scrollTop
              ? (e.scrollTop = t)
              : r > e.scrollTop + e.clientHeight &&
                (e.scrollTop = r - e.clientHeight);
          }
          t && n?.focus({ preventScroll: !0 });
        });
      }),
      (t[0] = x))
    : (x = t[0]);
  let S = x,
    C;
  t[1] === b
    ? (C = t[2])
    : ((C = () => {
        (b || S(), g(!0), y(!0));
      }),
      (t[1] = b),
      (t[2] = C));
  let w = C,
    T;
  t[3] === o
    ? (T = t[4])
    : ((T = () => {
        o || y(!1);
      }),
      (t[3] = o),
      (t[4] = T));
  let E = T,
    D;
  t[5] === E
    ? (D = t[6])
    : ((D = (e) => {
        let t = e.relatedTarget;
        (t instanceof Node && e.currentTarget.contains(t)) || E();
      }),
      (t[5] = E),
      (t[6] = D));
  let O = D,
    k;
  t[7] === E
    ? (k = t[8])
    : ((k = (e) => {
        e.currentTarget.contains(e.currentTarget.ownerDocument.activeElement) ||
          E();
      }),
      (t[7] = E),
      (t[8] = k));
  let A = k,
    j;
  t[9] === f
    ? (j = t[10])
    : ((j = f.formatMessage({
        id: `artifactPreview.tableOfContents.show`,
        defaultMessage: `Show table of contents`,
        description: `Short screen-reader label for the collapsed page-thumbnail control in a PDF or DOCX preview. It tells keyboard and assistive-technology users that interacting with the control reveals page navigation thumbnails. No placeholders.`,
      })),
      (t[9] = f),
      (t[10] = j));
  let F = j,
    I;
  t[11] === f
    ? (I = t[12])
    : ((I = f.formatMessage({
        id: `artifactPreview.tableOfContents.label`,
        defaultMessage: `Table of contents`,
        description: `Short screen-reader label for the page-thumbnail navigation landmark in a PDF or DOCX preview. It identifies the panel that appears after the user hovers, focuses, or docks the table of contents. No placeholders.`,
      })),
      (t[11] = f),
      (t[12] = I));
  let L = I,
    R;
  t[13] !== f || t[14] !== o
    ? ((R = f.formatMessage(
        o
          ? {
              id: `artifactPreview.tableOfContents.undock`,
              defaultMessage: `Undock table of contents`,
              description: `Short screen-reader label for a control inside the PDF or DOCX page-thumbnail panel. Activating it returns the table of contents to hover-and-focus-only behavior. The contrasting action is Dock table of contents. No placeholders.`,
            }
          : {
              id: `artifactPreview.tableOfContents.dock`,
              defaultMessage: `Dock table of contents`,
              description: `Short screen-reader label for a control inside the PDF or DOCX page-thumbnail panel. Activating it keeps the table of contents visible after pointer or keyboard focus leaves the panel. The contrasting action is Undock table of contents. No placeholders.`,
            },
      )),
      (t[13] = f),
      (t[14] = o),
      (t[15] = R))
    : (R = t[15]);
  let z = R,
    re = b && `pointer-events-none opacity-0`,
    B;
  t[16] === re
    ? (B = t[17])
    : ((B = n(
        `pointer-events-auto absolute inset-y-0 start-0 flex w-5 cursor-interaction flex-col items-start justify-center gap-1.5 overflow-hidden border-0 bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-ring`,
        re,
      )),
      (t[16] = re),
      (t[17] = B));
  let ie = b ? -1 : void 0,
    V;
  t[18] === w
    ? (V = t[19])
    : ((V = () => {
        (w(), S(!0));
      }),
      (t[18] = w),
      (t[19] = V));
  let ae;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = () => S(!0)), (t[20] = ae))
    : (ae = t[20]);
  let H;
  if (t[21] !== a || t[22] !== d) {
    let e;
    (t[24] === a
      ? (e = t[25])
      : ((e = (e, t) => {
          let r = t + 1;
          return (0, P.jsx)(
            `span`,
            {
              "aria-hidden": !0,
              className: n(
                `block h-0.5 rounded-full transition-[width,background-color] duration-200 ease-out motion-reduce:transition-none`,
                r === a ? `w-4 bg-current text-default` : `w-3 bg-border`,
              ),
            },
            r,
          );
        }),
        (t[24] = a),
        (t[25] = e)),
      (H = Array.from({ length: d }, e)),
      (t[21] = a),
      (t[22] = d),
      (t[23] = H));
  } else H = t[23];
  let U;
  t[26] !== b ||
  t[27] !== F ||
  t[28] !== B ||
  t[29] !== ie ||
  t[30] !== V ||
  t[31] !== H
    ? ((U = (0, P.jsx)(`button`, {
        type: `button`,
        "aria-expanded": b,
        "aria-label": F,
        className: B,
        "data-testid": `paged-thumbnail-stack`,
        tabIndex: ie,
        onClick: V,
        onFocus: ae,
        children: H,
      })),
      (t[26] = b),
      (t[27] = F),
      (t[28] = B),
      (t[29] = ie),
      (t[30] = V),
      (t[31] = H),
      (t[32] = U))
    : (U = t[32]);
  let oe = !b,
    se = !b && `invisible pointer-events-none -translate-x-6 rtl:translate-x-6`,
    W;
  t[33] === se
    ? (W = t[34])
    : ((W = n(
        `pointer-events-auto absolute inset-y-0 start-0 flex w-41.5 translate-x-0 flex-col px-1.5 py-2 transition-transform duration-basic ease-out motion-reduce:transition-none`,
        se,
      )),
      (t[33] = se),
      (t[34] = W));
  let ce = !b,
    G;
  t[35] === d
    ? (G = t[36])
    : ((G = (0, P.jsx)(i, {
        id: `artifactPreview.tableOfContents.pageCount`,
        defaultMessage: `{count, plural, one {# page} other {# pages}}`,
        description: `Compact page count shown at the top of the page-thumbnail table of contents in a PDF or DOCX preview. It helps the file viewer understand the document's length. Placeholder {count} is the integer total number of pages and controls ICU pluralization.`,
        values: { count: d },
      })),
      (t[35] = d),
      (t[36] = G));
  let K;
  t[37] !== o || t[38] !== s
    ? ((K = (e) => {
        let t = !o;
        (g(!0), s(t), y(!t), !t && e.detail > 0 && e.currentTarget.blur());
      }),
      (t[37] = o),
      (t[38] = s),
      (t[39] = K))
    : (K = t[39]);
  let q;
  t[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, P.jsx)(r, { asset: _, className: `text-secondary` })),
      (t[40] = q))
    : (q = t[40]);
  let J;
  t[41] !== z || t[42] !== o || t[43] !== K
    ? ((J = (0, P.jsx)(m, {
        "aria-label": z,
        "aria-pressed": o,
        uniform: !0,
        onClick: K,
        children: q,
      })),
      (t[41] = z),
      (t[42] = o),
      (t[43] = K),
      (t[44] = J))
    : (J = t[44]);
  let Y;
  t[45] !== z || t[46] !== J
    ? ((Y = (0, P.jsx)(te, { tooltipContent: z, children: J })),
      (t[45] = z),
      (t[46] = J),
      (t[47] = Y))
    : (Y = t[47]);
  let X;
  t[48] !== G || t[49] !== Y
    ? ((X = (0, P.jsxs)(`div`, {
        className: `flex shrink-0 items-center justify-between gap-2 ps-2 pe-0.5 pb-2 text-xs text-tertiary select-none`,
        children: [G, Y],
      })),
      (t[48] = G),
      (t[49] = Y),
      (t[50] = X))
    : (X = t[50]);
  let Z;
  t[51] !== a ||
  t[52] !== h ||
  t[53] !== f ||
  t[54] !== l ||
  t[55] !== u ||
  t[56] !== d
    ? ((Z = h
        ? Array.from({ length: d }, (e, t) => {
            let n = t + 1;
            return (0, P.jsxs)(
              `button`,
              {
                ref: n === a ? ne : void 0,
                type: `button`,
                "aria-current": n === a ? `page` : void 0,
                "aria-label": f.formatMessage(
                  {
                    id: `artifactPreview.tableOfContents.page`,
                    defaultMessage: `Page {number}`,
                    description: `Short screen-reader label for a page thumbnail button in a PDF or DOCX table of contents. Activating the button navigates the file viewer directly to that page. Placeholder {number} is the one-based integer page number.`,
                  },
                  { number: n },
                ),
                className: `flex w-full cursor-interaction items-start gap-2 rounded-2xl p-2 text-start text-xs text-secondary outline-none hover:bg-primary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:bg-text-info/10 aria-[current=page]:text-info`,
                "data-thumbnail-page": n,
                onClick: () => l(n),
                children: [
                  (0, P.jsx)(`span`, {
                    className: `w-4.5 shrink-0 pt-0.5 text-end leading-4 tabular-nums`,
                    children: n,
                  }),
                  (0, P.jsx)(`span`, {
                    className: `min-w-0 flex-1 overflow-hidden rounded-lg border border-default bg-white shadow-sm`,
                    children: u(n),
                  }),
                ],
              },
              n,
            );
          })
        : null),
      (t[51] = a),
      (t[52] = h),
      (t[53] = f),
      (t[54] = l),
      (t[55] = u),
      (t[56] = d),
      (t[57] = Z))
    : (Z = t[57]);
  let Q;
  t[58] === Z
    ? (Q = t[59])
    : ((Q = (0, P.jsx)(`div`, {
        ref: p,
        className: `relative flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto`,
        "data-testid": `paged-thumbnail-list`,
        children: Z,
      })),
      (t[58] = Z),
      (t[59] = Q));
  let $;
  t[60] !== oe ||
  t[61] !== W ||
  t[62] !== ce ||
  t[63] !== X ||
  t[64] !== Q ||
  t[65] !== L
    ? (($ = (0, P.jsxs)(ee, {
        "aria-hidden": oe,
        className: W,
        "data-testid": `paged-thumbnail-panel`,
        inert: ce,
        role: `navigation`,
        "aria-label": L,
        variant: `canvas`,
        children: [X, Q],
      })),
      (t[60] = oe),
      (t[61] = W),
      (t[62] = ce),
      (t[63] = X),
      (t[64] = Q),
      (t[65] = L),
      (t[66] = $))
    : ($ = t[66]);
  let le;
  return (
    t[67] !== O || t[68] !== A || t[69] !== w || t[70] !== U || t[71] !== $
      ? ((le = (0, P.jsxs)(`div`, {
          className: `pointer-events-none absolute start-2 top-16 bottom-6 z-30 w-41.5`,
          "data-testid": `paged-thumbnail-rail`,
          onBlurCapture: O,
          onFocusCapture: w,
          onMouseEnter: w,
          onMouseLeave: A,
          children: [U, $],
        })),
        (t[67] = O),
        (t[68] = A),
        (t[69] = w),
        (t[70] = U),
        (t[71] = $),
        (t[72] = le))
      : (le = t[72]),
    le
  );
}
var M, N, P;
function F() {
  return (F = e(() => {
    ((M = g()), h(), l(), (N = f()), a(), u(), s(), o(), t(), (P = p()));
  }))();
}
function I({ isDocked: e, totalPages: t }) {
  let n = L({ isDocked: e, totalPages: t });
  return n > 0 ? { paddingInlineStart: n } : void 0;
}
function L({ isDocked: e, totalPages: t }) {
  return t > 1 ? v(e) : 0;
}
function R() {
  return (R = e(() => {
    y();
  }))();
}
export {
  F as a,
  O as c,
  j as i,
  b as l,
  L as n,
  A as o,
  R as r,
  k as s,
  I as t,
};
//# sourceMappingURL=paged-thumbnail-rail-layout-274c5845f219.js.map
