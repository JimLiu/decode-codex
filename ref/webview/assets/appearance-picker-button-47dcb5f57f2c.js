import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  Hcn as n,
  ME as r,
  Oin as i,
  PE as a,
  Rin as o,
  Ucn as s,
  c6 as c,
  cC as l,
  cfn as u,
  d6 as d,
  eln as f,
  pC as p,
  sfn as m,
  vtt as h,
  zT as g,
} from "./app-shared-122c56612a72.js";
import { n as _, r as v, t as y } from "./card-carousel-scroll-33171fac1dbf.js";
function b(e) {
  let n = (0, S.c)(53),
    i,
    a,
    s,
    l,
    u,
    f;
  n[0] === e
    ? ((i = n[1]), (a = n[2]), (s = n[3]), (l = n[4]), (u = n[5]), (f = n[6]))
    : (({
        className: s,
        heading: u,
        disabled: l,
        children: a,
        itemCount: f,
        ...i
      } = e),
      (n[0] = e),
      (n[1] = i),
      (n[2] = a),
      (n[3] = s),
      (n[4] = l),
      (n[5] = u),
      (n[6] = f));
  let p = o(),
    m = (0, C.useId)(),
    h = (0, C.useId)(),
    g = (0, C.useRef)(null),
    v = t(),
    [b, T] = (0, C.useState)(!1),
    [E, D] = (0, C.useState)(!1),
    O;
  n[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = function (e) {
        let t = getComputedStyle(e).direction === `rtl`,
          { minimum: n, maximum: r } = y(e, t ? `rtl` : `ltr`);
        (T(t ? e.scrollLeft < r - 1 : e.scrollLeft > n + 1),
          D(t ? e.scrollLeft > n + 1 : e.scrollLeft < r - 1));
      }),
      (n[7] = O))
    : (O = n[7]);
  let k = O,
    A;
  n[8] === v
    ? (A = n[9])
    : ((A = function (e) {
        let t = g.current;
        t?.scrollTo({
          left: _(
            t,
            e,
            getComputedStyle(t).direction === `rtl` ? `rtl` : `ltr`,
          ),
          behavior: v ? `instant` : `smooth`,
        });
      }),
      (n[8] = v),
      (n[9] = A));
  let j = A,
    M;
  n[10] !== u || n[11] !== m
    ? ((M = (0, w.jsx)(`h3`, {
        id: m,
        className: `text-sm text-secondary`,
        children: u,
      })),
      (n[10] = u),
      (n[11] = m),
      (n[12] = M))
    : (M = n[12]);
  let N;
  n[13] === p
    ? (N = n[14])
    : ((N = p.formatMessage({
        id: `appearanceOptionGroup.previous`,
        defaultMessage: `Previous options`,
        description: `Accessible label for scrolling to the previous page of appearance options in this section`,
      })),
      (n[13] = p),
      (n[14] = N));
  let P = l || !b,
    F;
  n[15] === j ? (F = n[16]) : ((F = () => j(-1)), (n[15] = j), (n[16] = F));
  let I;
  n[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, w.jsx)(c, { className: `rtl:rotate-180` })), (n[17] = I))
    : (I = n[17]);
  let L;
  n[18] !== h || n[19] !== N || n[20] !== P || n[21] !== F
    ? ((L = (0, w.jsx)(r, {
        type: `button`,
        color: `ghost`,
        size: `toolbar`,
        uniform: !0,
        "aria-controls": h,
        "aria-label": N,
        disabled: P,
        onClick: F,
        children: I,
      })),
      (n[18] = h),
      (n[19] = N),
      (n[20] = P),
      (n[21] = F),
      (n[22] = L))
    : (L = n[22]);
  let R;
  n[23] === p
    ? (R = n[24])
    : ((R = p.formatMessage({
        id: `appearanceOptionGroup.next`,
        defaultMessage: `Next options`,
        description: `Accessible label for scrolling to the next page of appearance options in this section`,
      })),
      (n[23] = p),
      (n[24] = R));
  let z = l || !E,
    B;
  n[25] === j ? (B = n[26]) : ((B = () => j(1)), (n[25] = j), (n[26] = B));
  let V;
  n[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, w.jsx)(d, { className: `rtl:rotate-180` })), (n[27] = V))
    : (V = n[27]);
  let H;
  n[28] !== h || n[29] !== z || n[30] !== B || n[31] !== R
    ? ((H = (0, w.jsx)(r, {
        type: `button`,
        color: `ghost`,
        size: `toolbar`,
        uniform: !0,
        "aria-controls": h,
        "aria-label": R,
        disabled: z,
        onClick: B,
        children: V,
      })),
      (n[28] = h),
      (n[29] = z),
      (n[30] = B),
      (n[31] = R),
      (n[32] = H))
    : (H = n[32]);
  let U;
  n[33] !== H || n[34] !== L
    ? ((U = (0, w.jsxs)(`div`, {
        className: `flex items-center`,
        children: [L, H],
      })),
      (n[33] = H),
      (n[34] = L),
      (n[35] = U))
    : (U = n[35]);
  let W;
  n[36] !== U || n[37] !== M
    ? ((W = (0, w.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3`,
        children: [M, U],
      })),
      (n[36] = U),
      (n[37] = M),
      (n[38] = W))
    : (W = n[38]);
  let G;
  n[39] === f
    ? (G = n[40])
    : ((G = (e) => {
        if (((g.current = e), e == null)) return;
        k(e);
        let t = new ResizeObserver(() => k(e));
        if ((t.observe(e), f > 0)) for (let n of e.children) t.observe(n);
        return () => {
          (t.disconnect(), (g.current = null));
        };
      }),
      (n[39] = f),
      (n[40] = G));
  let K;
  n[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (e) => k(e.currentTarget)), (n[41] = K))
    : (K = n[41]);
  let q;
  n[42] !== i ||
  n[43] !== a ||
  n[44] !== s ||
  n[45] !== m ||
  n[46] !== h ||
  n[47] !== G
    ? ((q = (0, w.jsx)(`div`, {
        ...i,
        id: h,
        ref: G,
        className: s,
        role: `group`,
        "aria-labelledby": m,
        onFocusCapture: x,
        onScroll: K,
        children: a,
      })),
      (n[42] = i),
      (n[43] = a),
      (n[44] = s),
      (n[45] = m),
      (n[46] = h),
      (n[47] = G),
      (n[48] = q))
    : (q = n[48]);
  let J;
  return (
    n[49] !== m || n[50] !== W || n[51] !== q
      ? ((J = (0, w.jsxs)(`section`, {
          className: `flex min-w-0 shrink-0 flex-col gap-2`,
          "aria-labelledby": m,
          children: [W, q],
        })),
        (n[49] = m),
        (n[50] = W),
        (n[51] = q),
        (n[52] = J))
      : (J = n[52]),
    J
  );
}
function x(e) {
  e.target.matches(`:focus-visible`) &&
    e.target.scrollIntoView({
      block: `nearest`,
      inline: `nearest`,
      behavior: `instant`,
    });
}
var S, C, w;
function T() {
  return (T = e(() => {
    ((S = m()), (C = u()), i(), a(), v(), h(), g(), (w = f()));
  }))();
}
function E(e) {
  "use forget";
  let t = (0, D.c)(38),
    r,
    i,
    a,
    o,
    s,
    c,
    u,
    d,
    f,
    p,
    m,
    h,
    g;
  t[0] === e
    ? ((r = t[1]),
      (i = t[2]),
      (a = t[3]),
      (o = t[4]),
      (s = t[5]),
      (c = t[6]),
      (u = t[7]),
      (d = t[8]),
      (f = t[9]),
      (p = t[10]),
      (m = t[11]),
      (h = t[12]),
      (g = t[13]))
    : (({
        className: i,
        disabled: p,
        options: d,
        selectedId: f,
        variant: g,
        leading: o,
        heading: a,
        fullBleed: m,
        fillArtwork: h,
        onChange: c,
        onPreview: u,
        loadingItems: s,
        ...r
      } = e),
      (t[0] = e),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = c),
      (t[7] = u),
      (t[8] = d),
      (t[9] = f),
      (t[10] = p),
      (t[11] = m),
      (t[12] = h),
      (t[13] = g));
  let _ = p !== void 0 && p,
    v = m !== void 0 && m,
    y = h !== void 0 && h,
    x = (0, O.useRef)(null),
    S = (0, O.useRef)(null),
    C;
  t[14] !== _ || t[15] !== u || t[16] !== d
    ? ((C = function (e) {
        let t = d.find((t) => t.id === e);
        u?.(!_ && t && !t.disabled ? t.id : null);
      }),
      (t[14] = _),
      (t[15] = u),
      (t[16] = d),
      (t[17] = C))
    : (C = t[17]);
  let w = C;
  if (g === `artwork` || g === `artwork-row`) {
    let e = n(
        `flex aspect-square w-full items-center justify-center rounded-2xl border p-2`,
        y && `relative`,
      ),
      l = y ? `absolute inset-0` : `size-16`,
      u = d.map((t) =>
        (0, k.jsx)(
          `button`,
          {
            type: `button`,
            "aria-label": t.label,
            "aria-pressed": t.action ? void 0 : f === t.id,
            className: n(
              e,
              `cursor-interaction focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50`,
              !t.action && f === t.id
                ? `border-text ring-1 ring-text ring-inset`
                : `border-transparent hover:bg-primary-ghost-hover`,
            ),
            disabled: _ || t.disabled,
            onPointerEnter: (e) => {
              _ ||
                t.disabled ||
                !e.isPrimary ||
                e.pointerType === `touch` ||
                ((x.current = t.id), w(t.id));
            },
            onPointerLeave: (e) => {
              e.isPrimary &&
                e.pointerType !== `touch` &&
                x.current === t.id &&
                ((x.current = null), w(S.current));
            },
            onFocus: (e) => {
              _ ||
                t.disabled ||
                !e.currentTarget.matches(`:focus-visible`) ||
                ((S.current = t.id), w(t.id));
            },
            onBlur: () => {
              S.current === t.id && ((S.current = null), w(x.current));
            },
            onPointerDown: (e) => {
              if (!(_ || t.disabled || !e.isPrimary)) {
                if (e.pointerType === `touch`) {
                  if (x.current == null && S.current == null) return;
                  x.current = null;
                } else if (S.current == null) return;
                ((S.current = null), w(x.current));
              }
            },
            onClick: () => c(t.id),
            children: (0, k.jsx)(`span`, { className: l, children: t.icon }),
          },
          t.id,
        ),
      ),
      p = (0, k.jsxs)(k.Fragment, {
        children: [
          o,
          u,
          s &&
            Array.from({ length: s.count }, (t, r) =>
              (0, k.jsx)(
                `span`,
                {
                  className: n(e, `border-transparent`),
                  "aria-hidden": !0,
                  inert: !0,
                  children: (0, k.jsx)(`span`, {
                    className: l,
                    children: s.icon,
                  }),
                },
                r,
              ),
            ),
        ],
      }),
      m =
        g === `artwork-row`
          ? `horizontal-scroll-fade-mask hide-scrollbar grid grid-flow-col auto-cols-max gap-1 overflow-x-auto overflow-y-hidden`
          : `grid grid-cols-3 gap-2 md:grid-cols-4`,
      h = g === `artwork-row` && v && `-mx-6 scroll-px-6 px-6`,
      C;
    t[18] !== i || t[19] !== m || t[20] !== h
      ? ((C = n(m, i, h)), (t[18] = i), (t[19] = m), (t[20] = h), (t[21] = C))
      : (C = t[21]);
    let T = C;
    return g === `artwork-row` && a != null
      ? (0, k.jsx)(b, {
          ...r,
          className: T,
          heading: a,
          disabled: _,
          itemCount: d.length + (s?.count ?? 0),
          "aria-busy": s != null || void 0,
          children: p,
        })
      : (0, k.jsx)(`div`, {
          ...r,
          className: T,
          role: `group`,
          "aria-busy": s != null || void 0,
          children: p,
        });
  }
  let T;
  t[22] === i
    ? (T = t[23])
    : ((T = n(
        `grid grid-cols-[repeat(auto-fit,minmax(36px,1fr))] justify-items-center gap-1`,
        i,
      )),
      (t[22] = i),
      (t[23] = T));
  let E = f ?? ``,
    A;
  if (t[24] !== _ || t[25] !== c || t[26] !== d || t[27] !== g) {
    let e;
    (t[29] !== _ || t[30] !== c || t[31] !== g
      ? ((e = (e) =>
          (0, k.jsx)(
            l.RadioItem,
            {
              "aria-label": e.label,
              className:
                g === `swatch`
                  ? `data-[state=checked]:ring-1 data-[state=checked]:ring-border`
                  : void 0,
              disabled: _ || e.disabled,
              value: e.id,
              variant: g,
              onSelect: () => c(e.id),
              children: e.icon,
            },
            e.id,
          )),
        (t[29] = _),
        (t[30] = c),
        (t[31] = g),
        (t[32] = e))
      : (e = t[32]),
      (A = d.map(e)),
      (t[24] = _),
      (t[25] = c),
      (t[26] = d),
      (t[27] = g),
      (t[28] = A));
  } else A = t[28];
  let j;
  return (
    t[33] !== r || t[34] !== T || t[35] !== E || t[36] !== A
      ? ((j = (0, k.jsx)(l.RadioGroup, {
          ...r,
          className: T,
          value: E,
          children: A,
        })),
        (t[33] = r),
        (t[34] = T),
        (t[35] = E),
        (t[36] = A),
        (t[37] = j))
      : (j = t[37]),
    j
  );
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = m()), s(), (O = u()), p(), T(), (k = f()));
  }))();
}
export { A as n, E as t };
//# sourceMappingURL=appearance-picker-button-47dcb5f57f2c.js.map
