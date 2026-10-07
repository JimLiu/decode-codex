import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  cfn as s,
  eln as c,
} from "./app-shared-122c56612a72.js";
import { n as l, s as u } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as d,
  n as f,
  r as p,
  t as m,
} from "./control-panel-8a714d48e044.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { n as y, t as b } from "./use-learning-block-drag-fe2770a378b9.js";
import {
  a as x,
  i as S,
  n as C,
  o as w,
  r as T,
  s as E,
} from "./model-51dd0b398611.js";
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (u(),
      o(),
      (D = s()),
      i(),
      d(),
      h(),
      b(),
      _(),
      x(),
      (O = c()),
      (k = C),
      (A = { x: 48, y: 8, width: 256, height: 232 }),
      (j = k.center),
      (M = k.domainScale),
      (N = 24),
      (P = 12),
      (F = 24),
      (I = 40),
      (L = 96),
      (R = 8),
      (z = 0.04),
      (B = 0.1),
      (V = {
        positive: `var(--learning-block-accent)`,
        negative: `var(--learning-block-color-secondary)`,
        field: `var(--learning-block-color-primary)`,
        localField: `var(--learning-block-color-primary)`,
        testCharge: `var(--learning-block-accent)`,
        chargeOutline: `var(--bg-tooltip)`,
        chargeSymbol: `var(--bg-tooltip)`,
      }),
      (H = (e, t) => ({ x: j.x + e * M.x, y: j.y - t * M.y })),
      (U = (e, t) => ({ x: j.x + Math.cos(e) * t, y: j.y + Math.sin(e) * t })),
      (W = ({ values: e }) => {
        "use forget";
        let n = a(),
          r = T(e),
          i = r.safeValues.polarity === `positive`;
        return (0, O.jsx)(m, {
          children: (0, O.jsx)(f, {
            children: n.formatMessage(
              t(
                i
                  ? {
                      id: `learningBlock.electricField.positiveStateCaption`,
                      defaultMessage: `Positive source: away; strength {strength}`,
                    }
                  : {
                      id: `learningBlock.electricField.negativeStateCaption`,
                      defaultMessage: `Negative source: toward; strength {strength}`,
                    },
              ),
              {
                strength: n.formatNumber(r.relativeStrength, {
                  maximumFractionDigits: 2,
                }),
              },
            ),
          }),
        });
      }),
      (G = ({ values: e, setValues: t }) => {
        "use forget";
        let n = a(),
          i = T(e),
          o = n.formatMessage({
            id: `learningBlock.electricField.positiveOptionAriaLabel`,
            defaultMessage: `Positive source charge`,
          }),
          s = n.formatMessage({
            id: `learningBlock.electricField.negativeOptionAriaLabel`,
            defaultMessage: `Negative source charge`,
          }),
          c = n.formatMessage({
            id: `learningBlock.electricField.sourceChargeLabel`,
            defaultMessage: `Source charge`,
          });
        return (0, O.jsx)(p, {
          screenReaderContent: (0, O.jsx)(r, {
            id: `learningBlock.electricField.controlsDescription`,
            defaultMessage: `Choose the source charge polarity, then drag the positive test charge. Electric field direction is defined as the direction a positive test charge would be pushed.`,
          }),
          children: (0, O.jsx)(g, {
            inputs: [
              {
                variable: `Q`,
                variableFormat: `katex`,
                min: 0,
                max: 1,
                step: 1,
                value: i.safeValues.polarity === `positive` ? 0 : 1,
                ariaLabel: c,
                options: [
                  { value: 0, label: `+`, ariaLabel: o },
                  { value: 1, label: `−`, ariaLabel: s },
                ],
                onChange: (e) =>
                  t(
                    {
                      ...i.safeValues,
                      polarity: e === 1 ? `negative` : `positive`,
                    },
                    l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (K = ({ values: e, setValues: t, presentationMode: r = `standard` }) => {
        "use forget";
        let i = a(),
          o = (0, D.useRef)(null),
          s = r === `thumbnail`,
          c = T(e),
          { safeValues: u } = c,
          d = u.polarity === `positive`,
          f = H(u.testX, u.testY),
          p = d ? V.positive : V.negative,
          m = d ? `+` : `−`,
          h = y({
            elementRef: o,
            disabled: s,
            onDrag: ({ bounds: e, clientX: n, clientY: r }) => {
              let i = S({ bounds: e, clientX: n, clientY: r });
              t(E({ ...u, ...i }), l.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
            },
          }),
          g = h.activeTarget === `test-charge`,
          _ = (0, D.useMemo)(
            () =>
              Array.from({ length: R }, (e, t) => {
                let n = (t / R) * Math.PI * 2,
                  r = U(n, I),
                  i = U(n, L);
                return { start: d ? r : i, end: d ? i : r };
              }),
            [d],
          ),
          b = { x: c.fieldUnitX, y: -c.fieldUnitY },
          x = d
            ? { x: f.x + b.x * P, y: f.y + b.y * P }
            : {
                x: f.x - b.x * (P + c.arrowLength),
                y: f.y - b.y * (P + c.arrowLength),
              },
          C = { x: x.x + b.x * c.arrowLength, y: x.y + b.y * c.arrowLength },
          M = d
            ? i.formatMessage({
                id: `learningBlock.electricField.positivePolarity`,
                defaultMessage: `positive`,
              })
            : i.formatMessage({
                id: `learningBlock.electricField.negativePolarity`,
                defaultMessage: `negative`,
              }),
          W = d
            ? i.formatMessage({
                id: `learningBlock.electricField.awayDirection`,
                defaultMessage: `away from the source`,
              })
            : i.formatMessage({
                id: `learningBlock.electricField.towardDirection`,
                defaultMessage: `toward the source`,
              }),
          G = i.formatMessage(
            {
              id: `learningBlock.electricField.visualizationDescription`,
              defaultMessage: `Electric field around a {polarity} point charge. At the positive test charge, the field points {direction}. The distance is {distance}, and the relative field strength is {strength}.`,
            },
            {
              polarity: M,
              direction: W,
              distance: i.formatNumber(c.distance, {
                maximumFractionDigits: 2,
              }),
              strength: i.formatNumber(c.relativeStrength, {
                maximumFractionDigits: 2,
              }),
            },
          ),
          K = i.formatMessage({
            id: `learningBlock.electricField.testChargeInteractionLabel`,
            defaultMessage: `Positive test charge. Drag it, or use the arrow keys to move it around the source charge.`,
          }),
          q = i.formatMessage({
            id: `learningBlock.electricField.dragInstruction`,
            defaultMessage: `Drag the test charge`,
          });
        return (0, O.jsx)(`div`, {
          className: n(
            `flex h-full w-full items-center justify-center`,
            s ? `p-2` : `p-6`,
          ),
          children: (0, O.jsxs)(`svg`, {
            ref: o,
            viewBox: s
              ? `${A.x} ${A.y} ${A.width} ${A.height}`
              : `0 0 ${k.width} ${k.height}`,
            role: `img`,
            "aria-label": G,
            className: n(
              `text-token-text-primary select-none`,
              s
                ? `h-full max-h-none w-full max-w-none`
                : `h-auto w-full max-w-[420px]`,
              g && `cursor-grabbing`,
            ),
            onPointerMove: h.handlePointerMove,
            onPointerUp: h.handlePointerEnd,
            onPointerCancel: h.handlePointerEnd,
            onLostPointerCapture: h.handlePointerEnd,
            children: [
              s
                ? null
                : (0, O.jsx)(`foreignObject`, {
                    x: 52,
                    y: 4,
                    width: 248,
                    height: 20,
                    children: (0, O.jsx)(`div`, {
                      className: `text-token-text-tertiary flex h-full items-center justify-center text-center text-xs`,
                      children: q,
                    }),
                  }),
              (0, O.jsx)(`g`, {
                "aria-hidden": `true`,
                children: _.map((e, t) =>
                  (0, O.jsx)(
                    v,
                    {
                      from: e.start,
                      to: e.end,
                      variant: `roundedArrowAccent`,
                      color: V.field,
                      opacity: s ? 0.62 : 0.72,
                    },
                    t,
                  ),
                ),
              }),
              (0, O.jsx)(`circle`, {
                "data-testid": `electric-field-source-charge`,
                cx: j.x,
                cy: j.y,
                r: N,
                fill: p,
                stroke: V.chargeOutline,
                strokeWidth: 1.25,
              }),
              (0, O.jsxs)(`g`, {
                "data-testid": `electric-field-source-symbol`,
                "aria-hidden": `true`,
                fill: V.chargeSymbol,
                children: [
                  (0, O.jsx)(`rect`, {
                    x: j.x - 8,
                    y: j.y - 1.5,
                    width: 16,
                    height: 3,
                    rx: 1.5,
                  }),
                  m === `+`
                    ? (0, O.jsx)(`rect`, {
                        x: j.x - 1.5,
                        y: j.y - 8,
                        width: 3,
                        height: 16,
                        rx: 1.5,
                      })
                    : null,
                ],
              }),
              (0, O.jsx)(v, {
                "data-testid": `electric-field-local-vector`,
                from: x,
                to: C,
                variant: `roundedArrowAccent`,
                color: V.localField,
              }),
              (0, O.jsxs)(`g`, {
                "data-testid": `electric-field-test-charge`,
                role: s ? void 0 : `button`,
                tabIndex: s ? void 0 : 0,
                "aria-label": s ? void 0 : K,
                className: n(
                  !s && `group outline-none`,
                  g ? `cursor-grabbing` : `cursor-grab`,
                ),
                style: { touchAction: `none` },
                onPointerDown: (e) => {
                  h.startDrag(`test-charge`, e);
                },
                onKeyDown: s
                  ? void 0
                  : (e) => {
                      let n = e.shiftKey ? B : z,
                        r = {
                          ArrowLeft: [-n, 0],
                          ArrowRight: [n, 0],
                          ArrowUp: [0, n],
                          ArrowDown: [0, -n],
                        }[e.key];
                      r &&
                        (t(
                          w(u, r[0], r[1]),
                          l.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
                        ),
                        e.preventDefault());
                    },
                children: [
                  s
                    ? null
                    : (0, O.jsx)(`circle`, {
                        "data-testid": `electric-field-focus-ring`,
                        className: `opacity-0 group-focus-visible:opacity-100`,
                        cx: f.x,
                        cy: f.y,
                        r: 19,
                        fill: `none`,
                        stroke: `var(--text-primary)`,
                        strokeWidth: 2,
                        pointerEvents: `none`,
                      }),
                  (0, O.jsx)(`circle`, {
                    cx: f.x,
                    cy: f.y,
                    r: F,
                    fill: `transparent`,
                  }),
                  (0, O.jsx)(`circle`, {
                    "data-testid": `electric-field-test-charge-fill`,
                    cx: f.x,
                    cy: f.y,
                    r: P,
                    fill: V.testCharge,
                    stroke: V.chargeOutline,
                    strokeWidth: 1.25,
                  }),
                  (0, O.jsxs)(`g`, {
                    "data-testid": `electric-field-test-charge-symbol`,
                    "aria-hidden": `true`,
                    fill: V.chargeSymbol,
                    pointerEvents: `none`,
                    children: [
                      (0, O.jsx)(`rect`, {
                        x: f.x - 4,
                        y: f.y - 0.9,
                        width: 8,
                        height: 1.8,
                        rx: 0.9,
                      }),
                      (0, O.jsx)(`rect`, {
                        x: f.x - 0.9,
                        y: f.y - 4,
                        width: 1.8,
                        height: 8,
                        rx: 0.9,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
q();
export {
  W as ElectricFieldCaption,
  G as ElectricFieldControls,
  K as ElectricFieldVisualization,
};
//# sourceMappingURL=visualization-a2aacdc437e0.js.map
