import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Cq as t,
  FE as n,
  GS as r,
  Hcn as i,
  IE as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  Rin as u,
  US as d,
  Ucn as f,
  WS as p,
  YS as m,
  ZS as h,
  bq as g,
  cfn as _,
  eC as v,
  eln as y,
  f7t as b,
  sfn as x,
  tC as S,
  y7t as C,
} from "./app-shared-122c56612a72.js";
import {
  Ggn as w,
  bu as T,
  e_n as E,
  fi as D,
  mi as O,
  qgn as k,
  vbn as A,
  xu as j,
  ybn as M,
} from "./app-initial-69cd8dbddec5.js";
function N(e) {
  let t = (0, F.c)(9),
    { onOpenChange: n, onSelect: r, open: i, selectedTemplatePath: a } = e,
    o;
  t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== a
    ? ((o = i
        ? (0, L.jsx)(P, {
            onOpenChange: n,
            onSelect: r,
            selectedTemplatePath: a,
          })
        : null),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o))
    : (o = t[4]);
  let s;
  return (
    t[5] !== n || t[6] !== i || t[7] !== o
      ? ((s = (0, L.jsx)(h, {
          open: i,
          onOpenChange: n,
          size: `wide`,
          children: o,
        })),
        (t[5] = n),
        (t[6] = i),
        (t[7] = o),
        (t[8] = s))
      : (s = t[8]),
    s
  );
}
function P(e) {
  let t = (0, F.c)(54),
    { onOpenChange: a, onSelect: c, selectedTemplatePath: l } = e,
    f = u(),
    m = C(k),
    h = C(E),
    [_, y] = (0, I.useState)(null),
    b;
  t[0] === m ? (b = t[1]) : ((b = m ?? []), (t[0] = m), (t[1] = b));
  let { isError: x, isLoading: S, refetch: w, skills: T } = M(b, h),
    { data: O, isError: A, isLoading: N, refetch: P } = j(T, h),
    R = x || A,
    z,
    B,
    V,
    H,
    U,
    W,
    G,
    K,
    q,
    J;
  if (
    t[2] !== N ||
    t[3] !== S ||
    t[4] !== R ||
    t[5] !== x ||
    t[6] !== h ||
    t[7] !== f ||
    t[8] !== O ||
    t[9] !== a ||
    t[10] !== c ||
    t[11] !== _ ||
    t[12] !== P ||
    t[13] !== w ||
    t[14] !== l ||
    t[15] !== T
  ) {
    let e;
    !R && O != null
      ? (e = g(T, `presentation`, O))
      : !R && !S && !N && (e = []);
    let u = S || N;
    ((B = u ? void 0 : e?.find((e) => e.path === _)),
      (z = d),
      (G = `form`),
      (K = `relative`),
      (q = (e) => {
        (e.preventDefault(), B != null && (c(B), a(!1)));
      }),
      t[26] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((J = (0, L.jsx)(r, {
            title: (0, L.jsx)(v, {
              children: (0, L.jsx)(s, {
                id: `codex.writingBlock.slides.templates.title`,
                defaultMessage: `Pick a template`,
                description: `Dialog title shown when a user opens the presentation-template picker from an editable Codex presentation outline`,
              }),
            }),
          })),
          (t[26] = J))
        : (J = t[26]),
      (V = `my-5 max-h-96 min-h-24 overflow-y-auto`),
      t[27] === u
        ? (H = t[28])
        : ((H = u
            ? (0, L.jsxs)(`div`, {
                className: `flex min-h-24 items-center justify-center`,
                role: `status`,
                children: [
                  (0, L.jsx)(n, { className: `icon-sm` }),
                  (0, L.jsx)(`span`, {
                    className: `sr-only`,
                    children: (0, L.jsx)(s, {
                      id: `codex.writingBlock.slides.templates.loading`,
                      defaultMessage: `Loading presentation templates`,
                      description: `Accessible loading status announced while installed presentation templates are being retrieved for a Codex presentation outline`,
                    }),
                  }),
                ],
              })
            : null),
          (t[27] = u),
          (t[28] = H)),
      t[29] !== R || t[30] !== x || t[31] !== u || t[32] !== P || t[33] !== w
        ? ((U =
            !u && R
              ? (0, L.jsxs)(`div`, {
                  className: `flex min-h-24 flex-col items-center justify-center gap-3 text-secondary`,
                  role: `alert`,
                  children: [
                    (0, L.jsx)(s, {
                      id: `codex.writingBlock.slides.templates.error`,
                      defaultMessage: `Couldn’t load presentation templates`,
                      description: `Error shown when installed presentation template skills or their manifests cannot be loaded for the current Codex task`,
                    }),
                    (0, L.jsx)(o, {
                      color: `secondary`,
                      onClick: () => {
                        x ? w() : P();
                      },
                      type: `button`,
                      children: (0, L.jsx)(s, {
                        id: `codex.writingBlock.slides.templates.retry`,
                        defaultMessage: `Try again`,
                        description: `Button that retries loading installed presentation templates after the presentation-outline template picker encounters an error`,
                      }),
                    }),
                  ],
                })
              : null),
          (t[29] = R),
          (t[30] = x),
          (t[31] = u),
          (t[32] = P),
          (t[33] = w),
          (t[34] = U))
        : (U = t[34]),
      (W =
        !u && e != null
          ? (0, L.jsxs)(L.Fragment, {
              children: [
                (0, L.jsx)(`div`, {
                  "aria-label": f.formatMessage({
                    id: `codex.writingBlock.slides.templates.gallery`,
                    defaultMessage: `Presentation templates`,
                    description: `Accessible name for the gallery of installed presentation template cards in the Codex presentation outline template picker`,
                  }),
                  className: `grid grid-cols-1 gap-4 sm:grid-cols-2`,
                  role: `group`,
                  children: e.map((e) =>
                    (0, L.jsx)(
                      `div`,
                      {
                        className: i(
                          `rounded-2xl p-1`,
                          (_ ?? l) === e.path && `bg-text/5`,
                        ),
                        children: (0, L.jsx)(D, {
                          deleteDisabled: !1,
                          hostId: h,
                          isSelected: (_ ?? l) === e.path,
                          onBeforeView: () => a(!1),
                          onUse: () => y(e.path),
                          showAddOverlay: !1,
                          skill: e,
                          sourceUrl: O?.get(e.path)?.sourceUrl ?? null,
                          templateType:
                            O?.get(e.path)?.galleryKind === `google-slides`
                              ? `google-slides`
                              : `presentation`,
                        }),
                      },
                      e.path,
                    ),
                  ),
                }),
                e.length === 0
                  ? (0, L.jsx)(`div`, {
                      className: `flex min-h-24 items-center justify-center text-secondary`,
                      children: (0, L.jsx)(s, {
                        id: `codex.writingBlock.slides.templates.empty`,
                        defaultMessage: `No presentation templates available`,
                        description: `Empty state shown when no installed presentation template skills are available for the current Codex task`,
                      }),
                    })
                  : null,
              ],
            })
          : null),
      (t[2] = N),
      (t[3] = S),
      (t[4] = R),
      (t[5] = x),
      (t[6] = h),
      (t[7] = f),
      (t[8] = O),
      (t[9] = a),
      (t[10] = c),
      (t[11] = _),
      (t[12] = P),
      (t[13] = w),
      (t[14] = l),
      (t[15] = T),
      (t[16] = z),
      (t[17] = B),
      (t[18] = V),
      (t[19] = H),
      (t[20] = U),
      (t[21] = W),
      (t[22] = G),
      (t[23] = K),
      (t[24] = q),
      (t[25] = J));
  } else
    ((z = t[16]),
      (B = t[17]),
      (V = t[18]),
      (H = t[19]),
      (U = t[20]),
      (W = t[21]),
      (G = t[22]),
      (K = t[23]),
      (q = t[24]),
      (J = t[25]));
  let Y;
  t[35] !== V || t[36] !== H || t[37] !== U || t[38] !== W
    ? ((Y = (0, L.jsxs)(`div`, { className: V, children: [H, U, W] })),
      (t[35] = V),
      (t[36] = H),
      (t[37] = U),
      (t[38] = W),
      (t[39] = Y))
    : (Y = t[39]);
  let X;
  t[40] !== a || t[41] !== c || t[42] !== _ || t[43] !== B || t[44] !== l
    ? ((X =
        _ != null || l != null
          ? (0, L.jsx)(`div`, {
              className: `absolute inset-x-0 bottom-0 border-t border-default bg-surface/95 p-5 backdrop-blur`,
              children: (0, L.jsxs)(p, {
                expandSingleButton: !1,
                children: [
                  (0, L.jsx)(o, {
                    color: `secondary`,
                    onClick: () => {
                      (_ ?? c(null), a(!1));
                    },
                    type: `button`,
                    children:
                      _ == null
                        ? (0, L.jsx)(s, {
                            id: `codex.writingBlock.slides.templates.clear`,
                            defaultMessage: `Remove template`,
                            description: `Button that clears the selected presentation template from a presentation outline and restores slide generation without a template`,
                          })
                        : (0, L.jsx)(s, {
                            id: `codex.writingBlock.slides.templates.cancel`,
                            defaultMessage: `Cancel`,
                            description: `Secondary button in the Codex presentation-outline template-picker confirmation footer; selecting it closes the dialog without applying the highlighted presentation template`,
                          }),
                  }),
                  _ == null
                    ? null
                    : (0, L.jsx)(o, {
                        color: `primary`,
                        disabled: B == null,
                        type: `submit`,
                        children: (0, L.jsx)(s, {
                          id: `codex.writingBlock.slides.templates.confirm`,
                          defaultMessage: `Select template`,
                          description: `Primary confirmation button in the Codex presentation-outline template picker after the user highlights an installed presentation template; selecting it applies the template and closes the dialog`,
                        }),
                      }),
                ],
              }),
            })
          : null),
      (t[40] = a),
      (t[41] = c),
      (t[42] = _),
      (t[43] = B),
      (t[44] = l),
      (t[45] = X))
    : (X = t[45]);
  let Z;
  return (
    t[46] !== z ||
    t[47] !== Y ||
    t[48] !== X ||
    t[49] !== G ||
    t[50] !== K ||
    t[51] !== q ||
    t[52] !== J
      ? ((Z = (0, L.jsxs)(z, {
          as: G,
          className: K,
          onSubmit: q,
          children: [J, Y, X],
        })),
        (t[46] = z),
        (t[47] = Y),
        (t[48] = X),
        (t[49] = G),
        (t[50] = K),
        (t[51] = q),
        (t[52] = J),
        (t[53] = Z))
      : (Z = t[53]),
    Z
  );
}
var F, I, L;
function R() {
  return (R = e(() => {
    ((F = x()),
      f(),
      b(),
      (I = _()),
      c(),
      t(),
      O(),
      T(),
      l(),
      S(),
      m(),
      a(),
      w(),
      A(),
      (L = y()));
  }))();
}
R();
export { N as SlidesOutlineTemplatePicker };
//# sourceMappingURL=template-picker-6656a2c4b1d0.js.map
