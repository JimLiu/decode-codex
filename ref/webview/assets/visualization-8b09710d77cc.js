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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as g,
  n as _,
  o as v,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as y, t as b } from "./escape-latex-text-77b4ee5f398b.js";
import { n as x, t as S } from "./type-cbd0267ff3a9.js";
var C, w, T;
function E() {
  return (E = e(() => {
    (S(),
      (C = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return Math.min(Math.max(n, t.min), t.max);
      }),
      (w = (e) => ({
        solution1VolumeLiters: C(
          e.solution1VolumeLiters,
          x.parameters.solution1VolumeLiters,
        ),
        solution1ConcentrationMolesPerLiter: C(
          e.solution1ConcentrationMolesPerLiter,
          x.parameters.solution1ConcentrationMolesPerLiter,
        ),
        solution2VolumeLiters: C(
          e.solution2VolumeLiters,
          x.parameters.solution2VolumeLiters,
        ),
        solution2ConcentrationMolesPerLiter: C(
          e.solution2ConcentrationMolesPerLiter,
          x.parameters.solution2ConcentrationMolesPerLiter,
        ),
      })),
      (T = (e) => {
        let t = w(e),
          n = t.solution1ConcentrationMolesPerLiter * t.solution1VolumeLiters,
          r = t.solution2ConcentrationMolesPerLiter * t.solution2VolumeLiters,
          i = t.solution1VolumeLiters + t.solution2VolumeLiters,
          a = n + r;
        return {
          ...t,
          solute1: n,
          solute2: r,
          totalVolume: i,
          totalSolute: a,
          mixedConcentration: a / i,
        };
      }));
  }))();
}
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (y(),
      s(),
      (D = i()),
      n(),
      _(),
      c(),
      f(),
      m(),
      E(),
      S(),
      (O = a()),
      (k = { baseMin: 0.25, baseMax: 2, step: 0.05 }),
      (A = { baseMin: 0, baseMax: 3, step: 0.1 }),
      (j = x.parameters.solution1VolumeLiters),
      (M = x.parameters.solution1ConcentrationMolesPerLiter),
      (N = x.parameters.solution2VolumeLiters),
      (P = x.parameters.solution2ConcentrationMolesPerLiter),
      (F = { width: 480, height: 368 }),
      (I = { width: 80, height: 120 }),
      (L = {
        sceneTop: 112,
        thumbnailSceneTop: 120,
        source1X: 40,
        plusX: 144,
        source2X: 168,
        arrowStartX: 280,
        arrowEndX: 328,
        mixtureX: 360,
        flowCenterOffset: 64,
        guideY: 280,
        guideLabelY: 304,
        guideStartX: 80,
        guideEndX: 400,
      }),
      (R = `color-mix(in srgb, var(--text-primary) 34%, transparent)`),
      (z = `color-mix(in srgb, var(--text-primary) 5%, transparent)`),
      (B = `color-mix(in srgb, var(--text-primary) 18%, transparent)`),
      (V = `var(--text-secondary)`),
      (H = `var(--learning-block-accent)`),
      (U = (e, t, n) => Math.min(Math.max(e, t), n)),
      (W = (e) => {
        let t = Math.sin(e * 12.9898) * 43758.5453;
        return t - Math.floor(t);
      }),
      (G = ({
        id: e,
        x: t,
        y: n,
        width: r,
        height: i,
        volumeRatio: a,
        concentrationRatio: o,
        particleCount: s,
        title: c,
        titleWidth: l,
        volumeLiters: u,
        compact: d = !1,
      }) => {
        let f = t + 8,
          p = n + i - 8,
          m = a * (i - 16),
          h = p - m,
          g = Math.max(12, r / 2 - 8),
          _ = `M ${t + 4} ${n + 4} L ${t + 8} ${n + i - 12} Q ${t + 8} ${n + i} ${t + r / 2} ${n + i} Q ${t + r - 8} ${n + i} ${t + r - 8} ${n + i - 12} L ${t + r - 4} ${n + 4} Z`,
          v = `M ${t + 7} ${n + 7} L ${t + 11} ${n + i - 11} Q ${t + 12} ${n + i - 2} ${t + r / 2} ${n + i - 2} Q ${t + r - 12} ${n + i - 2} ${t + r - 11} ${n + i - 11} L ${t + r - 7} ${n + 7} Z`,
          y = Array.from({ length: s }, (e, t) => {
            let n = 0.08 + W(t * 19 + 3) * 0.84,
              i = 0.08 + W(t * 29 + 11) * 0.82;
            return { x: f + n * (r - 16), y: h + 4 + i * Math.max(m - 8, 8) };
          });
        return (0, O.jsxs)(`g`, {
          "data-beaker-id": e,
          "data-particle-count": s,
          "data-liquid-height": m,
          "data-volume-liters": u,
          "data-volume-ratio": a,
          children: [
            d
              ? null
              : (0, O.jsx)(`foreignObject`, {
                  x: t + r / 2 - l / 2,
                  y: n - 64,
                  width: l,
                  height: `48`,
                  overflow: `visible`,
                  children: (0, O.jsx)(`div`, {
                    "data-beaker-title": e,
                    dir: `auto`,
                    className: `text-token-text-secondary text-xs font-semibold`,
                    style: {
                      alignItems: `flex-end`,
                      display: `flex`,
                      height: `100%`,
                      justifyContent: `center`,
                      overflowWrap: `anywhere`,
                      textAlign: `center`,
                      wordBreak: `normal`,
                    },
                    children: c,
                  }),
                }),
            (0, O.jsx)(`path`, { d: _, fill: R }),
            (0, O.jsx)(`path`, { d: v, fill: `var(--bg-primary)` }),
            (0, O.jsxs)(`g`, {
              clipPath: `url(#${e})`,
              children: [
                (0, O.jsx)(`rect`, {
                  x: f,
                  y: h,
                  width: r - 16,
                  height: m + 4,
                  fill: H,
                  opacity: 0.14 + o * 0.28,
                }),
                (0, O.jsx)(`ellipse`, {
                  cx: t + r / 2,
                  cy: h,
                  rx: g,
                  ry: `6`,
                  fill: H,
                  opacity: 0.22 + o * 0.34,
                }),
                y.map((t, n) =>
                  (0, O.jsx)(
                    `circle`,
                    { cx: t.x, cy: t.y, r: 2, fill: H, opacity: `0.82` },
                    `${e}-solute-${n}`,
                  ),
                ),
              ],
            }),
            (0, O.jsx)(`path`, { d: v, fill: z }),
            (0, O.jsx)(`ellipse`, {
              cx: t + r / 2,
              cy: n + 4,
              rx: r / 2 - 4,
              ry: `6`,
              fill: R,
            }),
            (0, O.jsx)(`ellipse`, {
              cx: t + r / 2,
              cy: n + 4,
              rx: r / 2 - 7,
              ry: `3.5`,
              fill: `var(--bg-primary)`,
            }),
          ],
        });
      }),
      (K = ({ values: e, valuesVersion: n, setValues: r }) => {
        "use forget";
        let i = g({
            allowed: j,
            control: k,
            onChange: (t) =>
              r(
                { ...e, solution1VolumeLiters: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.solution1VolumeLiters,
            valuesVersion: n,
          }),
          a = g({
            allowed: M,
            control: A,
            onChange: (t) =>
              r(
                { ...e, solution1ConcentrationMolesPerLiter: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.solution1ConcentrationMolesPerLiter,
            valuesVersion: n,
          }),
          s = g({
            allowed: N,
            control: k,
            onChange: (t) =>
              r(
                { ...e, solution2VolumeLiters: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.solution2VolumeLiters,
            valuesVersion: n,
          }),
          c = g({
            allowed: P,
            control: A,
            onChange: (t) =>
              r(
                { ...e, solution2ConcentrationMolesPerLiter: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.solution2ConcentrationMolesPerLiter,
            valuesVersion: n,
          });
        return (0, O.jsx)(u, {
          screenReaderContent: (0, O.jsx)(t, {
            id: `learningBlock.mixingSolutions.controlsDescription`,
            defaultMessage: `Adjust each solution's volume and concentration. For solutions containing the same solute, with additive volumes and no reaction, the solute amounts and volumes add. Dividing the mixed solute amount by the mixed volume gives the mixed concentration.`,
          }),
          children: (0, O.jsx)(p, {
            inputs: [
              { variable: `V_1`, unit: `L`, ...i.inputSelectorProps },
              { variable: `C_1`, unit: `mol/L`, ...a.inputSelectorProps },
              { variable: `V_2`, unit: `L`, ...s.inputSelectorProps },
              { variable: `C_2`, unit: `mol/L`, ...c.inputSelectorProps },
            ],
          }),
        });
      }),
      (q = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = (e) => {
            if (Math.abs(e) < 1e4)
              return b(
                t.formatNumber(e, {
                  maximumFractionDigits: 2,
                  useGrouping: !1,
                }),
              );
            let [n, r] = e.toExponential(2).split(`e`);
            return (
              b(t.formatNumber(Number(n), { maximumFractionDigits: 2 })) +
              `\\times 10^{` +
              Number(r) +
              `}`
            );
          },
          i = T(e),
          a = `C_{\\mathrm{mix}}=\\frac{n_{\\mathrm{mix}}}{V_{\\mathrm{mix}}}=\\frac{${n(i.totalSolute)}\\,\\mathrm{mol}}{${n(i.totalVolume)}\\,\\mathrm{L}}=${n(i.mixedConcentration)}\\,\\mathrm{mol/L}`;
        return (0, O.jsx)(d, {
          children: (0, O.jsx)(l, { content: a, format: `katex` }),
        });
      }),
      (J = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, D.useId)().replace(/:/g, ``),
          a = t === `thumbnail`,
          o = a ? L.thumbnailSceneTop : L.sceneTop,
          s = o + L.flowCenterOffset,
          c = v({ allowed: j, control: k, value: e.solution1VolumeLiters }),
          l = v({
            allowed: M,
            control: A,
            value: e.solution1ConcentrationMolesPerLiter,
          }),
          u = v({ allowed: N, control: k, value: e.solution2VolumeLiters }),
          d = v({
            allowed: P,
            control: A,
            value: e.solution2ConcentrationMolesPerLiter,
          }),
          f = T({
            solution1VolumeLiters: c.safeValue,
            solution1ConcentrationMolesPerLiter: l.safeValue,
            solution2VolumeLiters: u.safeValue,
            solution2ConcentrationMolesPerLiter: d.safeValue,
          }),
          p = Math.max(
            l.bounds.max,
            d.bounds.max,
            f.solution1ConcentrationMolesPerLiter,
            f.solution2ConcentrationMolesPerLiter,
            0.1,
          ),
          m = c.bounds.max + u.bounds.max,
          g = U(f.solution1VolumeLiters / m, 0, 1),
          _ = U(f.solution2VolumeLiters / m, 0, 1),
          y = U(f.totalVolume / m, 0, 1),
          b = U(f.solution1ConcentrationMolesPerLiter / p, 0, 1),
          x = U(f.solution2ConcentrationMolesPerLiter / p, 0, 1),
          S = U(f.mixedConcentration / p, 0, 1),
          C = a ? 12 : 28,
          w = a ? 2 : 4,
          E = f.totalSolute <= 2 ** -52 ? 0 : Math.round(w + S * (C - w)),
          R = E === 0 ? 0 : Math.round(E * (f.solute1 / f.totalSolute)),
          z = E - R,
          W = Math.min(
            f.solution1ConcentrationMolesPerLiter,
            f.solution2ConcentrationMolesPerLiter,
          ),
          K = Math.max(
            f.solution1ConcentrationMolesPerLiter,
            f.solution2ConcentrationMolesPerLiter,
          ),
          q = Math.abs(K - W) <= 2 ** -52,
          J = n.formatMessage(
            {
              id: `learningBlock.mixingSolutions.visualizationDescription`,
              defaultMessage: `Mixing solutions diagram. Solution 1 has {volume1Value} {solution1VolumeLiters, plural, one {liter} other {liters}} at {concentration1Value} {solution1ConcentrationMolesPerLiter, plural, one {mole} other {moles}} per liter. Solution 2 has {volume2Value} {solution2VolumeLiters, plural, one {liter} other {liters}} at {concentration2Value} {solution2ConcentrationMolesPerLiter, plural, one {mole} other {moles}} per liter. Assuming the solutions contain the same solute, volumes are additive, and no reaction occurs, the mixed solution has {totalVolumeValue} {totalVolume, plural, one {liter} other {liters}}, {totalSoluteValue} {totalSolute, plural, one {mole} other {moles}} of solute, and concentration {mixedConcentrationValue} {mixedConcentration, plural, one {mole} other {moles}} per liter. Liquid height, tint, and solute dots are qualitative visual cues; the equations give the exact values.`,
            },
            {
              solution1VolumeLiters: f.solution1VolumeLiters,
              volume1Value: n.formatNumber(f.solution1VolumeLiters, {
                maximumFractionDigits: 2,
              }),
              solution1ConcentrationMolesPerLiter:
                f.solution1ConcentrationMolesPerLiter,
              concentration1Value: n.formatNumber(
                f.solution1ConcentrationMolesPerLiter,
                { maximumFractionDigits: 2 },
              ),
              solution2VolumeLiters: f.solution2VolumeLiters,
              volume2Value: n.formatNumber(f.solution2VolumeLiters, {
                maximumFractionDigits: 2,
              }),
              solution2ConcentrationMolesPerLiter:
                f.solution2ConcentrationMolesPerLiter,
              concentration2Value: n.formatNumber(
                f.solution2ConcentrationMolesPerLiter,
                { maximumFractionDigits: 2 },
              ),
              totalVolume: f.totalVolume,
              totalVolumeValue: n.formatNumber(f.totalVolume, {
                maximumFractionDigits: 2,
              }),
              totalSolute: f.totalSolute,
              totalSoluteValue: n.formatNumber(f.totalSolute, {
                maximumFractionDigits: 2,
              }),
              mixedConcentration: f.mixedConcentration,
              mixedConcentrationValue: n.formatNumber(f.mixedConcentration, {
                maximumFractionDigits: 2,
              }),
            },
          ),
          Y = n.formatMessage({
            id: `learningBlock.mixingSolutions.solution1`,
            defaultMessage: `Solution 1`,
          }),
          X = n.formatMessage({
            id: `learningBlock.mixingSolutions.solution2`,
            defaultMessage: `Solution 2`,
          }),
          Z = n.formatMessage({
            id: `learningBlock.mixingSolutions.mixture`,
            defaultMessage: `Mixed solution`,
          });
        return (0, O.jsx)(`div`, {
          role: `img`,
          "aria-label": J,
          className: `grid h-full w-full place-items-center`,
          children: (0, O.jsxs)(`svg`, {
            "aria-hidden": !0,
            className: a
              ? `h-full max-h-[96px] w-full max-w-[144px]`
              : `h-full max-h-[368px] w-full max-w-[480px]`,
            viewBox: `0 0 ${F.width} ${F.height}`,
            preserveAspectRatio: `xMidYMid meet`,
            children: [
              (0, O.jsx)(`defs`, {
                children: [
                  { clipId: `${i}-beaker-1`, x: L.source1X, y: o, ...I },
                  { clipId: `${i}-beaker-2`, x: L.source2X, y: o, ...I },
                  { clipId: `${i}-beaker-mix`, x: L.mixtureX, y: o, ...I },
                ].map(({ clipId: e, x: t, y: n, width: r, height: i }) =>
                  (0, O.jsx)(
                    `clipPath`,
                    {
                      id: e,
                      children: (0, O.jsx)(`path`, {
                        d: `M ${t + 7} ${n + 7} L ${t + 11} ${n + i - 11} Q ${t + 12} ${n + i - 2} ${t + r / 2} ${n + i - 2} Q ${t + r - 12} ${n + i - 2} ${t + r - 11} ${n + i - 11} L ${t + r - 7} ${n + 7} Z`,
                      }),
                    },
                    e,
                  ),
                ),
              }),
              (0, O.jsx)(G, {
                id: `${i}-beaker-1`,
                x: L.source1X,
                y: o,
                ...I,
                volumeRatio: g,
                concentrationRatio: b,
                particleCount: R,
                title: Y,
                titleWidth: 90,
                volumeLiters: f.solution1VolumeLiters,
                compact: a,
              }),
              (0, O.jsx)(h, {
                from: { x: L.plusX - 8, y: s },
                to: { x: L.plusX + 8, y: s },
                variant: `solidNeutral`,
                color: a ? H : V,
                strokeWidth: a ? 4 : 2,
              }),
              (0, O.jsx)(h, {
                from: { x: L.plusX, y: s - 8 },
                to: { x: L.plusX, y: s + 8 },
                variant: `solidNeutral`,
                color: a ? H : V,
                strokeWidth: a ? 4 : 2,
              }),
              (0, O.jsx)(G, {
                id: `${i}-beaker-2`,
                x: L.source2X,
                y: o,
                ...I,
                volumeRatio: _,
                concentrationRatio: x,
                particleCount: z,
                title: X,
                titleWidth: 90,
                volumeLiters: f.solution2VolumeLiters,
                compact: a,
              }),
              (0, O.jsx)(h, {
                from: { x: L.arrowStartX, y: s },
                to: { x: L.arrowEndX, y: s },
                variant: `roundedArrowAccent`,
                strokeWidth: 4,
                arrowHeadLength: 12,
                arrowHeadHalfWidth: 8,
              }),
              (0, O.jsx)(G, {
                id: `${i}-beaker-mix`,
                x: L.mixtureX,
                y: o,
                ...I,
                volumeRatio: y,
                concentrationRatio: S,
                particleCount: E,
                title: Z,
                titleWidth: 90,
                volumeLiters: f.totalVolume,
                compact: a,
              }),
              a
                ? null
                : (0, O.jsxs)(O.Fragment, {
                    children: [
                      (0, O.jsx)(h, {
                        from: { x: L.guideStartX, y: L.guideY },
                        to: { x: L.guideEndX, y: L.guideY },
                        variant: `solidNeutral`,
                        color: B,
                        strokeWidth: 3,
                      }),
                      q
                        ? (0, O.jsxs)(`g`, {
                            children: [
                              (0, O.jsx)(`circle`, {
                                cx: F.width / 2,
                                cy: L.guideY,
                                r: `5`,
                                fill: H,
                              }),
                              (0, O.jsx)(`text`, {
                                x: F.width / 2,
                                y: L.guideLabelY,
                                fill: H,
                                className: `text-xs font-semibold`,
                                textAnchor: `middle`,
                                children: `C₁ = Cₘᵢₓ = C₂`,
                              }),
                            ],
                          })
                        : [
                            {
                              concentration:
                                f.solution1ConcentrationMolesPerLiter,
                              label: `C₁`,
                              isMixture: !1,
                            },
                            {
                              concentration:
                                f.solution2ConcentrationMolesPerLiter,
                              label: `C₂`,
                              isMixture: !1,
                            },
                            {
                              concentration: f.mixedConcentration,
                              label: `Cₘᵢₓ`,
                              isMixture: !0,
                            },
                          ].map(
                            ({ concentration: e, label: t, isMixture: n }) => {
                              let r = K - W,
                                i = (e - W) / r,
                                a =
                                  L.guideStartX +
                                  i * (L.guideEndX - L.guideStartX);
                              return (0, O.jsxs)(
                                `g`,
                                {
                                  children: [
                                    (0, O.jsx)(`circle`, {
                                      cx: a,
                                      cy: L.guideY,
                                      r: n ? 5 : 3.5,
                                      fill: n ? H : V,
                                    }),
                                    (0, O.jsx)(`text`, {
                                      x: a,
                                      y: n ? L.guideY - 12 : L.guideLabelY,
                                      fill: n ? H : V,
                                      className: n
                                        ? `text-xs font-semibold`
                                        : `text-xs`,
                                      textAnchor: `middle`,
                                      children: t,
                                    }),
                                  ],
                                },
                                `${t}-${e}`,
                              );
                            },
                          ),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
Y();
export {
  q as MixingSolutionsCaption,
  K as MixingSolutionsControls,
  J as MixingSolutionsVisualization,
};
//# sourceMappingURL=visualization-8b09710d77cc.js.map
