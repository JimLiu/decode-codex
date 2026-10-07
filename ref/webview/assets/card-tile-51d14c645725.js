import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  QT as n,
  R5t as r,
  Ucn as i,
  XT as a,
  Y5t as o,
  cfn as s,
  eln as c,
  sfn as l,
} from "./app-shared-122c56612a72.js";
import { XFt as u, YFt as d } from "./app-initial-69cd8dbddec5.js";
function ee(e) {
  let t = (0, p.c)(14),
    n,
    r,
    i,
    o,
    s;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (o = t[4]), (s = t[5]))
    : (({ disabled: n, onClick: r, onKeyDown: i, tooltip: s, ...o } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = o),
      (t[5] = s));
  let c;
  t[6] !== n || t[7] !== r || t[8] !== i || t[9] !== o
    ? ((c =
        r == null && !n
          ? (0, m.jsx)(`div`, { ...o, tabIndex: -1 })
          : (0, m.jsx)(`div`, {
              ...o,
              "aria-disabled": n || void 0,
              role: `button`,
              tabIndex: 0,
              onClick: n ? void 0 : r,
              onKeyDown: n ? void 0 : i,
            })),
      (t[6] = n),
      (t[7] = r),
      (t[8] = i),
      (t[9] = o),
      (t[10] = c))
    : (c = t[10]);
  let l = c,
    u;
  return (
    t[11] !== l || t[12] !== s
      ? ((u =
          s == null ? l : (0, m.jsx)(a, { tooltipContent: s, children: l })),
        (t[11] = l),
        (t[12] = s),
        (t[13] = u))
      : (u = t[13]),
    u
  );
}
function f(e) {
  let n = (0, p.c)(84),
    {
      ref: i,
      icon: a,
      title: o,
      description: s,
      contentClassName: c,
      descriptionClassName: l,
      descriptionPlacement: u,
      badges: d,
      actions: f,
      actionsPlacement: h,
      disabled: re,
      onClick: g,
      tooltip: ie,
      to: _,
      iconContainer: ae,
      iconContainerVariant: oe,
      iconPlacement: se,
      isHighlighted: ce,
      presentation: le,
      className: ue,
    } = e,
    v = u === void 0 ? `stacked` : u,
    de = h === void 0 ? `top` : h,
    y = re !== void 0 && re,
    fe = ae === void 0 || ae,
    pe = oe === void 0 ? `filled` : oe,
    me = se === void 0 ? `outside` : se,
    b = ce !== void 0 && ce,
    x = le === void 0 ? `card` : le,
    S = (0, ne.useId)(),
    C;
  n[0] === g
    ? (C = n[1])
    : ((C = (e) => {
        g &&
          e.target === e.currentTarget &&
          (e.key === `Enter` || e.key === ` `) &&
          (e.preventDefault(), e.currentTarget.click());
      }),
      (n[0] = g),
      (n[1] = C));
  let he = C,
    w = x === `row` || x === `directory-row`,
    T = x === `compact-row`,
    E = (T || de === `center`) && !!f,
    D;
  n[2] !== f || n[3] !== T || n[4] !== _
    ? ((D = f
        ? (0, m.jsx)(`div`, {
            className: t(
              `flex shrink-0 items-center`,
              T && `max-w-1/2`,
              _ != null && `pointer-events-auto relative z-10`,
            ),
            children: f,
          })
        : null),
      (n[2] = f),
      (n[3] = T),
      (n[4] = _),
      (n[5] = D))
    : (D = n[5]);
  let ge = D,
    O;
  n[6] !== a || n[7] !== fe || n[8] !== pe || n[9] !== T || n[10] !== w
    ? ((O = a
        ? fe
          ? (0, m.jsx)(`span`, {
              className: t(
                `flex shrink-0 items-center justify-center`,
                T && `size-13 rounded-2xl`,
                !T && (w ? `size-9 rounded-lg` : `size-10 rounded-lg`),
                pe === `outline`
                  ? `border border-default bg-transparent`
                  : `bg-surface-secondary`,
              ),
              children: T
                ? (0, m.jsx)(`span`, {
                    className: `flex size-8 items-center justify-center`,
                    children: a,
                  })
                : a,
            })
          : (0, m.jsx)(`span`, { className: `shrink-0`, children: a })
        : null),
      (n[6] = a),
      (n[7] = fe),
      (n[8] = pe),
      (n[9] = T),
      (n[10] = w),
      (n[11] = O))
    : (O = n[11]);
  let _e = O,
    ve = _ == null && y,
    ye = _ != null && `relative`,
    k;
  n[12] !== ue ||
  n[13] !== b ||
  n[14] !== w ||
  n[15] !== g ||
  n[16] !== x ||
  n[17] !== ye
    ? ((k = t(
        `flex flex-col gap-2.5`,
        ye,
        {
          catalog: `h-full min-h-40 rounded-2xl border border-default p-5 hover:bg-primary-ghost-hover`,
          featured: `h-full rounded-xl bg-surface-secondary px-7 py-8 hover:bg-primary-ghost-hover`,
          ranked: `min-h-24 rounded-xl px-3 py-4 hover:bg-primary-ghost-hover`,
          related: `min-h-24 rounded-xl bg-surface px-3 py-4 hover:bg-primary-ghost-hover`,
          row: `rounded-[var(--radius-token-row)]`,
          "compact-row": `min-h-14 w-full min-w-0 justify-center`,
          "directory-row": `rounded-2xl`,
          card: `border-border/40 rounded-2xl border p-2 hover:bg-text/5`,
        }[x],
        w &&
          `min-h-[var(--height-token-row)] w-full min-w-0 justify-center px-[var(--padding-row-x)] py-[var(--padding-row-y)]`,
        w && g && `hover:bg-primary-ghost-hover`,
        b && `bg-text/5`,
        g ? `cursor-interaction` : null,
        g &&
          `outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
        ue,
      )),
      (n[12] = ue),
      (n[13] = b),
      (n[14] = w),
      (n[15] = g),
      (n[16] = x),
      (n[17] = ye),
      (n[18] = k))
    : (k = n[18]);
  let be = b ? `true` : void 0,
    xe = _ == null ? g : void 0,
    A = _ == null ? he : void 0,
    j;
  n[19] !== y || n[20] !== g || n[21] !== S || n[22] !== _
    ? ((j =
        _ != null && !y
          ? (0, m.jsx)(r, {
              className: `absolute inset-0 rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
              "aria-labelledby": S,
              to: _,
              onClick: g,
              onAuxClick: (e) => {
                e.button === 1 && g?.(e);
              },
            })
          : null),
      (n[19] = y),
      (n[20] = g),
      (n[21] = S),
      (n[22] = _),
      (n[23] = j))
    : (j = n[23]);
  let M = T ? `gap-4` : `gap-3`,
    N = _ != null && `pointer-events-none`,
    P = x === `catalog` ? `items-start` : `items-center`,
    F = v === `inline` && `gap-2`,
    I;
  n[24] !== M || n[25] !== N || n[26] !== P || n[27] !== F
    ? ((I = t(`flex`, M, N, P, F)),
      (n[24] = M),
      (n[25] = N),
      (n[26] = P),
      (n[27] = F),
      (n[28] = I))
    : (I = n[28]);
  let L = me === `outside` ? _e : null,
    R = E && `items-center`,
    z = E && (T ? `gap-4` : `gap-3`),
    B;
  n[29] !== R || n[30] !== z
    ? ((B = t(`flex min-w-0 flex-1`, R, z)),
      (n[29] = R),
      (n[30] = z),
      (n[31] = B))
    : (B = n[31]);
  let Se = v === `stacked` ? `flex-col` : `items-center gap-3`,
    V;
  n[32] !== c || n[33] !== Se
    ? ((V = t(`flex min-w-0 flex-1 justify-center gap-0.5`, Se, c)),
      (n[32] = c),
      (n[33] = Se),
      (n[34] = V))
    : (V = n[34]);
  let Ce = v === `inline` && `w-28 shrink-0 sm:w-48`,
    we = E || me === `inline` ? null : `justify-between`,
    H;
  n[35] !== Ce || n[36] !== we
    ? ((H = t(`flex min-w-0 items-center gap-2`, Ce, we)),
      (n[35] = Ce),
      (n[36] = we),
      (n[37] = H))
    : (H = n[37]);
  let Te = me === `inline` ? _e : null,
    Ee = T ? `min-w-0 text-lg leading-6 wrap-break-word` : `truncate`,
    De = w
      ? `text-[length:var(--detail-row-font-size,var(--text-base))]`
      : `font-medium`,
    Oe = x === `catalog` && `text-base font-semibold`,
    U;
  n[38] !== Ee || n[39] !== De || n[40] !== Oe
    ? ((U = t(`text-default`, Ee, De, Oe)),
      (n[38] = Ee),
      (n[39] = De),
      (n[40] = Oe),
      (n[41] = U))
    : (U = n[41]);
  let W;
  n[42] !== U || n[43] !== o || n[44] !== S
    ? ((W = (0, m.jsx)(`div`, { id: S, className: U, children: o })),
      (n[42] = U),
      (n[43] = o),
      (n[44] = S),
      (n[45] = W))
    : (W = n[45]);
  let G;
  n[46] !== d || n[47] !== _
    ? ((G = d?.length
        ? (0, m.jsx)(`div`, {
            className: t(
              `flex shrink-0 items-center gap-1`,
              _ != null && `pointer-events-auto relative z-10`,
            ),
            children: d.map(te),
          })
        : null),
      (n[46] = d),
      (n[47] = _),
      (n[48] = G))
    : (G = n[48]);
  let K;
  n[49] !== W || n[50] !== G
    ? ((K = (0, m.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [W, G],
      })),
      (n[49] = W),
      (n[50] = G),
      (n[51] = K))
    : (K = n[51]);
  let q = E ? null : ge,
    J;
  n[52] !== H || n[53] !== Te || n[54] !== K || n[55] !== q
    ? ((J = (0, m.jsxs)(`div`, { className: H, children: [Te, K, q] })),
      (n[52] = H),
      (n[53] = Te),
      (n[54] = K),
      (n[55] = q),
      (n[56] = J))
    : (J = n[56]);
  let Y;
  n[57] !== s || n[58] !== l || n[59] !== v || n[60] !== T
    ? ((Y = s
        ? (0, m.jsx)(`div`, {
            className: t(
              `text-secondary`,
              T
                ? `truncate text-suggestion-description`
                : `text-sm leading-relaxed`,
              v === `inline` ? `min-w-0 flex-1 truncate text-start` : null,
              l ?? (!T && `line-clamp-3`),
            ),
            children: s,
          })
        : null),
      (n[57] = s),
      (n[58] = l),
      (n[59] = v),
      (n[60] = T),
      (n[61] = Y))
    : (Y = n[61]);
  let X;
  n[62] !== V || n[63] !== J || n[64] !== Y
    ? ((X = (0, m.jsxs)(`div`, { className: V, children: [J, Y] })),
      (n[62] = V),
      (n[63] = J),
      (n[64] = Y),
      (n[65] = X))
    : (X = n[65]);
  let ke = E ? ge : null,
    Z;
  n[66] !== B || n[67] !== X || n[68] !== ke
    ? ((Z = (0, m.jsxs)(`div`, { className: B, children: [X, ke] })),
      (n[66] = B),
      (n[67] = X),
      (n[68] = ke),
      (n[69] = Z))
    : (Z = n[69]);
  let Q;
  n[70] !== I || n[71] !== L || n[72] !== Z
    ? ((Q = (0, m.jsxs)(`div`, { className: I, children: [L, Z] })),
      (n[70] = I),
      (n[71] = L),
      (n[72] = Z),
      (n[73] = Q))
    : (Q = n[73]);
  let $;
  return (
    n[74] !== i ||
    n[75] !== ve ||
    n[76] !== k ||
    n[77] !== be ||
    n[78] !== xe ||
    n[79] !== A ||
    n[80] !== j ||
    n[81] !== Q ||
    n[82] !== ie
      ? (($ = (0, m.jsxs)(ee, {
          ref: i,
          disabled: ve,
          tooltip: ie,
          className: k,
          "data-search-result-active": be,
          onClick: xe,
          onKeyDown: A,
          children: [j, Q],
        })),
        (n[74] = i),
        (n[75] = ve),
        (n[76] = k),
        (n[77] = be),
        (n[78] = xe),
        (n[79] = A),
        (n[80] = j),
        (n[81] = Q),
        (n[82] = ie),
        (n[83] = $))
      : ($ = n[83]),
    $
  );
}
function te(e, t) {
  return typeof e == `string`
    ? (0, m.jsx)(d, { variant: `outline`, children: e }, e)
    : (0, m.jsx)(`span`, { className: `flex items-center`, children: e }, t);
}
var p, ne, m;
function h() {
  return (h = e(() => {
    ((p = l()), i(), (ne = s()), o(), u(), n(), (m = c()));
  }))();
}
export { h as n, f as t };
//# sourceMappingURL=card-tile-51d14c645725.js.map
