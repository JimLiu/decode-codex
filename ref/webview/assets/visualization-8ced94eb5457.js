import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as h,
  c as g,
  i as _,
  l as v,
  n as y,
  o as b,
  r as x,
  s as S,
  t as C,
} from "./model-26cea635146c.js";
var w,
  T,
  E,
  D,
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
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      g(),
      (w = i()),
      (T = 384),
      (E = 240),
      (D = `var(--blue-400, #0285ff)`),
      (O = `var(--orange-400, #f97316)`),
      (k = `var(--pink-400, #e85aad)`),
      (A = `var(--purple-400, #9b51e0)`),
      (j = `var(--border-heavy, #b4b4b4)`),
      (M = `var(--red-400, #fa423e)`),
      (N = `var(--text-primary, #202123)`),
      (P = `var(--text-secondary, #5d5d5d)`),
      (F = `M 48 0 C 72 -8, 96 8, 120 0 S 168 -8, 192 0 S 240 8, 264 0 S 312 -8, 336 0`),
      (I = [72, 96, 120, 144, 168, 192, 216, 240, 264, 288, 312]),
      (L = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = x(e, t);
        return (0, w.jsxs)(u, {
          children: [
            (0, w.jsx)(c, { content: n.descriptor, variant: `title` }),
            (0, w.jsx)(c, { content: n.detail }),
          ],
        });
      }),
      (R = ({
        dataLabel: e,
        emphasized: t = !1,
        fill: n = P,
        height: r,
        label: i,
        width: a,
        x: o,
        y: s,
      }) =>
        (0, w.jsx)(`foreignObject`, {
          x: o,
          y: s,
          width: a,
          height: r,
          overflow: `visible`,
          children: (0, w.jsx)(`div`, {
            className: t ? `text-xs font-semibold` : `text-xs`,
            dir: `auto`,
            "data-i18n-label": e,
            style: {
              alignItems: `center`,
              color: n,
              display: `flex`,
              height: `100%`,
              justifyContent: `center`,
              overflowWrap: `anywhere`,
              textAlign: `center`,
              width: `100%`,
            },
            children: i,
          }),
        })),
      (z = ({ color: e = D, dash: t, transform: n }) =>
        (0, w.jsx)(`path`, {
          d: F,
          transform: n,
          fill: `none`,
          stroke: e,
          strokeWidth: 5,
          strokeLinecap: `round`,
          strokeDasharray: t,
        })),
      (B = ({ centerY: e, newBottom: t = !1, scale: n = 1 }) => {
        let r = `translate(${192 * (1 - n)} ${e - 17}) scale(${n})`,
          i = `translate(${192 * (1 - n)} ${e + 17}) scale(${n})`;
        return (0, w.jsxs)(`g`, {
          children: [
            I.map((t) =>
              (0, w.jsx)(
                m,
                {
                  from: { x: 192 * (1 - n) + t * n, y: e - 13 },
                  to: { x: 192 * (1 - n) + t * n, y: e + 13 },
                  variant: `solidNeutral`,
                  color: j,
                  strokeWidth: 2,
                  opacity: 0.72,
                },
                t,
              ),
            ),
            (0, w.jsx)(z, { transform: r }),
            (0, w.jsx)(z, {
              color: t ? O : D,
              dash: t ? `8 4` : void 0,
              transform: i,
            }),
          ],
        });
      }),
      (V = ({ color: e, label: t, width: n = 104, x: r, y: i = 284 }) =>
        (0, w.jsxs)(`g`, {
          transform: `translate(${r} ${i})`,
          children: [
            (0, w.jsx)(`circle`, { cx: 0, cy: -8, r: 4, fill: e }),
            (0, w.jsx)(R, {
              x: -n / 2,
              y: 0,
              width: n,
              height: 36,
              label: t,
              fill: N,
              dataLabel: `diagram-legend`,
            }),
          ],
        })),
      (H = ({ labels: e }) =>
        (0, w.jsxs)(`g`, {
          children: [
            (0, w.jsx)(B, { centerY: 184 }),
            (0, w.jsx)(G, { direction: `right`, x: 36, y: 224 }),
            (0, w.jsx)(G, { direction: `left`, x: 108, y: 240 }),
            (0, w.jsx)(q, { x: 192, y: 232 }),
            [296, 312, 328].map((e, t) =>
              (0, w.jsx)(
                `circle`,
                { cx: e, cy: t % 2 == 0 ? 228 : 236, r: 5, fill: O },
                e,
              ),
            ),
            (0, w.jsx)(V, { color: k, label: e.primers, x: 72 }),
            (0, w.jsx)(V, { color: A, label: e.polymerase, x: 192 }),
            (0, w.jsx)(V, { color: O, label: e.nucleotides, x: 312 }),
          ],
        })),
      (U = () =>
        (0, w.jsxs)(`g`, {
          "data-pcr-element": `heat`,
          fill: `none`,
          stroke: M,
          strokeWidth: 3,
          strokeLinecap: `round`,
          opacity: 0.72,
          children: [
            (0, w.jsx)(`path`, { d: `M 144 204 C 136 196, 152 188, 144 180` }),
            (0, w.jsx)(`path`, { d: `M 240 204 C 232 196, 248 188, 240 180` }),
          ],
        })),
      (W = () =>
        (0, w.jsxs)(`g`, {
          children: [
            (0, w.jsx)(z, { transform: `translate(0 152)` }),
            (0, w.jsx)(z, { transform: `translate(0 224)` }),
            (0, w.jsx)(U, {}),
            (0, w.jsx)(m, {
              "data-pcr-element": `strand-separation`,
              from: { x: 192, y: 184 },
              to: { x: 192, y: 162 },
              variant: `roundedArrowAccent`,
              color: M,
              opacity: 0.8,
              strokeWidth: 2,
              arrowHeadLength: 7,
              arrowHeadHalfWidth: 5,
            }),
            (0, w.jsx)(m, {
              from: { x: 192, y: 192 },
              to: { x: 192, y: 214 },
              variant: `roundedArrowAccent`,
              color: M,
              opacity: 0.8,
              strokeWidth: 2,
              arrowHeadLength: 7,
              arrowHeadHalfWidth: 5,
            }),
          ],
        })),
      (G = ({ direction: e, x: t, y: n }) => {
        let r = e === `right` ? t + 58 : t - 58;
        return (0, w.jsx)(m, {
          "data-pcr-element": `primer`,
          "data-direction": e,
          from: { x: t, y: n },
          to: { x: r, y: n },
          variant: `roundedArrowAccent`,
          color: k,
          strokeWidth: 5,
          arrowHeadLength: 7,
          arrowHeadHalfWidth: 5,
        });
      }),
      (K = ({ primerLabel: e }) =>
        (0, w.jsxs)(`g`, {
          children: [
            (0, w.jsx)(z, { transform: `translate(0 152)` }),
            (0, w.jsx)(z, { transform: `translate(0 224)` }),
            (0, w.jsx)(G, { direction: `left`, x: 312, y: 168 }),
            (0, w.jsx)(G, { direction: `right`, x: 72, y: 208 }),
            (0, w.jsxs)(`g`, {
              "data-pcr-element": `primer-bonds`,
              children: [
                [264, 280, 296].map((e) =>
                  (0, w.jsx)(
                    m,
                    {
                      from: { x: e, y: 156 },
                      to: { x: e, y: 164 },
                      variant: `solidNeutral`,
                      color: j,
                      strokeWidth: 1.5,
                    },
                    `top-${e}`,
                  ),
                ),
                [88, 104, 120].map((e) =>
                  (0, w.jsx)(
                    m,
                    {
                      from: { x: e, y: 212 },
                      to: { x: e, y: 220 },
                      variant: `solidNeutral`,
                      color: j,
                      strokeWidth: 1.5,
                    },
                    `bottom-${e}`,
                  ),
                ),
              ],
            }),
            (0, w.jsx)(V, { color: k, label: e, x: 192, width: 160 }),
          ],
        })),
      (q = ({ x: e, y: t }) =>
        (0, w.jsx)(`g`, {
          "data-pcr-element": `polymerase`,
          transform: `translate(${e} ${t})`,
          children: (0, w.jsx)(`path`, {
            d: `M -17 -8 C -17 -18, -5 -21, 2 -14 C 12 -20, 22 -11, 17 -1 C 24 8, 12 18, 2 13 C -7 21, -21 12, -16 2 Z`,
            fill: A,
            fillOpacity: 0.84,
          }),
        })),
      (J = ({ direction: e, fromX: t, toX: n, y: r }) =>
        (0, w.jsx)(m, {
          "data-pcr-element": `new-strand`,
          "data-direction": e,
          from: { x: t, y: r },
          to: { x: n, y: r },
          variant: `roundedArrowAccent`,
          color: O,
          strokeWidth: 5,
          arrowHeadLength: 7,
          arrowHeadHalfWidth: 5,
        })),
      (Y = ({ newStrandLabel: e, primerLabel: t, polymeraseLabel: n }) =>
        (0, w.jsxs)(`g`, {
          children: [
            (0, w.jsx)(z, { transform: `translate(0 152)` }),
            (0, w.jsx)(z, { transform: `translate(0 224)` }),
            (0, w.jsx)(G, { direction: `left`, x: 312, y: 168 }),
            (0, w.jsx)(J, { direction: `left`, fromX: 254, toX: 176, y: 168 }),
            (0, w.jsx)(q, { x: 168, y: 168 }),
            (0, w.jsx)(G, { direction: `right`, x: 72, y: 208 }),
            (0, w.jsx)(J, { direction: `right`, fromX: 130, toX: 208, y: 208 }),
            (0, w.jsx)(q, { x: 216, y: 208 }),
            (0, w.jsxs)(`g`, {
              "data-pcr-element": `new-strand-bonds`,
              children: [
                [184, 200, 216, 232, 248, 264, 280, 296].map((e) =>
                  (0, w.jsx)(
                    m,
                    {
                      from: { x: e, y: 156 },
                      to: { x: e, y: 164 },
                      variant: `solidNeutral`,
                      color: j,
                      strokeWidth: 1.5,
                    },
                    `top-${e}`,
                  ),
                ),
                [88, 104, 120, 136, 152, 168, 184, 200].map((e) =>
                  (0, w.jsx)(
                    m,
                    {
                      from: { x: e, y: 212 },
                      to: { x: e, y: 220 },
                      variant: `solidNeutral`,
                      color: j,
                      strokeWidth: 1.5,
                    },
                    `bottom-${e}`,
                  ),
                ),
              ],
            }),
            (0, w.jsx)(V, { color: k, label: t, x: 72 }),
            (0, w.jsx)(V, { color: O, label: e, x: 192 }),
            (0, w.jsx)(V, { color: A, label: n, x: 312 }),
          ],
        })),
      (X = ({ stageId: e }) => {
        let t = e === `denaturing` || e === `annealing`;
        return (0, w.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 100 100`,
          role: `img`,
          "aria-hidden": `true`,
          className: `h-full w-full`,
          children: [
            (0, w.jsx)(`circle`, { cx: 50, cy: 20, r: 4, fill: M }),
            (0, w.jsx)(`rect`, {
              x: 48,
              y: 7,
              width: 3,
              height: 14,
              rx: 1.5,
              fill: M,
            }),
            e === `extension`
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(`path`, {
                      d: `M 15 42 C 35 34, 65 50, 85 42`,
                      fill: `none`,
                      stroke: D,
                      strokeWidth: 4,
                      strokeLinecap: `round`,
                    }),
                    (0, w.jsx)(m, {
                      from: { x: 82, y: 51 },
                      to: { x: 64, y: 51 },
                      variant: `solidAccent`,
                      color: k,
                      strokeWidth: 5,
                    }),
                    (0, w.jsx)(m, {
                      from: { x: 64, y: 51 },
                      to: { x: 38, y: 51 },
                      variant: `solidAccent`,
                      color: O,
                      strokeWidth: 5,
                    }),
                    (0, w.jsx)(`circle`, { cx: 34, cy: 51, r: 5, fill: A }),
                    (0, w.jsx)(`path`, {
                      d: `M 15 76 C 35 68, 65 84, 85 76`,
                      fill: `none`,
                      stroke: D,
                      strokeWidth: 4,
                      strokeLinecap: `round`,
                    }),
                    (0, w.jsx)(m, {
                      from: { x: 18, y: 67 },
                      to: { x: 36, y: 67 },
                      variant: `solidAccent`,
                      color: k,
                      strokeWidth: 5,
                    }),
                    (0, w.jsx)(m, {
                      from: { x: 36, y: 67 },
                      to: { x: 62, y: 67 },
                      variant: `solidAccent`,
                      color: O,
                      strokeWidth: 5,
                    }),
                    (0, w.jsx)(`circle`, { cx: 66, cy: 67, r: 5, fill: A }),
                  ],
                })
              : (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(`path`, {
                      d: `M 15 50 C 35 40, 65 60, 85 50`,
                      fill: `none`,
                      stroke: D,
                      strokeWidth: 4,
                      strokeLinecap: `round`,
                    }),
                    (0, w.jsx)(`path`, {
                      d: `M 15 ${t ? 76 : 66} C 35 ${t ? 66 : 76}, 65 ${t ? 86 : 56}, 85 ${t ? 76 : 66}`,
                      fill: `none`,
                      stroke: D,
                      strokeWidth: 4,
                      strokeLinecap: `round`,
                    }),
                    e === `annealing`
                      ? (0, w.jsxs)(w.Fragment, {
                          children: [
                            (0, w.jsx)(m, {
                              from: { x: 63, y: 58 },
                              to: { x: 81, y: 58 },
                              variant: `solidAccent`,
                              color: k,
                              strokeWidth: 5,
                            }),
                            (0, w.jsx)(m, {
                              from: { x: 19, y: 68 },
                              to: { x: 37, y: 68 },
                              variant: `solidAccent`,
                              color: k,
                              strokeWidth: 5,
                            }),
                          ],
                        })
                      : null,
                  ],
                }),
          ],
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = _(e),
          s = i.formatMessage({
            id: `learningBlock.pcrCycle.stageSelectorLabel`,
            defaultMessage: `PCR stage`,
          }),
          c = i.formatMessage(
            {
              id: `learningBlock.pcrCycle.stageValueText`,
              defaultMessage: `{stage}, {temperature}`,
            },
            {
              stage: b(o.activeStage, i),
              temperature: h(o.activeStage.temperatureCelsius, i),
            },
          );
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.pcrCycle.controlsDescription`,
            defaultMessage: `Move the stage slider to follow one PCR cycle from reaction setup through denaturation, annealing, and extension.`,
          }),
          children: (0, w.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, w.jsx)(f, {
              inputs: [
                {
                  ariaLabel: s,
                  ariaValueText: c,
                  min: y.min,
                  max: y.max,
                  step: y.step,
                  sliderStyle: `stepped`,
                  value: o.safeValues.stage,
                  onChange: (e) =>
                    n(
                      v({ stage: e }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = _(e),
          a = b(i.activeStage, n),
          o = S(i.activeStage, n),
          s = h(i.activeStage.temperatureCelsius, n),
          c = n.formatMessage(
            {
              id: `learningBlock.pcrCycle.visualizationSummary`,
              defaultMessage: `PCR stage {stageNumber} of {stageCount}: {stage}, at {temperature}. {summary}`,
            },
            {
              stage: a,
              stageCount: C.length,
              stageNumber: i.safeValues.stage,
              summary: o,
              temperature: s,
            },
          );
        if (t === `thumbnail`)
          return (0, w.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center`,
            children: (0, w.jsx)(X, { stageId: i.activeStage.id }),
          });
        let l = n.formatMessage({
            id: `learningBlock.pcrCycle.diagram.primer`,
            defaultMessage: `Primer`,
          }),
          u = n.formatMessage({
            id: `learningBlock.pcrCycle.diagram.primers`,
            defaultMessage: `Primers`,
          }),
          d = n.formatMessage({
            id: `learningBlock.pcrCycle.diagram.polymerase`,
            defaultMessage: `DNA polymerase`,
          }),
          f = n.formatMessage({
            id: `learningBlock.pcrCycle.diagram.nucleotides`,
            defaultMessage: `DNA building blocks`,
          }),
          p = n.formatMessage({
            id: `learningBlock.pcrCycle.diagram.newStrand`,
            defaultMessage: `New strand`,
          });
        return (0, w.jsx)(`div`, {
          className: `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center p-6`,
          children: (0, w.jsx)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${T} ${E}`,
            role: `img`,
            "aria-label": c,
            className: `h-full w-full max-w-[420px]`,
            "data-pcr-stage": i.activeStage.id,
            children: (0, w.jsxs)(`g`, {
              transform: `translate(0 -80)`,
              children: [
                i.activeStage.id === `start`
                  ? (0, w.jsx)(H, {
                      labels: { nucleotides: f, polymerase: d, primers: u },
                    })
                  : null,
                i.activeStage.id === `denaturing` ? (0, w.jsx)(W, {}) : null,
                i.activeStage.id === `annealing`
                  ? (0, w.jsx)(K, { primerLabel: l })
                  : null,
                i.activeStage.id === `extension`
                  ? (0, w.jsx)(Y, {
                      newStrandLabel: p,
                      primerLabel: l,
                      polymeraseLabel: d,
                    })
                  : null,
              ],
            }),
          }),
        });
      }));
  }))();
}
$();
export {
  L as PcrCycleCaption,
  Z as PcrCycleControls,
  Q as PcrCycleVisualization,
};
//# sourceMappingURL=visualization-8ced94eb5457.js.map
