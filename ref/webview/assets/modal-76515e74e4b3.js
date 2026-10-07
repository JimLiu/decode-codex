import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  HB as n,
  Ijt as r,
  KJt as i,
  Ljt as a,
  Nin as o,
  Oin as s,
  R5 as c,
  Rin as l,
  UB as u,
  cfn as d,
  eln as f,
  f7t as p,
  i6 as m,
  m7t as h,
  sfn as g,
  stt as _,
  vtt as v,
} from "./app-shared-122c56612a72.js";
import {
  Fxt as y,
  Ixt as b,
  LVt as x,
  MVt as S,
  Nxt as C,
  Pxt as w,
  QFt as T,
  ZFt as E,
} from "./app-initial-69cd8dbddec5.js";
import {
  $d as D,
  Qd as O,
  Ud as k,
  Wd as A,
  af as j,
  if as M,
} from "./app-primary-1a9a7a89414a.js";
function N(e) {
  let t = (0, P.c)(20),
    { imageSrc: n, model: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, F.jsx)(`img`, {
        className: `h-full w-full object-cover`,
        src: n,
        alt: ``,
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] !== r.displayName || t[3] !== r.model
    ? ((a = (0, F.jsx)(O, { model: r.model, displayName: r.displayName })),
      (t[2] = r.displayName),
      (t[3] = r.model),
      (t[4] = a))
    : (a = t[4]);
  let s;
  t[5] === r.defaultReasoningEffort
    ? (s = t[6])
    : ((s = u(r.defaultReasoningEffort)
        ? (0, F.jsx)(o, { ...j[r.defaultReasoningEffort] })
        : null),
      (t[5] = r.defaultReasoningEffort),
      (t[6] = s));
  let l;
  t[7] === s
    ? (l = t[8])
    : ((l = (0, F.jsx)(`span`, {
        className: `text-media-background/50`,
        children: s,
      })),
      (t[7] = s),
      (t[8] = l));
  let d;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, F.jsx)(m, {})), (t[9] = d))
    : (d = t[9]);
  let f;
  t[10] !== a || t[11] !== l
    ? ((f = (0, F.jsxs)(`span`, {
        className: `flex h-9 items-center gap-2 rounded-full bg-media-background/5 ps-3 pe-3.5 text-base leading-relaxed`,
        children: [a, l, d],
      })),
      (t[10] = a),
      (t[11] = l),
      (t[12] = f))
    : (f = t[12]);
  let p;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, F.jsx)(`span`, {
        className: `flex size-9 items-center justify-center`,
        children: (0, F.jsx)(c, {}),
      })),
      (t[13] = p))
    : (p = t[13]);
  let h;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, F.jsx)(`span`, {
        className: `flex size-9 items-center justify-center rounded-full bg-media-background/50 text-media-foreground`,
        children: (0, F.jsx)(_, {}),
      })),
      (t[14] = h))
    : (h = t[14]);
  let g;
  t[15] === f
    ? (g = t[16])
    : ((g = (0, F.jsxs)(`div`, {
        className: `absolute inset-x-0 top-1/2 flex -translate-x-20 -translate-y-1/2 items-center justify-end gap-2 rounded-full border border-media-background/5 bg-media-foreground p-2 text-media-background`,
        children: [f, p, h],
      })),
      (t[15] = f),
      (t[16] = g));
  let v;
  return (
    t[17] !== i || t[18] !== g
      ? ((v = (0, F.jsxs)(`div`, {
          className: `pointer-events-none relative h-full w-full select-none`,
          "aria-hidden": !0,
          inert: !0,
          children: [i, g],
        })),
        (t[17] = i),
        (t[18] = g),
        (t[19] = v))
      : (v = t[19]),
    v
  );
}
var P, F;
function I() {
  return (I = e(() => {
    ((P = g()), n(), s(), D(), M(), v(), (F = f()));
  }))();
}
function L(e) {
  let t = (0, z.c)(12),
    { model: n, onRestorePickerFocus: r, rateLimitStatus: i, onClose: a } = e,
    o = i.model_picker_upsell;
  if (o == null) return null;
  let s;
  t[0] === o
    ? (s = t[1])
    : ((s = { ...o, banner_type: `model_picker_upsell` }),
      (t[0] = o),
      (t[1] = s));
  let c;
  t[2] !== n || t[3] !== a || t[4] !== r || t[5] !== i
    ? ((c = (e) =>
        (0, V.jsx)(R, {
          behavior: e,
          model: n,
          onRestorePickerFocus: r,
          rateLimitStatus: i,
          onClose: a,
        })),
      (t[2] = n),
      (t[3] = a),
      (t[4] = r),
      (t[5] = i),
      (t[6] = c))
    : (c = t[6]);
  let l;
  return (
    t[7] !== a || t[8] !== i || t[9] !== s || t[10] !== c
      ? ((l = (0, V.jsx)(C, {
          banner: s,
          rateLimitStatus: i,
          onOwnerRequestComplete: a,
          renderContent: c,
        })),
        (t[7] = a),
        (t[8] = i),
        (t[9] = s),
        (t[10] = c),
        (t[11] = l))
      : (l = t[11]),
    l
  );
}
function R(e) {
  let n = (0, z.c)(62),
    {
      behavior: i,
      model: a,
      onRestorePickerFocus: o,
      rateLimitStatus: s,
      onClose: c,
    } = e,
    u = h(t),
    d = l(),
    f = (0, B.useRef)(null),
    p;
  n[0] === i
    ? (p = n[1])
    : ((p = () => i.logImpression()), (n[0] = i), (n[1] = p));
  let m = (0, B.useEffectEvent)(p),
    g;
  n[2] !== i.canLogImpression || n[3] !== i.impressionKey || n[4] !== m
    ? ((g = () => {
        i.canLogImpression &&
          f.current !== i.impressionKey &&
          ((f.current = i.impressionKey), m());
      }),
      (n[2] = i.canLogImpression),
      (n[3] = i.impressionKey),
      (n[4] = m),
      (n[5] = g))
    : (g = n[5]);
  let _;
  (n[6] !== i.canLogImpression || n[7] !== i.impressionKey
    ? ((_ = [i.canLogImpression, i.impressionKey]),
      (n[6] = i.canLogImpression),
      (n[7] = i.impressionKey),
      (n[8] = _))
    : (_ = n[8]),
    (0, B.useEffect)(g, _));
  let v = (0, B.useRef)(!0),
    [y, x] = (0, B.useState)(),
    C = s.model_picker_upsell;
  if (C == null) return null;
  let w = C.ctas,
    T,
    D,
    O,
    A,
    j,
    M,
    P,
    F,
    I,
    L,
    R,
    H,
    U,
    W,
    G,
    K;
  if (
    n[9] !== i.actions ||
    n[10] !== d ||
    n[11] !== a ||
    n[12] !== c ||
    n[13] !== o ||
    n[14] !== y ||
    n[15] !== C ||
    n[16] !== u
  ) {
    R = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e;
      n[33] === i.actions
        ? (e = n[34])
        : ((e = (e) =>
            b(e.action)
              ? [
                  {
                    ...e,
                    ...i.actions[e.action],
                    label: i.actions[e.action].label ?? e.label,
                  },
                ]
              : []),
          (n[33] = i.actions),
          (n[34] = e));
      let t = w.flatMap(e);
      if ((([O, A] = t), O == null)) {
        R = null;
        break bb0;
      }
      D = async function (e, t) {
        if (e == null || t == null || e.disabled || y != null || !v.current)
          return;
        if (k(u)?.model_picker_upsell !== C) {
          c();
          return;
        }
        e.log();
        let n =
          e.action === `contact_owner` ||
          e.action === `notify_owner` ||
          (e.action === `request_increase` && C?.request_url == null);
        (n || ((v.current = !1), c()),
          n && x(e === O ? `primary` : `secondary`),
          await Promise.resolve(e.onClick(t)).finally(() => {
            x(void 0);
          }));
      };
      let s = C.reset_at == null ? null : S(d, C.reset_at, r === `ChatGPT`),
        l = (e) => (s == null ? e : e.replaceAll(`{time}`, s));
      ((T = E),
        (H = `stacked`),
        (U = l(C.title)),
        (W = (0, V.jsx)(`p`, {
          className: `text-base leading-normal tracking-normal text-codex-description`,
          children: l(C.description),
        })),
        (G = l(C.footer)),
        n[35] === a
          ? (K = n[36])
          : ((K = (0, V.jsx)(N, {
              imageSrc: `https://persistent.oaistatic.com/assets/m/2837D4FC-C633-4CBF-8EC5-751DE52A1105.png`,
              model: a,
            })),
            (n[35] = a),
            (n[36] = K)),
        (j = c),
        n[37] === o
          ? (M = n[38])
          : ((M = (e) => {
              (e.preventDefault(), v.current && o());
            }),
            (n[37] = o),
            (n[38] = M)),
        (P = `primary`),
        (F = l(O.label)),
        (I = O.disabled),
        (L = A == null ? null : l(A.label)));
    }
    ((n[9] = i.actions),
      (n[10] = d),
      (n[11] = a),
      (n[12] = c),
      (n[13] = o),
      (n[14] = y),
      (n[15] = C),
      (n[16] = u),
      (n[17] = T),
      (n[18] = D),
      (n[19] = O),
      (n[20] = A),
      (n[21] = j),
      (n[22] = M),
      (n[23] = P),
      (n[24] = F),
      (n[25] = I),
      (n[26] = L),
      (n[27] = R),
      (n[28] = H),
      (n[29] = U),
      (n[30] = W),
      (n[31] = G),
      (n[32] = K));
  } else
    ((T = n[17]),
      (D = n[18]),
      (O = n[19]),
      (A = n[20]),
      (j = n[21]),
      (M = n[22]),
      (P = n[23]),
      (F = n[24]),
      (I = n[25]),
      (L = n[26]),
      (R = n[27]),
      (H = n[28]),
      (U = n[29]),
      (W = n[30]),
      (G = n[31]),
      (K = n[32]));
  if (R !== Symbol.for(`react.early_return_sentinel`)) return R;
  let q = A?.disabled,
    J;
  n[39] !== D || n[40] !== O
    ? ((J = (e) => D(O, e)), (n[39] = D), (n[40] = O), (n[41] = J))
    : (J = n[41]);
  let Y;
  n[42] !== D || n[43] !== A
    ? ((Y = (e) => D(A, e)), (n[42] = D), (n[43] = A), (n[44] = Y))
    : (Y = n[44]);
  let X;
  return (
    n[45] !== T ||
    n[46] !== y ||
    n[47] !== j ||
    n[48] !== M ||
    n[49] !== P ||
    n[50] !== F ||
    n[51] !== I ||
    n[52] !== L ||
    n[53] !== q ||
    n[54] !== J ||
    n[55] !== Y ||
    n[56] !== H ||
    n[57] !== U ||
    n[58] !== W ||
    n[59] !== G ||
    n[60] !== K
      ? ((X = (0, V.jsx)(T, {
          actionLayout: H,
          title: U,
          body: W,
          disclaimerFooter: G,
          media: K,
          onDismiss: j,
          onCloseAutoFocus: M,
          initialFocus: P,
          primaryActionLabel: F,
          primaryActionDisabled: I,
          dismissLabel: L,
          secondaryActionColor: `accentSubtle`,
          secondaryActionDisabled: q,
          pendingAction: y,
          onPrimaryAction: J,
          onSecondaryAction: Y,
        })),
        (n[45] = T),
        (n[46] = y),
        (n[47] = j),
        (n[48] = M),
        (n[49] = P),
        (n[50] = F),
        (n[51] = I),
        (n[52] = L),
        (n[53] = q),
        (n[54] = J),
        (n[55] = Y),
        (n[56] = H),
        (n[57] = U),
        (n[58] = W),
        (n[59] = G),
        (n[60] = K),
        (n[61] = X))
      : (X = n[61]),
    X
  );
}
var z, B, V;
function H() {
  return (H = e(() => {
    ((z = g()),
      p(),
      (B = d()),
      s(),
      T(),
      a(),
      i(),
      x(),
      y(),
      w(),
      I(),
      A(),
      (V = f()));
  }))();
}
H();
export { L as ModelPickerUpsellModal };
//# sourceMappingURL=modal-76515e74e4b3.js.map
