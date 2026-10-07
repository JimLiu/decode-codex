import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Ein as n,
  Nin as r,
  Oin as i,
  Rin as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
var v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    ((v = { nitrogen: 1.2, hydrogen: 2.5, ammonia: 0.8 }),
      (y = ({ nitrogen: e, hydrogen: t, ammonia: n }) => n ** 2 / (e * t ** 3)),
      (b = (e) =>
        Math.min(7, Math.max(0, Math.round(Number.isFinite(e) ? e : 0)))),
      (x = (e) => {
        switch (e) {
          case 0:
            return { ...v, hydrogen: v.hydrogen + 0.9 };
          case 1:
            return { ...v, hydrogen: v.hydrogen - 0.9 };
          case 2:
            return { ...v, ammonia: v.ammonia + 0.7 };
          case 3:
            return { ...v, ammonia: v.ammonia - 0.45 };
          case 4:
            return {
              nitrogen: v.nitrogen * 1.32,
              hydrogen: v.hydrogen * 1.32,
              ammonia: v.ammonia * 1.32,
            };
          case 5:
            return {
              nitrogen: v.nitrogen * 0.72,
              hydrogen: v.hydrogen * 0.72,
              ammonia: v.ammonia * 0.72,
            };
          case 6:
          case 7:
            return v;
        }
      }),
      (S = (e, t) => ({
        nitrogen: e.nitrogen - t,
        hydrogen: e.hydrogen - 3 * t,
        ammonia: e.ammonia + 2 * t,
      })),
      (C = (e) => {
        let t = b(e),
          n = x(t),
          r = y(v),
          i = t === 6 ? r * 0.46 : t === 7 ? r * 2.2 : r,
          a = y(n),
          o = -n.ammonia / 2 + 1e-8,
          s = Math.min(n.nitrogen, n.hydrogen / 3) - 1e-8;
        for (let e = 0; e < 80; e += 1) {
          let e = (o + s) / 2;
          y(S(n, e)) < i ? (o = e) : (s = e);
        }
        let c = (o + s) / 2;
        return {
          stress: t,
          initial: v,
          immediate: n,
          final: S(n, c),
          initialK: r,
          quotient: a,
          targetK: i,
          extent: c,
          direction: c >= 0 ? `forward` : `reverse`,
        };
      }),
      (w = (e, t, n) => {
        let r = [
          { x: 0, y: e },
          { x: 4, y: e },
          { x: 4, y: t },
        ];
        for (let e = 1; e <= 36; e += 1) {
          let i = e / 36,
            a = 1 - (1 - i) ** 3;
          r.push({ x: 4 + i * 6, y: t + (n - t) * a });
        }
        return r;
      }));
  }))();
}
var E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (i(),
      s(),
      d(),
      m(),
      g(),
      T(),
      (E = o()),
      (D = t({
        addHydrogen: {
          id: `learningBlock.leChateliersPrinciple.stress.addHydrogen`,
          defaultMessage: `Add H₂`,
        },
        removeHydrogen: {
          id: `learningBlock.leChateliersPrinciple.stress.removeHydrogen`,
          defaultMessage: `Remove H₂`,
        },
        addAmmonia: {
          id: `learningBlock.leChateliersPrinciple.stress.addAmmonia`,
          defaultMessage: `Add NH₃`,
        },
        removeAmmonia: {
          id: `learningBlock.leChateliersPrinciple.stress.removeAmmonia`,
          defaultMessage: `Remove NH₃`,
        },
        compress: {
          id: `learningBlock.leChateliersPrinciple.stress.compress`,
          defaultMessage: `Compress`,
        },
        expand: {
          id: `learningBlock.leChateliersPrinciple.stress.expand`,
          defaultMessage: `Expand`,
        },
        heat: {
          id: `learningBlock.leChateliersPrinciple.stress.heat`,
          defaultMessage: `Heat`,
        },
        cool: {
          id: `learningBlock.leChateliersPrinciple.stress.cool`,
          defaultMessage: `Cool`,
        },
      })),
      (O = t({
        addHydrogen: {
          id: `learningBlock.leChateliersPrinciple.stressAria.addHydrogen`,
          defaultMessage: `Add hydrogen reactant`,
        },
        removeHydrogen: {
          id: `learningBlock.leChateliersPrinciple.stressAria.removeHydrogen`,
          defaultMessage: `Remove hydrogen reactant`,
        },
        addAmmonia: {
          id: `learningBlock.leChateliersPrinciple.stressAria.addAmmonia`,
          defaultMessage: `Add ammonia product`,
        },
        removeAmmonia: {
          id: `learningBlock.leChateliersPrinciple.stressAria.removeAmmonia`,
          defaultMessage: `Remove ammonia product`,
        },
        compress: {
          id: `learningBlock.leChateliersPrinciple.stressAria.compress`,
          defaultMessage: `Decrease volume and increase pressure`,
        },
        expand: {
          id: `learningBlock.leChateliersPrinciple.stressAria.expand`,
          defaultMessage: `Increase volume and decrease pressure`,
        },
        heat: {
          id: `learningBlock.leChateliersPrinciple.stressAria.heat`,
          defaultMessage: `Increase temperature`,
        },
        cool: {
          id: `learningBlock.leChateliersPrinciple.stressAria.cool`,
          defaultMessage: `Decrease temperature`,
        },
      })),
      (k = [
        `addHydrogen`,
        `removeHydrogen`,
        `addAmmonia`,
        `removeAmmonia`,
        `compress`,
        `expand`,
        `heat`,
        `cool`,
      ]),
      (A = t({
        forwardFixed: {
          id: `learningBlock.leChateliersPrinciple.captionTitle.forwardFixed`,
          defaultMessage: `K unchanged · shifts toward products →`,
        },
        reverseFixed: {
          id: `learningBlock.leChateliersPrinciple.captionTitle.reverseFixed`,
          defaultMessage: `K unchanged · ← shifts toward reactants`,
        },
        reverseHotter: {
          id: `learningBlock.leChateliersPrinciple.captionTitle.reverseHotter`,
          defaultMessage: `K decreases · ← shifts toward reactants`,
        },
        forwardCooler: {
          id: `learningBlock.leChateliersPrinciple.captionTitle.forwardCooler`,
          defaultMessage: `K increases · shifts toward products →`,
        },
      })),
      (j = t({
        addHydrogen: {
          id: `learningBlock.leChateliersPrinciple.captionDetail.addHydrogen`,
          defaultMessage: `H₂ jumps up; the forward reaction consumes part of the increase`,
        },
        removeHydrogen: {
          id: `learningBlock.leChateliersPrinciple.captionDetail.removeHydrogen`,
          defaultMessage: `H₂ jumps down; the reverse reaction replaces part of the loss`,
        },
        addAmmonia: {
          id: `learningBlock.leChateliersPrinciple.captionDetail.addAmmonia`,
          defaultMessage: `NH₃ jumps up; the reverse reaction consumes part of the increase`,
        },
        removeAmmonia: {
          id: `learningBlock.leChateliersPrinciple.captionDetail.removeAmmonia`,
          defaultMessage: `NH₃ jumps down; the forward reaction replaces part of the loss`,
        },
        compress: {
          id: `learningBlock.leChateliersPrinciple.captionDetail.compress`,
          defaultMessage: `All gases jump up; compression favors the side with 2 gas moles`,
        },
        expand: {
          id: `learningBlock.leChateliersPrinciple.captionDetail.expand`,
          defaultMessage: `All gases jump down; expansion favors the side with 4 gas moles`,
        },
        heat: {
          id: `learningBlock.leChateliersPrinciple.captionDetail.heat`,
          defaultMessage: `Heating favors the endothermic reverse reaction; concentrations do not jump`,
        },
        cool: {
          id: `learningBlock.leChateliersPrinciple.captionDetail.cool`,
          defaultMessage: `Cooling favors the exothermic forward reaction; concentrations do not jump`,
        },
      })),
      (M = (e, t, n = !1) => {
        let r = k[t];
        return e.formatMessage(n ? O[r] : D[r]);
      }),
      (N = (e, t) =>
        e.formatMessage(
          n(
            t === `forward`
              ? {
                  id: `learningBlock.leChateliersPrinciple.direction.forward`,
                  defaultMessage: `toward products`,
                }
              : {
                  id: `learningBlock.leChateliersPrinciple.direction.reverse`,
                  defaultMessage: `toward reactants`,
                },
          ),
        )),
      (P = (e, t) =>
        e.formatMessage(
          n(
            t === 6
              ? {
                  id: `learningBlock.leChateliersPrinciple.constant.decreases`,
                  defaultMessage: `The equilibrium constant decreases`,
                }
              : t === 7
                ? {
                    id: `learningBlock.leChateliersPrinciple.constant.increases`,
                    defaultMessage: `The equilibrium constant increases`,
                  }
                : {
                    id: `learningBlock.leChateliersPrinciple.constant.unchanged`,
                    defaultMessage: `The equilibrium constant is unchanged`,
                  },
          ),
        )),
      (F = ({ values: e, presentationMode: t }) => {
        let n = a(),
          r = C(e.stress),
          i = t === `thumbnail`,
          o = [
            {
              kind: `line-segment`,
              from: { x: 4, y: 0 },
              to: { x: 4, y: 4 },
              stroke: `var(--learning-block-accent)`,
              strokeWidth: i ? 2 : 1.5,
              strokeDasharray: i ? `4 4` : `5 5`,
              opacity: i ? 0.9 : 0.8,
            },
            {
              kind: `polyline`,
              points: w(
                r.initial.hydrogen,
                r.immediate.hydrogen,
                r.final.hydrogen,
              ),
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: 3,
            },
            {
              kind: `polyline`,
              points: w(
                r.initial.nitrogen,
                r.immediate.nitrogen,
                r.final.nitrogen,
              ),
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: 3,
              strokeDasharray: i ? `7 4` : `9 5`,
            },
            {
              kind: `polyline`,
              points: w(
                r.initial.ammonia,
                r.immediate.ammonia,
                r.final.ammonia,
              ),
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: 3,
              strokeDasharray: i ? `2 4` : `3 4`,
            },
          ],
          s = n.formatMessage(
            {
              id: `learningBlock.leChateliersPrinciple.graphAria`,
              defaultMessage: `Concentration versus time after {stress}. The reaction shifts {direction} and reaches a new equilibrium. {constantChange}.`,
            },
            {
              stress: M(n, r.stress, !0),
              direction: N(n, r.direction),
              constantChange: P(n, r.stress),
            },
          );
        return (0, E.jsx)(_, {
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 4 },
            equalScale: !1,
            paddingUnits: 0,
          },
          series: o,
          legend: i
            ? void 0
            : [
                {
                  label: `H₂`,
                  stroke: `var(--learning-block-color-primary)`,
                  strokeWidth: 3,
                },
                {
                  label: `N₂`,
                  stroke: `var(--learning-block-color-secondary)`,
                  strokeWidth: 3,
                  strokeDasharray: `9 5`,
                },
                {
                  label: `NH₃`,
                  stroke: `var(--learning-block-color-companion)`,
                  strokeWidth: 3,
                  strokeDasharray: `3 4`,
                },
              ],
          segments: i
            ? []
            : [
                {
                  from: { x: 4, y: 1.9 },
                  to: { x: 4, y: 1.9 },
                  stroke: `transparent`,
                  strokeWidth: 0,
                  label: n.formatMessage({
                    id: `learningBlock.leChateliersPrinciple.stressMarkerCompact`,
                    defaultMessage: `stress`,
                  }),
                  labelPlacement: `right`,
                  labelOffsetPx: 6,
                  labelStyle: `background_text`,
                },
              ],
          xAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.leChateliersPrinciple.timeAxis`,
                defaultMessage: `Time`,
              }),
          yAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.leChateliersPrinciple.concentrationAxis`,
                defaultMessage: `Concentration`,
              }),
          showCoordinateTooltip: !1,
          presentationMode: t,
          ariaLabel: s,
        });
      }),
      (I = ({ values: e, setValues: t }) => {
        let n = a(),
          r = f(
            k.map((e, t) => ({
              value: t,
              label: n.formatMessage(D[e]),
              ariaLabel: n.formatMessage(O[e]),
            })),
          );
        return (0, E.jsx)(l, {
          children: (0, E.jsx)(h, {
            inputs: [
              p(`stress`, { min: 0, max: 7, step: 1 }, e, t, {
                value: b(e.stress),
                options: r,
                variable: n.formatMessage({
                  id: `learningBlock.leChateliersPrinciple.stress`,
                  defaultMessage: `Stress`,
                }),
                variableBold: !0,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.leChateliersPrinciple.stressAria`,
                  defaultMessage: `Select the equilibrium stress`,
                }),
                ariaValueText: M(n, b(e.stress), !0),
              }),
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        let { stress: t, direction: n } = C(e.stress),
          i = k[t],
          a =
            t === 6
              ? A.reverseHotter
              : t === 7
                ? A.forwardCooler
                : n === `forward`
                  ? A.forwardFixed
                  : A.reverseFixed;
        return (0, E.jsxs)(u, {
          children: [
            (0, E.jsx)(c, {
              variant: `title`,
              children: (0, E.jsx)(r, { ...a }),
            }),
            (0, E.jsx)(c, { children: (0, E.jsx)(r, { ...j[i] }) }),
          ],
        });
      }));
  }))();
}
R();
export { L as Caption, I as Controls, F as Visualization };
//# sourceMappingURL=visualization-46ac9e324fe3.js.map
