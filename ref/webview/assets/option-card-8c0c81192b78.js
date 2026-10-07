import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Q3 as n,
  Ucn as r,
  eln as i,
  sfn as a,
  vtt as o,
} from "./app-shared-122c56612a72.js";
import { iUt as s, nUt as c } from "./app-initial-69cd8dbddec5.js";
function l(e, t) {
  return e.defaultPrevented ||
    e.nativeEvent.isComposing ||
    e.nativeEvent.keyCode === 229 ||
    !s(e.nativeEvent, `Enter`)
    ? !1
    : (e.preventDefault(), e.repeat || t(), !0);
}
function u() {
  return (u = e(() => {
    c();
  }))();
}
function d(e) {
  let r = (0, f.c)(63),
    {
      action: i,
      previewAction: a,
      metadata: o,
      layout: s,
      autoFocus: c,
      children: u,
      disabled: d,
      invalid: m,
      isPortrait: h,
      selected: g,
      highlighted: _,
      separatorBefore: v,
      title: y,
    } = e,
    b = s === void 0 ? `carousel` : s,
    x = h !== void 0 && h,
    S = _ !== void 0 && _,
    C = e.type === `button` || e.type === `preview`,
    w;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = {
        button: `button`,
        preview: `button`,
        static: `div`,
        checkbox: `label`,
        radio: `label`,
      }),
      (r[0] = w))
    : (w = r[0]);
  let T = w[e.type],
    E = v && `ps-4`,
    D;
  r[1] === E
    ? (D = r[2])
    : ((D = t(
        `group/composer-attachment relative min-w-0 shrink-0 snap-start`,
        E,
      )),
      (r[1] = E),
      (r[2] = D));
  let O;
  r[3] === v
    ? (O = r[4])
    : ((O =
        v &&
        (0, p.jsx)(`div`, {
          "aria-hidden": !0,
          className: `absolute start-0 top-0 h-34 border-s border-subtle`,
        })),
      (r[3] = v),
      (r[4] = O));
  let k = C && c,
    A = b === `carousel` ? `w-fit` : `w-full`,
    j = b === `carousel` && `-m-1 p-1`,
    M = d
      ? `cursor-default opacity-50`
      : e.type !== `static` && `cursor-interaction`,
    N;
  r[5] !== M || r[6] !== A || r[7] !== j
    ? ((N = t(
        `group relative flex flex-col gap-1.5 rounded-2xl text-start select-none focus:outline-none`,
        A,
        j,
        M,
      )),
      (r[5] = M),
      (r[6] = A),
      (r[7] = j),
      (r[8] = N))
    : (N = r[8]);
  let P = C ? d : void 0,
    F = C ? `button` : void 0,
    I = C ? e.onClick : void 0,
    L;
  r[9] !== c ||
  r[10] !== d ||
  r[11] !== e.name ||
  r[12] !== e.onChange ||
  r[13] !== e.type ||
  r[14] !== e.value ||
  r[15] !== g
    ? ((L =
        e.type === `checkbox` || e.type === `radio`
          ? (0, p.jsx)(`input`, {
              autoFocus: c,
              checked: g,
              className: `sr-only`,
              disabled: d,
              name: e.name,
              type: e.type,
              value: e.value,
              onChange: e.onChange,
              onKeyDown: (t) => {
                e.type === `checkbox` && l(t, () => t.currentTarget.click());
              },
            })
          : null),
      (r[9] = c),
      (r[10] = d),
      (r[11] = e.name),
      (r[12] = e.onChange),
      (r[13] = e.type),
      (r[14] = e.value),
      (r[15] = g),
      (r[16] = L))
    : (L = r[16]);
  let R;
  r[17] !== d ||
  r[18] !== S ||
  r[19] !== m ||
  r[20] !== x ||
  r[21] !== b ||
  r[22] !== e.type ||
  r[23] !== g
    ? ((R = t(
        `relative overflow-hidden rounded-xl border ring-4 group-focus-visible:ring-ring group-has-[:focus-visible]:ring-ring`,
        e.type === `button` ? `bg-surface-secondary` : `bg-surface shadow-sm`,
        b === `standalone` && `h-40 w-full`,
        b === `grid` && `w-full`,
        b === `carousel` && `h-34`,
        e.type === `button` &&
          `flex flex-col items-center justify-center gap-2 text-secondary`,
        b !== `standalone` && {
          "aspect-square": e.type === `button`,
          "aspect-[4/5]": e.type !== `button` && x,
          "aspect-video": e.type !== `button` && !x,
        },
        {
          "border-strong": g,
          "border-text-danger": !g && m,
          "border-default": !g && !m,
        },
        {
          "ring-ring": S,
          "ring-border-strong": !S && g,
          "ring-text-danger/20": !S && !g && m,
          "ring-transparent": !S && !g && !m,
        },
        e.type !== `static` &&
          e.type !== `preview` &&
          !d &&
          !g &&
          !S &&
          `group-hover:ring-border-subtle`,
      )),
      (r[17] = d),
      (r[18] = S),
      (r[19] = m),
      (r[20] = x),
      (r[21] = b),
      (r[22] = e.type),
      (r[23] = g),
      (r[24] = R))
    : (R = r[24]);
  let z;
  r[25] !== b || r[26] !== e.type || r[27] !== y
    ? ((z =
        e.type === `button` && b === `standalone`
          ? (0, p.jsx)(`span`, { className: `text-sm`, children: y })
          : null),
      (r[25] = b),
      (r[26] = e.type),
      (r[27] = y),
      (r[28] = z))
    : (z = r[28]);
  let B;
  r[29] === o
    ? (B = r[30])
    : ((B =
        o == null
          ? null
          : (0, p.jsx)(`div`, {
              "aria-hidden": !0,
              className: `pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-2 bg-surface px-2 py-1.5 text-sm opacity-0 group-focus-within/composer-attachment:opacity-100 group-hover/composer-attachment:opacity-100`,
              children: o,
            })),
      (r[29] = o),
      (r[30] = B));
  let V;
  r[31] !== i || r[32] !== g
    ? ((V = g
        ? (0, p.jsx)(`span`, {
            className: t(
              `absolute top-2 right-2 flex size-4 items-center justify-center rounded-full bg-primary-solid text-primary-solid shadow-sm`,
              i != null &&
                `group-hover/composer-attachment:opacity-0 group-has-focus-visible/composer-attachment:opacity-0`,
            ),
            children: (0, p.jsx)(n, {}),
          })
        : null),
      (r[31] = i),
      (r[32] = g),
      (r[33] = V))
    : (V = r[33]);
  let H;
  r[34] !== u || r[35] !== R || r[36] !== z || r[37] !== B || r[38] !== V
    ? ((H = (0, p.jsxs)(`div`, { className: R, children: [u, z, B, V] })),
      (r[34] = u),
      (r[35] = R),
      (r[36] = z),
      (r[37] = B),
      (r[38] = V),
      (r[39] = H))
    : (H = r[39]);
  let U;
  r[40] !== b || r[41] !== e.type || r[42] !== y
    ? ((U =
        e.type === `button` && b === `standalone`
          ? null
          : (0, p.jsx)(`div`, {
              className: `w-0 min-w-full truncate ps-0.5 pe-2 pb-1 text-sm leading-5 font-normal tracking-normal text-secondary`,
              children: y,
            })),
      (r[40] = b),
      (r[41] = e.type),
      (r[42] = y),
      (r[43] = U))
    : (U = r[43]);
  let W;
  r[44] !== T ||
  r[45] !== N ||
  r[46] !== P ||
  r[47] !== F ||
  r[48] !== I ||
  r[49] !== L ||
  r[50] !== H ||
  r[51] !== U ||
  r[52] !== k
    ? ((W = (0, p.jsxs)(T, {
        autoFocus: k,
        className: N,
        disabled: P,
        type: F,
        onClick: I,
        children: [L, H, U],
      })),
      (r[44] = T),
      (r[45] = N),
      (r[46] = P),
      (r[47] = F),
      (r[48] = I),
      (r[49] = L),
      (r[50] = H),
      (r[51] = U),
      (r[52] = k),
      (r[53] = W))
    : (W = r[53]);
  let G;
  r[54] !== a || r[55] !== v
    ? ((G =
        a == null
          ? null
          : (0, p.jsx)(`div`, {
              className: t(
                `pointer-events-none absolute top-2 opacity-0 group-hover/composer-attachment:pointer-events-auto group-hover/composer-attachment:opacity-100 group-focus-within/composer-attachment:pointer-events-auto group-focus-within/composer-attachment:opacity-100`,
                v ? `start-6` : `start-2`,
              ),
              children: a,
            })),
      (r[54] = a),
      (r[55] = v),
      (r[56] = G))
    : (G = r[56]);
  let K;
  return (
    r[57] !== i || r[58] !== W || r[59] !== G || r[60] !== D || r[61] !== O
      ? ((K = (0, p.jsxs)(`div`, { className: D, children: [O, W, G, i] })),
        (r[57] = i),
        (r[58] = W),
        (r[59] = G),
        (r[60] = D),
        (r[61] = O),
        (r[62] = K))
      : (K = r[62]),
    K
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = a()), r(), o(), u(), (p = i()));
  }))();
}
export { u as i, m as n, l as r, d as t };
//# sourceMappingURL=option-card-8c0c81192b78.js.map
