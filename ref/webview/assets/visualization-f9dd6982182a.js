import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { o as v, u as y } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as b, r as x, t as S } from "./model-3defe9d7f514.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (s(),
      (C = i()),
      n(),
      c(),
      f(),
      m(),
      y(),
      g(),
      x(),
      (w = a()),
      (T = 600),
      (E = 254),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = `var(--learning-block-accent)`),
      (A = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (j = (e, t) => {
        switch (t) {
          case `generic R1 and R2`:
            return e.formatMessage({
              id: `learningBlock.aminoAcids.example.generic`,
              defaultMessage: `Generic R₁ and R₂`,
            });
          case `glycine and alanine`:
            return e.formatMessage({
              id: `learningBlock.aminoAcids.example.glyAla`,
              defaultMessage: `Glycine + alanine`,
            });
          case `serine and valine`:
            return e.formatMessage({
              id: `learningBlock.aminoAcids.example.serVal`,
              defaultMessage: `Serine + valine`,
            });
        }
      }),
      (M = (e, t) =>
        t === 0
          ? e.formatMessage({
              id: `learningBlock.aminoAcids.stage.separate`,
              defaultMessage: `Separate amino acids`,
            })
          : t === 1
            ? e.formatMessage({
                id: `learningBlock.aminoAcids.stage.dipeptide`,
                defaultMessage: `Dipeptide`,
              })
            : e.formatMessage({
                id: `learningBlock.aminoAcids.stage.tripeptide`,
                defaultMessage: `Tripeptide`,
              })),
      (N = ({ color: e = `var(--text-primary)`, value: t, x: n, y: r }) =>
        (0, w.jsx)(v, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute -translate-x-1/2 -translate-y-1/2`,
          contentClassName: `text-xs font-semibold`,
          contentStyle: { color: e },
          bodyHeight: 16,
          fill: A,
          paddingX: 1,
          pointerHeight: 0,
          pointerSide: `top`,
          pointerWidth: 0,
          style: { left: `${(n / T) * 100}%`, top: `${(r / E) * 100}%` },
          children: t,
        })),
      (P = ({
        accentCarboxyl: e,
        accentIncomingAmino: t,
        centers: n,
        joinedBonds: r,
        newBondIndex: i,
        scale: a = 1,
        y: o,
      }) =>
        (0, w.jsx)(w.Fragment, {
          children: n.map((s, c) => {
            let l = s - 42 * a,
              u = s + 42 * a,
              d = c > 0 && c <= r,
              f = c < r,
              p = n[c + 1] ? n[c + 1] - 42 * a : null,
              m = e && c === r,
              h = t && c === r + 1;
            return (0, w.jsxs)(
              C.Fragment,
              {
                children: [
                  (0, w.jsx)(_, {
                    color: D,
                    from: { x: l + 12 * a, y: o },
                    strokeWidth: 2,
                    to: { x: s - 12 * a, y: o },
                    variant: `solidNeutral`,
                  }),
                  (0, w.jsx)(_, {
                    color: D,
                    from: { x: s + 12 * a, y: o },
                    strokeWidth: 2,
                    to: { x: u - 11 * a, y: o },
                    variant: `solidNeutral`,
                  }),
                  (0, w.jsx)(_, {
                    color: O,
                    from: { x: s, y: o - 12 * a },
                    strokeWidth: 2,
                    to: { x: s, y: o - 27 * a },
                    variant: `solidNeutral`,
                  }),
                  (0, w.jsx)(_, {
                    color: `var(--text-tertiary)`,
                    from: { x: s, y: o + 12 * a },
                    strokeWidth: 1.5,
                    to: { x: s, y: o + 26 * a },
                    variant: `solidNeutral`,
                  }),
                  (0, w.jsx)(_, {
                    color: D,
                    from: { x: u + 3 * a, y: o - 8 * a },
                    strokeWidth: 1.5,
                    to: { x: u + 13 * a, y: o - 22 * a },
                    variant: `solidNeutral`,
                  }),
                  (0, w.jsx)(_, {
                    color: D,
                    from: { x: u + 8 * a, y: o - 5 * a },
                    strokeWidth: 1.5,
                    to: { x: u + 18 * a, y: o - 19 * a },
                    variant: `solidNeutral`,
                  }),
                  f && p !== null
                    ? (0, w.jsx)(_, {
                        color: c === i ? k : D,
                        from: { x: u + 10 * a, y: o },
                        strokeWidth: c === i ? 3 : 2,
                        to: { x: p - 11 * a, y: o },
                        variant: c === i ? `solidAccent` : `solidNeutral`,
                      })
                    : (0, w.jsx)(_, {
                        color: m ? k : D,
                        from: { x: u + 10 * a, y: o + 6 * a },
                        strokeWidth: m ? 2.5 : 1.5,
                        to: { x: u + 25 * a, y: o + 19 * a },
                        variant: m ? `solidAccent` : `solidNeutral`,
                      }),
                  d
                    ? (0, w.jsx)(_, {
                        color: D,
                        from: { x: l, y: o + 10 * a },
                        strokeWidth: 1.5,
                        to: { x: l, y: o + 21 * a },
                        variant: `solidNeutral`,
                      })
                    : (0, w.jsxs)(w.Fragment, {
                        children: [
                          (0, w.jsx)(_, {
                            color: h ? k : D,
                            from: { x: l - 10 * a, y: o + 6 * a },
                            strokeWidth: h ? 2.5 : 1.5,
                            to: { x: l - 24 * a, y: o + 19 * a },
                            variant: h ? `solidAccent` : `solidNeutral`,
                          }),
                          (0, w.jsx)(_, {
                            color: D,
                            from: { x: l - 10 * a, y: o - 6 * a },
                            strokeWidth: 1.5,
                            to: { x: l - 24 * a, y: o - 19 * a },
                            variant: `solidNeutral`,
                          }),
                        ],
                      }),
                ],
              },
              `${s}-${o}`,
            );
          }),
        })),
      (F = ({
        accentCarboxyl: e,
        accentIncomingAmino: t,
        centers: n,
        joinedBonds: r,
        scale: i = 1,
        sideChains: a,
        y: o,
      }) =>
        (0, w.jsx)(w.Fragment, {
          children: n.map((n, s) => {
            let c = n - 42 * i,
              l = n + 42 * i,
              u = s > 0 && s <= r,
              d = s < r,
              f = e && s === r,
              p = t && s === r + 1;
            return (0, w.jsxs)(
              C.Fragment,
              {
                children: [
                  (0, w.jsx)(N, { color: D, value: `N`, x: c, y: o }),
                  (0, w.jsx)(N, { value: `Cα`, x: n, y: o }),
                  (0, w.jsx)(N, { color: D, value: `C`, x: l, y: o }),
                  (0, w.jsx)(N, { value: `O`, x: l + 18 * i, y: o - 27 * i }),
                  (0, w.jsx)(N, {
                    color: O,
                    value: a[s] ?? `R`,
                    x: n,
                    y: o - 43 * i,
                  }),
                  (0, w.jsx)(N, { value: `H`, x: n, y: o + 34 * i }),
                  d
                    ? null
                    : (0, w.jsx)(N, {
                        color: f ? k : `var(--text-primary)`,
                        value: `OH`,
                        x: l + 32 * i,
                        y: o + 24 * i,
                      }),
                  u
                    ? (0, w.jsx)(N, { value: `H`, x: c, y: o + 30 * i })
                    : (0, w.jsxs)(w.Fragment, {
                        children: [
                          (0, w.jsx)(N, {
                            value: `H`,
                            x: c - 29 * i,
                            y: o - 25 * i,
                          }),
                          (0, w.jsx)(N, {
                            color: p ? k : `var(--text-primary)`,
                            value: `H`,
                            x: c - 29 * i,
                            y: o + 25 * i,
                          }),
                        ],
                      }),
                ],
              },
              `labels-${n}-${o}`,
            );
          }),
        })),
      (I = ({ state: e }) => {
        let t = e.linkageStage > 0,
          n = e.linkageStage === 2 ? [16, 40, 64] : [20, 60];
        return (0, w.jsx)(`div`, {
          className: `relative size-20`,
          children: (0, w.jsx)(`svg`, {
            "aria-hidden": !0,
            className: `size-full`,
            viewBox: `0 0 80 80`,
            children: n.map((e, r) => {
              let i = n[r + 1],
                a = r === n.length - 1;
              return (0, w.jsxs)(
                C.Fragment,
                {
                  children: [
                    (0, w.jsx)(_, {
                      color: D,
                      from: { x: e - 11, y: 40 },
                      strokeWidth: 2,
                      to: { x: e + 10, y: 40 },
                      variant: `solidNeutral`,
                    }),
                    (0, w.jsx)(_, {
                      color: O,
                      from: { x: e, y: 37 },
                      strokeWidth: 2,
                      to: { x: e, y: 26 },
                      variant: `solidNeutral`,
                    }),
                    (0, w.jsx)(_, {
                      color: `var(--text-tertiary)`,
                      from: { x: e, y: 43 },
                      strokeWidth: 1.5,
                      to: { x: e, y: 53 },
                      variant: `solidNeutral`,
                    }),
                    (0, w.jsx)(_, {
                      color: D,
                      from: { x: e + 6, y: 37 },
                      strokeWidth: 1.5,
                      to: { x: e + 12, y: 30 },
                      variant: `solidNeutral`,
                    }),
                    (0, w.jsx)(_, {
                      color: D,
                      from: { x: e + 9, y: 39 },
                      strokeWidth: 1.5,
                      to: { x: e + 15, y: 32 },
                      variant: `solidNeutral`,
                    }),
                    i
                      ? (0, w.jsx)(_, {
                          color: t ? k : `var(--text-tertiary)`,
                          from: { x: e + 11, y: 40 },
                          strokeWidth: 2.5,
                          to: { x: i - 12, y: 40 },
                          variant: t ? `solidAccent` : `guideDashed`,
                        })
                      : null,
                    !t && r === 0
                      ? (0, w.jsx)(`circle`, {
                          cx: e + 16,
                          cy: 46,
                          fill: k,
                          r: 2.5,
                        })
                      : null,
                    !t && r === 1
                      ? (0, w.jsx)(`circle`, {
                          cx: e - 16,
                          cy: 46,
                          fill: k,
                          r: 2.5,
                        })
                      : null,
                    t && a
                      ? (0, w.jsx)(_, {
                          color: D,
                          from: { x: e + 11, y: 41 },
                          strokeWidth: 1.5,
                          to: { x: e + 17, y: 48 },
                          variant: `solidNeutral`,
                        })
                      : null,
                  ],
                },
                e,
              );
            }),
          }),
        });
      }),
      (L = ({ state: e }) => {
        let n = r(),
          i = e.linkageStage > 0,
          a = e.linkageStage === 2,
          o = a ? [116, 250, 470] : [158, 442],
          s = a ? [122, 300, 478] : [168, 432],
          c = +!!a,
          l = i ? 1 : 1.16,
          u = i ? 66 : 136,
          d = a
            ? n.formatMessage({
                id: `learningBlock.aminoAcids.visual.extending`,
                defaultMessage: `dipeptide + amino acid at the C end`,
              })
            : n.formatMessage({
                id: `learningBlock.aminoAcids.visual.groups`,
                defaultMessage: `amino group · Cα · carboxyl group`,
              }),
          f = n.formatMessage(
            {
              id: `learningBlock.aminoAcids.visual.bond`,
              defaultMessage: `{count, plural, one {C(=O)–N peptide bond} other {# C(=O)–N peptide bonds}}`,
            },
            { count: e.peptideBonds },
          );
        return (0, w.jsx)(`div`, {
          className: `flex h-[278px] w-full items-center justify-center px-6 pb-6 max-sm:h-[270px]`,
          children: (0, w.jsxs)(`div`, {
            className: `relative h-full w-full max-w-[720px]`,
            children: [
              (0, w.jsxs)(`svg`, {
                "aria-hidden": !0,
                className: `absolute inset-0 size-full`,
                preserveAspectRatio: `none`,
                viewBox: `0 0 ${T} ${E}`,
                children: [
                  (0, w.jsx)(P, {
                    accentCarboxyl: !0,
                    accentIncomingAmino: !0,
                    centers: o,
                    joinedBonds: c,
                    scale: l,
                    y: u,
                  }),
                  i
                    ? (0, w.jsxs)(w.Fragment, {
                        children: [
                          (0, w.jsx)(_, {
                            color: k,
                            from: { x: T / 2, y: 103 },
                            strokeWidth: 2.5,
                            to: { x: T / 2, y: 127 },
                            variant: `roundedArrowAccent`,
                          }),
                          (0, w.jsx)(P, {
                            accentCarboxyl: !1,
                            accentIncomingAmino: !1,
                            centers: s,
                            joinedBonds: e.peptideBonds,
                            newBondIndex: e.peptideBonds - 1,
                            y: 172,
                          }),
                        ],
                      })
                    : null,
                ],
              }),
              (0, w.jsx)(`span`, {
                className: `text-token-text-secondary pointer-events-none absolute inset-x-0 top-0 text-center text-xs leading-4 whitespace-normal`,
                children: d,
              }),
              (0, w.jsx)(F, {
                accentCarboxyl: !0,
                accentIncomingAmino: !0,
                centers: o,
                joinedBonds: c,
                scale: l,
                sideChains: e.sideChains,
                y: u,
              }),
              (0, w.jsx)(N, {
                color: `var(--text-secondary)`,
                value: `+`,
                x: a ? 362 : T / 2,
                y: u,
              }),
              i
                ? (0, w.jsx)(N, {
                    color: k,
                    value: a
                      ? n.formatMessage(
                          {
                            id: `learningBlock.aminoAcids.visual.newWater`,
                            defaultMessage: `+{count, number} H₂O`,
                          },
                          { count: 1 },
                        )
                      : `H₂O`,
                    x: 358,
                    y: 110,
                  })
                : null,
              i
                ? (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsx)(F, {
                        accentCarboxyl: !1,
                        accentIncomingAmino: !1,
                        centers: s,
                        joinedBonds: e.peptideBonds,
                        sideChains: e.sideChains,
                        y: 172,
                      }),
                      (0, w.jsxs)(`div`, {
                        className: `pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-0.5 text-xs leading-4`,
                        children: [
                          (0, w.jsxs)(`div`, {
                            className: `text-token-text-secondary flex min-w-0 items-start justify-between gap-4`,
                            children: [
                              (0, w.jsx)(`span`, {
                                className: `max-w-[44%] text-start break-words`,
                                children: (0, w.jsx)(t, {
                                  id: `learningBlock.aminoAcids.visual.nTerminus`,
                                  defaultMessage: `N-terminus`,
                                }),
                              }),
                              (0, w.jsx)(`span`, {
                                className: `max-w-[44%] text-end break-words`,
                                children: (0, w.jsx)(t, {
                                  id: `learningBlock.aminoAcids.visual.cTerminus`,
                                  defaultMessage: `C-terminus`,
                                }),
                              }),
                            ],
                          }),
                          (0, w.jsx)(`span`, {
                            className: `text-center font-semibold whitespace-normal`,
                            style: { color: k },
                            children: f,
                          }),
                        ],
                      }),
                    ],
                  })
                : null,
            ],
          }),
        });
      }),
      (R = ({ presentationMode: e, values: t }) => {
        let n = r(),
          i = b(t),
          a = j(n, i.aminoAcidExample),
          o =
            i.linkageStage === 0
              ? n.formatMessage(
                  {
                    id: `learningBlock.aminoAcids.visual.aria.separate`,
                    defaultMessage: `Two separate amino acids for {example}. The first carboxyl OH and the second amino H are highlighted as the atoms that account for one water molecule; both side chains remain attached. No peptide bond has formed.`,
                  },
                  { example: a },
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.aminoAcids.visual.aria.linked`,
                    defaultMessage: `{stage} for {example}: {residues, plural, one {# amino-acid residue} other {# amino-acid residues}} with side chains retained, {bonds, plural, one {# C equals O to N peptide bond and # water molecule} other {# C equals O to N peptide bonds and # water molecules}}. The peptide runs from a free N-terminus to a free C-terminus.`,
                  },
                  {
                    bonds: i.peptideBonds,
                    example: a,
                    residues: i.residueCount,
                    stage: M(n, i.linkageStage),
                  },
                );
        return (0, w.jsx)(`div`, {
          "aria-label": o,
          className: `text-token-text-primary w-full min-w-0`,
          role: `img`,
          children:
            e === `thumbnail`
              ? (0, w.jsx)(I, { state: i })
              : (0, w.jsx)(L, { state: i }),
        });
      }),
      (z = ({ setValues: e, values: n }) => {
        let i = r(),
          a = b(n),
          s = p(S.map((e, t) => ({ label: j(i, e), value: t })));
        return (0, w.jsx)(u, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.aminoAcids.controls.instructions`,
            defaultMessage: `Choose an amino-acid pair, then move from separate amino acids to a dipeptide and tripeptide.`,
          }),
          children: (0, w.jsx)(h, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.aminoAcids.controls.example`,
                  defaultMessage: `Amino-acid pair`,
                }),
                max: S.length - 1,
                min: 0,
                onChange: (t) => {
                  let n = S[Math.round(t)] ?? `generic R1 and R2`;
                  e(
                    (e) => ({ ...e, aminoAcidExample: n }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
                optionLabelFormat: `text`,
                options: s,
                step: 1,
                value: S.indexOf(a.aminoAcidExample),
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.aminoAcids.controls.stage`,
                  defaultMessage: `Peptide formation stage`,
                }),
                ariaValueText: M(i, a.linkageStage),
                max: 2,
                min: 0,
                onChange: (t) => {
                  e(
                    (e) => ({ ...e, linkageStage: Math.round(t) }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
                showValueInput: !1,
                sliderStyle: `stepped`,
                step: 1,
                value: a.linkageStage,
              },
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        let t = r(),
          n = b(e),
          i =
            n.linkageStage === 0
              ? t.formatMessage({
                  id: `learningBlock.aminoAcids.caption.separate`,
                  defaultMessage: `The highlighted carboxyl OH and amino H account for H₂O; side chains stay attached.`,
                })
              : n.linkageStage === 1
                ? t.formatMessage({
                    id: `learningBlock.aminoAcids.caption.dipeptide`,
                    defaultMessage: `2 amino acids form 1 peptide bond + 1 H₂O; both side chains remain in N-to-C order.`,
                  })
                : t.formatMessage({
                    id: `learningBlock.aminoAcids.caption.tripeptide`,
                    defaultMessage: `Adding 1 amino acid at the C end gives 3 residues, 2 peptide bonds, and 2 H₂O.`,
                  });
        return (0, w.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, w.jsx)(l, { content: M(t, n.linkageStage), variant: `title` }),
            (0, w.jsx)(l, { content: i }),
          ],
        });
      }));
  }))();
}
V();
export { B as Caption, z as Controls, R as Visualization };
//# sourceMappingURL=visualization-f9dd6982182a.js.map
