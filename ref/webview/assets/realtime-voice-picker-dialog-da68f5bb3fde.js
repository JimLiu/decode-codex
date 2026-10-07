import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ey as t,
  Fy as n,
  GS as r,
  KS as i,
  ME as a,
  My as o,
  Nin as s,
  Oin as c,
  PE as l,
  Rin as u,
  Ty as d,
  US as f,
  WS as p,
  YS as m,
  ZS as h,
  cfn as g,
  eC as _,
  eln as v,
  sfn as y,
  tC as b,
} from "./app-shared-122c56612a72.js";
function x(e) {
  let t = (0, S.c)(29),
    {
      disabled: n,
      onVoiceChange: r,
      previewEnabled: i,
      value: a,
      voices: c,
    } = e,
    l = (0, C.useId)(),
    u = (0, C.useRef)(null),
    f = (0, C.useRef)(0),
    [p, m] = (0, C.useState)(!1),
    h;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = () => {
        let e = u.current;
        return () => {
          ((f.current += 1), e?.pause());
        };
      }),
      (t[0] = h))
    : (h = t[0]);
  let g;
  (t[1] === i ? (g = t[2]) : ((g = [i]), (t[1] = i), (t[2] = g)),
    (0, C.useEffect)(h, g));
  let _, v, y, b, x;
  if (
    t[3] !== n ||
    t[4] !== l ||
    t[5] !== r ||
    t[6] !== i ||
    t[7] !== a ||
    t[8] !== c
  ) {
    let e = function (e) {
      let t = u.current;
      if (!i || t == null) return;
      let n = (f.current += 1);
      (t.pause(),
        (t.src = e.previewUrl),
        m(!1),
        t.play().catch(() => {
          n === f.current && m(!0);
        }));
    };
    ((x = `min-h-0 overflow-y-auto select-none`),
      (y = n),
      t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((b = (0, w.jsx)(`legend`, {
            className: `sr-only`,
            children: (0, w.jsx)(s, {
              id: `settings.general.realtimeVoice.choose`,
              defaultMessage: `Choose a voice`,
              description: `Accessible label for the realtime voice picker`,
            }),
          })),
          (t[14] = b))
        : (b = t[14]),
      (_ = d),
      (v = c.map((t) =>
        (0, w.jsx)(
          o,
          {
            id: `${l}-${t.slug}`,
            ariaLabel: t.name,
            checked: a === t.slug,
            indicator: `checkmark`,
            label: t.name,
            name: l,
            value: t.slug,
            onChange: () => {
              (r(t.slug), e(t));
            },
            onClick: () => {
              a === t.slug && e(t);
            },
          },
          t.slug,
        ),
      )),
      (t[3] = n),
      (t[4] = l),
      (t[5] = r),
      (t[6] = i),
      (t[7] = a),
      (t[8] = c),
      (t[9] = _),
      (t[10] = v),
      (t[11] = y),
      (t[12] = b),
      (t[13] = x));
  } else ((_ = t[9]), (v = t[10]), (y = t[11]), (b = t[12]), (x = t[13]));
  let T;
  t[15] !== _ || t[16] !== v
    ? ((T = (0, w.jsx)(_, { children: v })),
      (t[15] = _),
      (t[16] = v),
      (t[17] = T))
    : (T = t[17]);
  let E;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, w.jsx)(`audio`, {
        ref: u,
        className: `hidden`,
        preload: `none`,
      })),
      (t[18] = E))
    : (E = t[18]);
  let D;
  t[19] === p
    ? (D = t[20])
    : ((D = p
        ? (0, w.jsx)(`p`, {
            role: `alert`,
            className: `mt-2 text-sm text-danger`,
            children: (0, w.jsx)(s, {
              id: `settings.general.realtimeVoice.previewUnavailable`,
              defaultMessage: `Preview unavailable`,
              description: `Error shown when a prerecorded voice preview cannot play`,
            }),
          })
        : null),
      (t[19] = p),
      (t[20] = D));
  let O;
  t[21] !== y || t[22] !== b || t[23] !== T || t[24] !== D
    ? ((O = (0, w.jsxs)(`fieldset`, { disabled: y, children: [b, T, E, D] })),
      (t[21] = y),
      (t[22] = b),
      (t[23] = T),
      (t[24] = D),
      (t[25] = O))
    : (O = t[25]);
  let k;
  return (
    t[26] !== O || t[27] !== x
      ? ((k = (0, w.jsx)(`div`, { className: x, children: O })),
        (t[26] = O),
        (t[27] = x),
        (t[28] = k))
      : (k = t[28]),
    k
  );
}
var S, C, w;
function T() {
  return (T = e(() => {
    ((S = y()), (C = g()), c(), n(), t(), (w = v()));
  }))();
}
function E(e) {
  let t = (0, D.c)(48),
    {
      initialVoice: n,
      onOpenChange: o,
      onSave: c,
      open: l,
      previewEnabled: d,
      triggerContent: m,
      voices: g,
    } = e,
    v = d === void 0 || d,
    y = u(),
    [b, S] = (0, O.useState)(n.slug),
    [C, w] = (0, O.useState)(!1),
    [T, E] = (0, O.useState)(null),
    A;
  t[0] !== y || t[1] !== C || t[2] !== o || t[3] !== c || t[4] !== b
    ? ((A = async () => {
        C ||
          (w(!0),
          E(null),
          await (async () => {
            try {
              (await c(b), o(!1));
            } catch {
              E(
                y.formatMessage({
                  id: `settings.general.realtimeVoice.saveError`,
                  defaultMessage: `Unable to save voice`,
                  description: `Error shown when saving the realtime voice fails`,
                }),
              );
            }
          })().finally(() => {
            w(!1);
          }));
      }),
      (t[0] = y),
      (t[1] = C),
      (t[2] = o),
      (t[3] = c),
      (t[4] = b),
      (t[5] = A))
    : (A = t[5]);
  let j = A,
    M;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = { "aria-describedby": void 0 }), (t[6] = M))
    : (M = t[6]);
  let N;
  t[7] === y
    ? (N = t[8])
    : ((N = y.formatMessage({
        id: `settings.general.realtimeVoice.dialog.close`,
        defaultMessage: `Close`,
        description: `Accessible label for closing the voice picker dialog`,
      })),
      (t[7] = y),
      (t[8] = N));
  let P;
  t[9] !== n.slug || t[10] !== C || t[11] !== o
    ? ((P = (e) => {
        C || (e && S(n.slug), E(null), o(e));
      }),
      (t[9] = n.slug),
      (t[10] = C),
      (t[11] = o),
      (t[12] = P))
    : (P = t[12]);
  let F;
  t[13] === j
    ? (F = t[14])
    : ((F = (e) => {
        (e.preventDefault(), j());
      }),
      (t[13] = j),
      (t[14] = F));
  let I;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, k.jsx)(r, {
        className: `pe-8`,
        title: (0, k.jsx)(_, {
          children: (0, k.jsx)(s, {
            id: `settings.general.realtimeVoice.dialog.title`,
            defaultMessage: `Choose a voice`,
            description: `Title of the realtime voice picker dialog`,
          }),
        }),
      })),
      (t[15] = I))
    : (I = t[15]);
  let L = v && l && !C,
    R;
  t[16] !== C || t[17] !== L || t[18] !== b || t[19] !== g
    ? ((R = (0, k.jsx)(x, {
        disabled: C,
        previewEnabled: L,
        value: b,
        voices: g,
        onVoiceChange: S,
      })),
      (t[16] = C),
      (t[17] = L),
      (t[18] = b),
      (t[19] = g),
      (t[20] = R))
    : (R = t[20]);
  let z;
  t[21] === T
    ? (z = t[22])
    : ((z =
        T == null
          ? null
          : (0, k.jsx)(`p`, {
              role: `alert`,
              className: `mt-2 text-center text-sm text-danger`,
              children: T,
            })),
      (t[21] = T),
      (t[22] = z));
  let B;
  t[23] !== z || t[24] !== R
    ? ((B = (0, k.jsxs)(i, {
        className: `min-h-0 gap-4`,
        children: [I, R, z],
      })),
      (t[23] = z),
      (t[24] = R),
      (t[25] = B))
    : (B = t[25]);
  let V;
  t[26] === o ? (V = t[27]) : ((V = () => o(!1)), (t[26] = o), (t[27] = V));
  let H;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, k.jsx)(s, {
        id: `settings.general.realtimeVoice.dialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Button to cancel changing the realtime voice`,
      })),
      (t[28] = H))
    : (H = t[28]);
  let U;
  t[29] !== C || t[30] !== V
    ? ((U = (0, k.jsx)(a, {
        color: `secondary`,
        disabled: C,
        type: `button`,
        onClick: V,
        children: H,
      })),
      (t[29] = C),
      (t[30] = V),
      (t[31] = U))
    : (U = t[31]);
  let W;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, k.jsx)(s, {
        id: `settings.general.realtimeVoice.dialog.done`,
        defaultMessage: `Done`,
        description: `Button to save the selected realtime voice`,
      })),
      (t[32] = W))
    : (W = t[32]);
  let G;
  t[33] === C
    ? (G = t[34])
    : ((G = (0, k.jsx)(a, {
        color: `primary`,
        loading: C,
        type: `submit`,
        children: W,
      })),
      (t[33] = C),
      (t[34] = G));
  let K;
  t[35] !== U || t[36] !== G
    ? ((K = (0, k.jsxs)(p, { className: `mt-5`, children: [U, G] })),
      (t[35] = U),
      (t[36] = G),
      (t[37] = K))
    : (K = t[37]);
  let q;
  t[38] !== B || t[39] !== K || t[40] !== F
    ? ((q = (0, k.jsxs)(f, {
        as: `form`,
        size: `scrollable`,
        onSubmit: F,
        children: [B, K],
      })),
      (t[38] = B),
      (t[39] = K),
      (t[40] = F),
      (t[41] = q))
    : (q = t[41]);
  let J;
  return (
    t[42] !== l || t[43] !== q || t[44] !== N || t[45] !== P || t[46] !== m
      ? ((J = (0, k.jsx)(h, {
          open: l,
          contentProps: M,
          dialogCloseLabel: N,
          triggerContent: m,
          onOpenChange: P,
          size: `default`,
          children: q,
        })),
        (t[42] = l),
        (t[43] = q),
        (t[44] = N),
        (t[45] = P),
        (t[46] = m),
        (t[47] = J))
      : (J = t[47]),
    J
  );
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = y()), (O = g()), c(), l(), b(), m(), T(), (k = v()));
  }))();
}
export { A as n, E as t };
//# sourceMappingURL=realtime-voice-picker-dialog-da68f5bb3fde.js.map
