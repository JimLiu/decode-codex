import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  E8 as ee,
  ME as te,
  Oin as t,
  PE as n,
  Rin as ne,
  T8 as re,
  YQt as ie,
  aS as ae,
  eln as r,
  oS as i,
  rS as a,
  sfn as o,
  tS as oe,
  vYt as s,
  vtt as c,
  w8 as se,
} from "./app-shared-122c56612a72.js";
import {
  LXt as ce,
  RXt as l,
  X$t as u,
  Y$t as le,
  d1t as ue,
  e1t as d,
  f1t as de,
  n1t as fe,
  p1t as f,
  t1t as pe,
  u1t as me,
} from "./app-initial-69cd8dbddec5.js";
function p(e) {
  let t = (0, h.c)(63),
    {
      canEditProject: n,
      defaultIcon: r,
      emoji: i,
      isSaving: o,
      onEmojiChange: s,
      onOpenChange: c,
      onThemeChange: l,
      projectName: u,
      theme: d,
      triggerIcon: f,
      variant: p,
    } = e,
    v = p === void 0 ? `input` : p,
    y = ne(),
    b = pe(),
    x = fe(b),
    S;
  t[0] === d ? (S = t[1]) : ((S = me(d)), (t[0] = d), (t[1] = S));
  let ge = S,
    C;
  t[2] === i ? (C = t[3]) : ((C = ie(i)), (t[2] = i), (t[3] = C));
  let w = C,
    T = v === `settings` || v === `header` || v === `card`,
    E = v === `large` || v === `card`,
    D;
  t[4] !== d || t[5] !== x
    ? ((D = de(d, x)), (t[4] = d), (t[5] = x), (t[6] = D))
    : (D = t[6]);
  let O = D,
    k = v === `large` ? `size-8` : void 0;
  T && (k = `size-5`);
  let A = `ghostActive`;
  E && (A = O == null ? `secondary` : `tinted`);
  let j;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, g.jsx)(se, {})), (t[7] = j))
    : (j = t[7]);
  let M = j;
  if (v === `large`) {
    let e;
    (t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, g.jsx)(ee, {})), (t[8] = e))
      : (e = t[8]),
      (M = e));
  } else if (T) {
    let e;
    (t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, g.jsx)(re, {})), (t[9] = e))
      : (e = t[9]),
      (M = e));
  }
  let N;
  t[10] !== i || t[11] !== s || t[12] !== l || t[13] !== v
    ? ((N = (e) => {
        (l(e), (v === `settings` || v === `header`) && !i && s(`folder`));
      }),
      (t[10] = i),
      (t[11] = s),
      (t[12] = l),
      (t[13] = v),
      (t[14] = N))
    : (N = t[14]);
  let P = N,
    F =
      v === `input`
        ? `!h-full !w-10 !rounded-none !border-0 !p-0 focus-visible:ring-2 focus-visible:ring-ring`
        : void 0,
    I;
  t[15] !== y || t[16] !== u
    ? ((I = y.formatMessage(
        {
          id: `chatgptConversations.sidebar.projectSettings.changeAppearance`,
          defaultMessage: `Change icon and color for {projectName}`,
          description: `Accessible label for changing a ChatGPT project's icon and color`,
        },
        { projectName: u },
      )),
      (t[15] = y),
      (t[16] = u),
      (t[17] = I))
    : (I = t[17]);
  let L = !n || (v !== `large` && o),
    R = _[v],
    z;
  t[18] !== E || t[19] !== O
    ? ((z = E && O != null ? { color: O } : void 0),
      (t[18] = E),
      (t[19] = O),
      (t[20] = z))
    : (z = t[20]);
  let B;
  t[21] !== r ||
  t[22] !== i ||
  t[23] !== M ||
  t[24] !== k ||
  t[25] !== d ||
  t[26] !== f ||
  t[27] !== v
    ? ((B =
        f ??
        (0, g.jsx)(le, {
          className: k,
          color: d,
          defaultIcon: r,
          size: v === `input` ? 16 : void 0,
          fallbackIcon: M,
          icon: i,
        })),
      (t[21] = r),
      (t[22] = i),
      (t[23] = M),
      (t[24] = k),
      (t[25] = d),
      (t[26] = f),
      (t[27] = v),
      (t[28] = B))
    : (B = t[28]);
  let V;
  t[29] !== A ||
  t[30] !== R ||
  t[31] !== z ||
  t[32] !== B ||
  t[33] !== F ||
  t[34] !== I ||
  t[35] !== L
    ? ((V = (0, g.jsx)(ae, {
        asChild: !0,
        children: (0, g.jsx)(te, {
          className: F,
          "aria-label": I,
          color: A,
          disabled: L,
          size: R,
          style: z,
          onClick: he,
          children: B,
        }),
      })),
      (t[29] = A),
      (t[30] = R),
      (t[31] = z),
      (t[32] = B),
      (t[33] = F),
      (t[34] = I),
      (t[35] = L),
      (t[36] = V))
    : (V = t[36]);
  let H = T ? `start` : `center`,
    U = T ? -8 : void 0,
    W = T ? 0 : 6,
    G = ge ?? void 0,
    K;
  t[37] === P
    ? (K = t[38])
    : ((K = (e) => {
        P(ue(e));
      }),
      (t[37] = P),
      (t[38] = K));
  let q;
  t[39] !== w || t[40] !== G || t[41] !== K
    ? ((q = { icons: { selectedIcon: w, color: G, onColorChange: K } }),
      (t[39] = w),
      (t[40] = G),
      (t[41] = K),
      (t[42] = q))
    : (q = t[42]);
  let J = !n || o,
    Y;
  t[43] === s
    ? (Y = t[44])
    : ((Y = (e) => {
        e.kind === `icon` && s(e.value);
      }),
      (t[43] = s),
      (t[44] = Y));
  let X;
  t[45] !== i || t[46] !== s
    ? ((X = i == null ? void 0 : () => s(null)),
      (t[45] = i),
      (t[46] = s),
      (t[47] = X))
    : (X = t[47]);
  let Z;
  t[48] !== q || t[49] !== J || t[50] !== Y || t[51] !== X
    ? ((Z = (0, g.jsx)(ce, {
        capabilities: q,
        disabled: J,
        onSelect: Y,
        onClear: X,
      })),
      (t[48] = q),
      (t[49] = J),
      (t[50] = Y),
      (t[51] = X),
      (t[52] = Z))
    : (Z = t[52]);
  let Q;
  t[53] !== H || t[54] !== U || t[55] !== W || t[56] !== Z
    ? ((Q = (0, g.jsx)(a, {
        className: `z-50 outline-hidden`,
        align: H,
        alignOffset: U,
        sideOffset: W,
        unstyled: !0,
        onClick: m,
        children: Z,
      })),
      (t[53] = H),
      (t[54] = U),
      (t[55] = W),
      (t[56] = Z),
      (t[57] = Q))
    : (Q = t[57]);
  let $;
  return (
    t[58] !== T || t[59] !== c || t[60] !== V || t[61] !== Q
      ? (($ = (0, g.jsxs)(oe, { modal: T, onOpenChange: c, children: [V, Q] })),
        (t[58] = T),
        (t[59] = c),
        (t[60] = V),
        (t[61] = Q),
        (t[62] = $))
      : ($ = t[62]),
    $
  );
}
function m(e) {
  return e.stopPropagation();
}
function he(e) {
  return e.stopPropagation();
}
var h, g, _;
function v() {
  return (v = e(() => {
    ((h = o()),
      s(),
      t(),
      n(),
      c(),
      i(),
      f(),
      u(),
      l(),
      d(),
      (g = r()),
      (_ = {
        input: `icon`,
        settings: `inputIcon`,
        header: `entityHeader`,
        large: `iconLarge`,
        card: `iconCircle`,
      }));
  }))();
}
export { v as n, p as t };
//# sourceMappingURL=chatgpt-project-appearance-button-eee5cdc8a41c.js.map
