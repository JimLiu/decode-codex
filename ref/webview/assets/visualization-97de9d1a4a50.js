import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { n as u, t as d } from "./learning-block-katex-c3eca68090f3.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { n as m, r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
var y, b;
function x() {
  return (x = e(() => {
    ((y = (e) => ({
      example:
        e.example === `reverse-and-scale`
          ? `reverse-and-scale`
          : `carbon-to-carbon-dioxide`,
      step: Number.isFinite(e.step)
        ? Math.min(3, Math.max(0, Math.round(e.step)))
        : 3,
    })),
      (b = (e) =>
        e === `reverse-and-scale`
          ? {
              reactants: `2\\,\\mathrm{C(s)}+2\\,\\mathrm{O_2(g)}`,
              intermediate: `2\\,\\mathrm{CO_2(g)}`,
              products: `2\\,\\mathrm{CO(g)}+\\mathrm{O_2(g)}`,
              suppliedOne: `\\mathrm{C(s)}+\\mathrm{O_2(g)}\\rightarrow\\mathrm{CO_2(g)}`,
              suppliedTwo: `2\\,\\mathrm{CO(g)}+\\mathrm{O_2(g)}\\rightarrow2\\,\\mathrm{CO_2(g)}`,
              suppliedDeltaOne: -394,
              suppliedDeltaTwo: -566,
              direct: `2\\,\\mathrm{C(s)}+2\\,\\mathrm{O_2(g)}\\rightarrow2\\,\\mathrm{CO(g)}+\\mathrm{O_2(g)}`,
              stepOne: `2\\,\\mathrm{C(s)}+2\\,\\mathrm{O_2(g)}\\rightarrow2\\,\\mathrm{CO_2(g)}`,
              stepTwo: `2\\,\\mathrm{CO_2(g)}\\rightarrow2\\,\\mathrm{CO(g)}+\\mathrm{O_2(g)}`,
              sumStepOne: `2\\,\\mathrm{C(s)}+\\mathrm{O_2(g)}+\\cancel{\\mathrm{O_2(g)}}\\rightarrow\\cancel{2\\,\\mathrm{CO_2(g)}}`,
              sumStepTwo: `\\cancel{2\\,\\mathrm{CO_2(g)}}\\rightarrow2\\,\\mathrm{CO(g)}+\\cancel{\\mathrm{O_2(g)}}`,
              overall: `2\\,\\mathrm{C(s)}+\\mathrm{O_2(g)}\\rightarrow2\\,\\mathrm{CO(g)}`,
              deltaOne: -788,
              deltaTwo: 566,
              total: -222,
              levels: [0, -788, -222],
            }
          : {
              reactants: `\\mathrm{C(s)}+\\mathrm{O_2(g)}`,
              intermediate: `\\mathrm{CO(g)}+\\tfrac12\\,\\mathrm{O_2(g)}`,
              products: `\\mathrm{CO_2(g)}`,
              suppliedDeltaOne: -111,
              suppliedDeltaTwo: -283,
              direct: `\\mathrm{C(s)}+\\mathrm{O_2(g)}\\rightarrow\\mathrm{CO_2(g)}`,
              stepOne: `\\mathrm{C(s)}+\\tfrac12\\,\\mathrm{O_2(g)}\\rightarrow\\mathrm{CO(g)}`,
              stepTwo: `\\mathrm{CO(g)}+\\tfrac12\\,\\mathrm{O_2(g)}\\rightarrow\\mathrm{CO_2(g)}`,
              sumStepOne: `\\mathrm{C(s)}+\\tfrac12\\,\\mathrm{O_2(g)}\\rightarrow\\cancel{\\mathrm{CO(g)}}`,
              sumStepTwo: `\\cancel{\\mathrm{CO(g)}}+\\tfrac12\\,\\mathrm{O_2(g)}\\rightarrow\\mathrm{CO_2(g)}`,
              overall: `\\mathrm{C(s)}+\\mathrm{O_2(g)}\\rightarrow\\mathrm{CO_2(g)}`,
              deltaOne: -111,
              deltaTwo: -283,
              total: -394,
              levels: [0, -111, -394],
            }));
  }))();
}
var S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    ((S = i()),
      n(),
      o(),
      f(),
      h(),
      u(),
      _(),
      x(),
      (C = a()),
      (w = t({
        carbon: {
          id: `learningBlock.hessLaw.example.carbon`,
          defaultMessage: `Carbon to CO₂`,
        },
        reverseScale: {
          id: `learningBlock.hessLaw.example.reverseScale`,
          defaultMessage: `Reverse & scale`,
        },
        exampleLabel: {
          id: `learningBlock.hessLaw.control.example`,
          defaultMessage: `Example`,
        },
        routeLabel: {
          id: `learningBlock.hessLaw.control.route`,
          defaultMessage: `Route walkthrough`,
        },
        direct: {
          id: `learningBlock.hessLaw.stage.direct`,
          defaultMessage: `Direct route`,
        },
        first: {
          id: `learningBlock.hessLaw.stage.first`,
          defaultMessage: `First step`,
        },
        complete: {
          id: `learningBlock.hessLaw.stage.complete`,
          defaultMessage: `Complete route`,
        },
        sum: {
          id: `learningBlock.hessLaw.stage.sum`,
          defaultMessage: `Sum & cancel`,
        },
        directCaption: {
          id: `learningBlock.hessLaw.caption.direct`,
          defaultMessage: `The equation matches the two endpoint levels.`,
        },
        firstCarbonCaption: {
          id: `learningBlock.hessLaw.caption.firstCarbon`,
          defaultMessage: `The first signed step reaches the intermediate level.`,
        },
        firstTransformCaption: {
          id: `learningBlock.hessLaw.caption.firstTransform`,
          defaultMessage: `Doubling the equation doubles its coefficients and enthalpy.`,
        },
        completeCarbonCaption: {
          id: `learningBlock.hessLaw.caption.completeCarbon`,
          defaultMessage: `Both signed steps reach the same product level.`,
        },
        completeTransformCaption: {
          id: `learningBlock.hessLaw.caption.completeTransform`,
          defaultMessage: `Reversing the second equation flips its enthalpy sign.`,
        },
        sumCarbonCaption: {
          id: `learningBlock.hessLaw.caption.sumCarbon`,
          defaultMessage: `CO(g) cancels; both routes agree.`,
        },
        sumTransformCaption: {
          id: `learningBlock.hessLaw.caption.sumTransform`,
          defaultMessage: `CO₂(g) and the shared O₂(g) cancel; both routes agree.`,
        },
        carbonStates: {
          id: `learningBlock.hessLaw.visual.states.carbon`,
          defaultMessage: `Reactants are carbon solid and oxygen gas; the intermediate is carbon monoxide gas and one-half oxygen gas; the product is carbon dioxide gas.`,
        },
        transformStates: {
          id: `learningBlock.hessLaw.visual.states.transform`,
          defaultMessage: `Reactants are two carbon solid and two oxygen gas; the intermediate is two carbon dioxide gas; products are two carbon monoxide gas and oxygen gas.`,
        },
        ariaDirect: {
          id: `learningBlock.hessLaw.visual.ariaDirect`,
          defaultMessage: `Enthalpy-level diagram. {states} Direct change {totalCount, plural, one {{total} kilojoule per mole} other {{total} kilojoules per mole}}. Current view: {stage}.`,
        },
        ariaFirst: {
          id: `learningBlock.hessLaw.visual.ariaFirst`,
          defaultMessage: `Enthalpy-level diagram. {states} Direct change {totalCount, plural, one {{total} kilojoule per mole} other {{total} kilojoules per mole}}; step one {oneCount, plural, one {{one} kilojoule per mole} other {{one} kilojoules per mole}}. Current view: {stage}.`,
        },
        ariaComplete: {
          id: `learningBlock.hessLaw.visual.ariaComplete`,
          defaultMessage: `Enthalpy-level diagram. {states} Direct change {totalCount, plural, one {{total} kilojoule per mole} other {{total} kilojoules per mole}}. Step one {oneCount, plural, one {{one} kilojoule per mole} other {{one} kilojoules per mole}}; step two {twoCount, plural, one {{two} kilojoule per mole} other {{two} kilojoules per mole}}. Current view: {stage}.`,
        },
      })),
      (T = (e) => [w.direct, w.first, w.complete, w.sum][e] ?? w.sum),
      (E = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 0,
          signDisplay: `exceptZero`,
        })),
      (D = (e, t, n) => `${t}=${E(e, n)}\\,\\mathrm{kJ\\,mol^{-1}}`),
      (O = (e, t, n, r) =>
        r === 0
          ? [t.direct, D(e, `\\Delta H`, t.total)]
          : r === 1
            ? n === `reverse-and-scale`
              ? [
                  `2\\,[${t.suppliedOne}]`,
                  t.stepOne,
                  `\\Delta H_1=2(${E(e, t.suppliedDeltaOne)})=${E(e, t.deltaOne)}\\,\\mathrm{kJ\\,mol^{-1}}`,
                ]
              : [t.stepOne, D(e, `\\Delta H_1`, t.deltaOne)]
            : r === 2
              ? n === `reverse-and-scale`
                ? [
                    t.stepOne,
                    `\\Delta H_1=2(${E(e, t.suppliedDeltaOne)})=${E(e, t.deltaOne)}\\,\\mathrm{kJ\\,mol^{-1}}`,
                    t.stepTwo,
                    `\\Delta H_2=-(${E(e, t.suppliedDeltaTwo)})=${E(e, t.deltaTwo)}\\,\\mathrm{kJ\\,mol^{-1}}`,
                  ]
                : [
                    `${t.stepOne}\\quad \\Delta H_1=${E(e, t.deltaOne)}`,
                    `${t.stepTwo}\\quad \\Delta H_2=${E(e, t.deltaTwo)}`,
                  ]
              : [
                  t.sumStepOne,
                  t.sumStepTwo,
                  t.overall,
                  `\\Delta H=${E(e, t.deltaOne)}${E(e, t.deltaTwo)}=${E(e, t.total)}\\,\\mathrm{kJ\\,mol^{-1}}`,
                ]),
      (k = ({
        directLabel: e,
        endY: t,
        firstLabel: n,
        isThumbnail: r,
        middleY: i,
        secondLabel: a,
        showFirst: o,
        showSecond: s,
        startY: c,
        wide: l = !1,
      }) => {
        let u = l ? 26 : 14,
          d = l ? 68 : 38,
          f = l ? 682 : 340,
          p = l ? 352 : 174,
          m = l ? 182 : 108,
          h = l ? 514 : 232,
          g = r ? 82 : 184,
          _ = r ? 3 : 5;
        return (0, C.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `absolute inset-0 h-full w-full`,
          preserveAspectRatio: `none`,
          viewBox: `0 0 ${l ? 720 : 360} ${g}`,
          children: [
            (0, C.jsx)(v, {
              color: `var(--text-tertiary)`,
              from: { x: u, y: r ? 78 : 160 },
              to: { x: u, y: r ? 4 : 8 },
              variant: `roundedArrowAccent`,
            }),
            (0, C.jsx)(v, {
              color: `var(--learning-block-color-primary)`,
              from: { x: d, y: c },
              strokeWidth: r ? 3 : 2,
              to: { x: f, y: c },
            }),
            (0, C.jsx)(v, {
              color: `var(--learning-block-color-companion)`,
              from: { x: p, y: i },
              opacity: o ? 1 : 0.38,
              strokeWidth: r ? 3 : 2,
              to: { x: f, y: i },
            }),
            (0, C.jsx)(v, {
              color: `var(--learning-block-color-primary)`,
              from: { x: d, y: t },
              strokeWidth: r ? 3 : 2,
              to: { x: f, y: t },
            }),
            (0, C.jsx)(v, {
              color: `var(--learning-block-accent)`,
              from: { x: m, y: c + _ * Math.sign(t - c) },
              label: e,
              labelClampBounds: {
                bottom: g - 8,
                left: 12,
                right: l ? 700 : 348,
                top: 10,
              },
              labelPlacement: `left`,
              to: { x: m, y: t - _ * Math.sign(t - c) },
              variant: `roundedArrowAccent`,
            }),
            o
              ? (0, C.jsx)(v, {
                  color: `var(--learning-block-color-secondary)`,
                  from: { x: h, y: c + _ * Math.sign(i - c) },
                  label: n,
                  labelClampBounds: {
                    bottom: g - 8,
                    left: 12,
                    right: l ? 700 : 348,
                    top: 10,
                  },
                  labelPlacement: `left`,
                  to: { x: h, y: i - _ * Math.sign(i - c) },
                  variant: `roundedArrowAccent`,
                })
              : null,
            s
              ? (0, C.jsx)(v, {
                  color: `var(--learning-block-color-secondary)`,
                  from: { x: h, y: i + _ * Math.sign(t - i) },
                  label: a,
                  labelClampBounds: {
                    bottom: g - 8,
                    left: 12,
                    right: l ? 700 : 348,
                    top: 10,
                  },
                  labelPlacement: `left`,
                  to: { x: h, y: t - _ * Math.sign(t - i) },
                  variant: `roundedArrowAccent`,
                })
              : null,
          ],
        });
      }),
      (A = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = y(e),
          a = b(i.example),
          o = t === `thumbnail`,
          s = (0, S.useRef)(null),
          [c, l] = (0, S.useState)(!1);
        (0, S.useEffect)(() => {
          let e = s.current;
          if (o || !e || typeof ResizeObserver > `u`) return;
          let t = () => l(e.clientWidth >= 560);
          t();
          let n = new ResizeObserver(t);
          return (n.observe(e), () => n.disconnect());
        }, [o]);
        let u = Math.min(...a.levels),
          f = Math.max(...a.levels),
          [p, m, h] = a.levels.map(
            (e) => (o ? 10 : 18) + ((f - e) / (f - u)) * (o ? 62 : 142),
          ),
          g = i.step >= 1,
          _ = i.step >= 2,
          v = o
            ? {}
            : {
                directLabel: `ΔH = ${E(n, a.total)}`,
                firstLabel: `ΔH₁ = ${E(n, a.deltaOne)}`,
                secondLabel: `ΔH₂ = ${E(n, a.deltaTwo)}`,
              },
          x =
            i.step === 0
              ? w.ariaDirect
              : i.step === 1
                ? w.ariaFirst
                : w.ariaComplete,
          D = n.formatMessage(x, {
            totalCount: a.total,
            oneCount: a.deltaOne,
            twoCount: a.deltaTwo,
            states: n.formatMessage(
              i.example === `reverse-and-scale`
                ? w.transformStates
                : w.carbonStates,
            ),
            total: E(n, a.total),
            one: E(n, a.deltaOne),
            two: E(n, a.deltaTwo),
            stage: n.formatMessage(T(i.step)),
          });
        return (0, C.jsx)(`div`, {
          className: `text-token-text-primary mx-auto flex w-full items-center justify-center ${o ? `h-full` : `px-2 pb-4`}`,
          "data-learning-block-time-loop": o ? void 0 : ``,
          children: (0, C.jsxs)(`div`, {
            "aria-label": D,
            className: `relative w-full`,
            ref: s,
            role: `img`,
            style: { height: o ? `82px` : `184px` },
            children: [
              (0, C.jsx)(k, {
                ...v,
                endY: h,
                isThumbnail: o,
                middleY: m,
                showFirst: g,
                showSecond: _,
                startY: p,
                wide: c,
              }),
              o
                ? null
                : (0, C.jsxs)(C.Fragment, {
                    children: [
                      (0, C.jsx)(`span`, {
                        className: `text-token-text-secondary absolute top-0 left-0 text-xs font-semibold`,
                        children: `H ↑`,
                      }),
                      (0, C.jsx)(`div`, {
                        className: `absolute left-[17%] max-w-[73%] -translate-y-full text-xs font-semibold`,
                        style: { top: `${p}px` },
                        children: (0, C.jsx)(d, { latex: a.reactants }),
                      }),
                      (0, C.jsx)(`div`, {
                        className: `absolute right-1 max-w-[45%] -translate-y-full text-right text-xs font-semibold`,
                        style: { top: `${m}px` },
                        children: (0, C.jsx)(d, {
                          className: g ? void 0 : `text-token-text-secondary`,
                          latex: a.intermediate,
                        }),
                      }),
                      (0, C.jsx)(`div`, {
                        className: `absolute left-[17%] max-w-[73%] pt-1 text-xs font-semibold`,
                        style: { top: `${h}px` },
                        children: (0, C.jsx)(d, { latex: a.products }),
                      }),
                    ],
                  }),
            ],
          }),
        });
      }),
      (j = ({ values: e, setValues: t }) => {
        let n = r(),
          i = y(e),
          a = p([
            { value: 0, label: n.formatMessage(w.carbon) },
            { value: 1, label: n.formatMessage(w.reverseScale) },
          ]);
        return (0, C.jsx)(c, {
          children: (0, C.jsx)(g, {
            inputs: [
              m(`example`, { min: 0, max: 1, step: 1 }, i, t, {
                ariaLabel: n.formatMessage(w.exampleLabel),
                mapValue: (e) =>
                  e === 1 ? `reverse-and-scale` : `carbon-to-carbon-dioxide`,
                options: a,
                variable: ``,
                value: +(i.example === `reverse-and-scale`),
              }),
              m(`step`, { min: 0, max: 3, step: 1 }, i, t, {
                ariaLabel: n.formatMessage(w.routeLabel),
                ariaValueText: n.formatMessage(T(i.step)),
                showValueInput: !1,
                sliderStyle: `stepped`,
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let t = r(),
          n = y(e),
          i = b(n.example),
          a =
            n.step === 0
              ? w.directCaption
              : n.step === 1
                ? n.example === `reverse-and-scale`
                  ? w.firstTransformCaption
                  : w.firstCarbonCaption
                : n.step === 2
                  ? n.example === `reverse-and-scale`
                    ? w.completeTransformCaption
                    : w.completeCarbonCaption
                  : n.example === `reverse-and-scale`
                    ? w.sumTransformCaption
                    : w.sumCarbonCaption;
        return (0, C.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, C.jsx)(s, {
              content: `\\begin{gathered}${O(t, i, n.example, n.step).join(`\\\\`)}\\end{gathered}`,
              format: `katex`,
            }),
            (0, C.jsx)(s, {
              content: t.formatMessage(T(n.step)),
              variant: `title`,
            }),
            (0, C.jsx)(s, { content: t.formatMessage(a) }),
          ],
        });
      }));
  }))();
}
N();
export { M as Caption, j as Controls, A as Visualization };
//# sourceMappingURL=visualization-97de9d1a4a50.js.map
