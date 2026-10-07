import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FS as t,
  GS as n,
  Hcn as ee,
  KS as r,
  LE as te,
  ME as i,
  Nc as a,
  Nin as o,
  Oin as s,
  PE as c,
  PS as ne,
  Pc as re,
  RE as l,
  Rin as ie,
  US as ae,
  Ucn as u,
  WS as oe,
  YS as d,
  ZS as se,
  cfn as f,
  eC as ce,
  eln as p,
  qS as le,
  sfn as m,
  tC as h,
} from "./app-shared-122c56612a72.js";
import { Jln as ue, Yln as g } from "./app-initial-69cd8dbddec5.js";
function _(e) {
  let t = (0, v.c)(73),
    {
      belowFreeformContent: a,
      closeOnSubmit: s,
      freeformFeedbackRequired: c,
      hideFreeformInput: l,
      initialDetails: u,
      initialSelectedOptionId: d,
      onClose: f,
      onOptionSelect: p,
      onSubmit: m,
      options: h,
      size: g,
    } = e,
    _ = s === void 0 ? `after-submit` : s,
    x = l !== void 0 && l,
    fe = u === void 0 ? `` : u,
    S = g === void 0 ? `wide` : g,
    C = ie(),
    [w, pe] = (0, y.useState)(fe),
    [T, E] = (0, y.useState)(!1),
    [D, me] = (0, y.useState)(d ?? null),
    O,
    k,
    A,
    j,
    M,
    N,
    P,
    F,
    I,
    L,
    R,
    z,
    B,
    V,
    H,
    U,
    W,
    G;
  if (
    t[0] !== _ ||
    t[1] !== w ||
    t[2] !== c ||
    t[3] !== C ||
    t[4] !== T ||
    t[5] !== f ||
    t[6] !== p ||
    t[7] !== m ||
    t[8] !== h ||
    t[9] !== D ||
    t[10] !== S
  ) {
    let e = w.trim(),
      i;
    (t[29] !== c || t[30] !== C
      ? ((i = c
          ? C.formatMessage({
              id: `feedbackFormDialog.detailsPlaceholder.required`,
              defaultMessage: `Share details (required)`,
              description: `Placeholder for a required freeform feedback details field`,
            })
          : C.formatMessage({
              id: `feedbackFormDialog.detailsPlaceholder.optional`,
              defaultMessage: `Share details (optional)`,
              description: `Placeholder for an optional freeform feedback details field`,
            })),
        (t[29] = c),
        (t[30] = C),
        (t[31] = i))
      : (i = t[31]),
      (M = i));
    let a;
    t[32] === C
      ? (a = t[33])
      : ((a = C.formatMessage({
          id: `feedbackFormDialog.optionsLabel`,
          defaultMessage: `Feedback options`,
          description: `Accessible label for feedback options`,
        })),
        (t[32] = C),
        (t[33] = a));
    let s = a;
    N = D == null || (c && e.length === 0);
    let l;
    t[34] === f
      ? (l = t[35])
      : ((l = (e) => {
          e || f();
        }),
        (t[34] = f),
        (t[35] = l));
    let ie = l;
    ((j = se),
      (R = !0),
      (z = ie),
      (B = S),
      (A = ae),
      (P = `form`),
      (F = `gap-2`),
      (I = async (t) => {
        if ((t.preventDefault(), D == null || T || N)) return;
        if (_ === `immediate`) {
          m({ selectedOptionId: D, details: e }) !== !1 && f();
          return;
        }
        E(!0);
        let n = !1;
        (await (async () => {
          n = (await m({ selectedOptionId: D, details: e })) !== !1;
        })().finally(() => {
          E(!1);
        }),
          n && f());
      }),
      t[36] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, b.jsx)(r, {
            children: (0, b.jsx)(n, {
              title: (0, b.jsx)(ce, {
                children: (0, b.jsx)(o, {
                  id: `feedbackFormDialog.title`,
                  defaultMessage: `Share feedback`,
                  description: `Title for feedback dialog`,
                }),
              }),
              titleSize: `dialog`,
            }),
          })),
          (t[36] = L))
        : (L = t[36]),
      (k = r),
      (O = le),
      (G = `gap-3`),
      (V = `radiogroup`),
      (H = s),
      (U = `flex flex-wrap gap-2`),
      (W = h.map((t) => {
        let n = D === t.id,
          r = n ? ne : re;
        return (0, b.jsxs)(
          `button`,
          {
            type: `button`,
            role: `radio`,
            "aria-checked": n,
            onClick: () => {
              (me(t.id), p?.({ details: e, selectedOptionId: t.id }));
            },
            className: ee(
              `border-default cursor-interaction flex items-center gap-1 rounded-full border px-3 py-1`,
              `focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-2`,
              n
                ? `bg-primary-solid text-primary-solid`
                : `text-default hover:bg-surface-elevated/60`,
            ),
            children: [
              (0, b.jsx)(te, { asset: r, "aria-hidden": !1 }),
              (0, b.jsx)(o, { ...t.label }),
            ],
          },
          t.id,
        );
      })),
      (t[0] = _),
      (t[1] = w),
      (t[2] = c),
      (t[3] = C),
      (t[4] = T),
      (t[5] = f),
      (t[6] = p),
      (t[7] = m),
      (t[8] = h),
      (t[9] = D),
      (t[10] = S),
      (t[11] = O),
      (t[12] = k),
      (t[13] = A),
      (t[14] = j),
      (t[15] = M),
      (t[16] = N),
      (t[17] = P),
      (t[18] = F),
      (t[19] = I),
      (t[20] = L),
      (t[21] = R),
      (t[22] = z),
      (t[23] = B),
      (t[24] = V),
      (t[25] = H),
      (t[26] = U),
      (t[27] = W),
      (t[28] = G));
  } else
    ((O = t[11]),
      (k = t[12]),
      (A = t[13]),
      (j = t[14]),
      (M = t[15]),
      (N = t[16]),
      (P = t[17]),
      (F = t[18]),
      (I = t[19]),
      (L = t[20]),
      (R = t[21]),
      (z = t[22]),
      (B = t[23]),
      (V = t[24]),
      (H = t[25]),
      (U = t[26]),
      (W = t[27]),
      (G = t[28]));
  let K;
  t[37] !== V || t[38] !== H || t[39] !== U || t[40] !== W
    ? ((K = (0, b.jsx)(`div`, {
        role: V,
        "aria-label": H,
        className: U,
        children: W,
      })),
      (t[37] = V),
      (t[38] = H),
      (t[39] = U),
      (t[40] = W),
      (t[41] = K))
    : (K = t[41]);
  let q;
  t[42] !== w || t[43] !== M || t[44] !== x
    ? ((q = x
        ? null
        : (0, b.jsx)(ue, {
            autoFocus: !0,
            rows: 5,
            placeholder: M,
            "aria-label": M,
            value: w,
            onChange: (e) => {
              pe(e.target.value);
            },
            onKeyDown: de,
          })),
      (t[42] = w),
      (t[43] = M),
      (t[44] = x),
      (t[45] = q))
    : (q = t[45]);
  let J;
  t[46] !== O || t[47] !== a || t[48] !== K || t[49] !== q || t[50] !== G
    ? ((J = (0, b.jsxs)(O, { className: G, children: [K, q, a] })),
      (t[46] = O),
      (t[47] = a),
      (t[48] = K),
      (t[49] = q),
      (t[50] = G),
      (t[51] = J))
    : (J = t[51]);
  let Y;
  t[52] !== k || t[53] !== J
    ? ((Y = (0, b.jsx)(k, { children: J })),
      (t[52] = k),
      (t[53] = J),
      (t[54] = Y))
    : (Y = t[54]);
  let X;
  t[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((X = (0, b.jsx)(o, {
        id: `feedbackFormDialog.submit`,
        defaultMessage: `Submit`,
        description: `Label for the button that submits feedback`,
      })),
      (t[55] = X))
    : (X = t[55]);
  let Z;
  t[56] !== N || t[57] !== T
    ? ((Z = (0, b.jsx)(r, {
        children: (0, b.jsx)(oe, {
          children: (0, b.jsx)(i, {
            color: `primary`,
            disabled: N,
            loading: T,
            type: `submit`,
            children: X,
          }),
        }),
      })),
      (t[56] = N),
      (t[57] = T),
      (t[58] = Z))
    : (Z = t[58]);
  let Q;
  t[59] !== A ||
  t[60] !== P ||
  t[61] !== F ||
  t[62] !== I ||
  t[63] !== L ||
  t[64] !== Y ||
  t[65] !== Z
    ? ((Q = (0, b.jsxs)(A, {
        as: P,
        className: F,
        onSubmit: I,
        children: [L, Y, Z],
      })),
      (t[59] = A),
      (t[60] = P),
      (t[61] = F),
      (t[62] = I),
      (t[63] = L),
      (t[64] = Y),
      (t[65] = Z),
      (t[66] = Q))
    : (Q = t[66]);
  let $;
  return (
    t[67] !== j || t[68] !== R || t[69] !== z || t[70] !== B || t[71] !== Q
      ? (($ = (0, b.jsx)(j, {
          open: R,
          onOpenChange: z,
          size: B,
          children: Q,
        })),
        (t[67] = j),
        (t[68] = R),
        (t[69] = z),
        (t[70] = B),
        (t[71] = Q),
        (t[72] = $))
      : ($ = t[72]),
    $
  );
}
function de(e) {
  e.key === `Enter` &&
    e.metaKey &&
    (e.preventDefault(), e.currentTarget.form?.requestSubmit());
}
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = m()),
      t(),
      a(),
      u(),
      (y = f()),
      s(),
      c(),
      h(),
      d(),
      l(),
      g(),
      (b = p()));
  }))();
}
export { x as n, _ as t };
//# sourceMappingURL=feedback-form-dialog-6f910adabaa9.js.map
