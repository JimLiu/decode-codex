import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./visualization-animations-af8398eaaec2.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { i as m, o as h, r as g } from "./format-number-input-b026fe0339b2.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { i as y, r as b } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as x,
  i as S,
  n as C,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as w, t as T } from "./type-dcb1b5569c53.js";
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (l(),
      (E = i()),
      n(),
      T(),
      C(),
      _(),
      u(),
      o(),
      y(),
      m(),
      (D = a()),
      (O = w.parameters.packetRatePerSecond),
      (k = w.parameters.chargePerPacketCoulombs),
      (A = { baseMin: O.min, baseMax: O.max, step: 1 }),
      (j = { baseMin: k.min, baseMax: k.max, step: 0.5 }),
      (M = {
        viewBox: { width: 448, height: 232 },
        wire: { x: 32, y: 88, width: 384, height: 112 },
        innerWire: { x: 40, y: 96, width: 368, height: 96 },
        countingPlaneX: 224,
        travel: { startX: 64, endX: 384 },
        packetRows: [120, 144, 168],
        flowArrow: { startX: 64, endX: 160, y: 64 },
        flowArrowLabel: { x: 112, y: 48 },
        countingPlaneCallout: {
          label: { x: 240, y: 32, width: 176, height: 32 },
          elbow: { x: 224, y: 64 },
          labelEdgeX: 240,
          endY: 88,
        },
      }),
      ({
        viewBox: N,
        wire: P,
        innerWire: F,
        countingPlaneX: I,
        travel: { startX: L, endX: R },
        packetRows: z,
        flowArrow: B,
        flowArrowLabel: V,
        countingPlaneCallout: H,
      } = M),
      (U = 2),
      (W = { minRadius: 5.5, maxRadius: 5.5 * Math.sqrt(k.max / k.min) }),
      (G = (e) => {
        let t = S(e, k);
        return { radius: W.minRadius * Math.sqrt(t / k.min) };
      }),
      (K = (e) => {
        let t = S(e, O),
          n = Math.max(1, Math.ceil(t * U));
        return { packetCount: n, flowDurationSeconds: n / t };
      }),
      (q = (e) => {
        let t = S(e.packetRatePerSecond, O),
          n = S(e.chargePerPacketCoulombs, k),
          r = t * n;
        return {
          packetRatePerSecond: t,
          chargePerPacketCoulombs: n,
          chargePerSecond: r,
          current: r,
        };
      }),
      (J = ({ values: e }) => {
        "use forget";
        let t = r(),
          {
            packetRatePerSecond: n,
            chargePerPacketCoulombs: i,
            current: a,
          } = q(e),
          o = (e) =>
            t.formatNumber(e, {
              maximumFractionDigits: 2,
              minimumFractionDigits: 0,
              useGrouping: !1,
            });
        return (0, D.jsx)(p, {
          children: (0, D.jsx)(d, {
            children: t.formatMessage(
              {
                id: `learningBlock.electricCurrentChargeFlow.captionEquation`,
                defaultMessage: `{rate} packets/s × {charge} C/packet = {current} A`,
              },
              { rate: o(n), charge: o(i), current: o(a) },
            ),
          }),
        });
      }),
      (Y = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          o = g(a),
          s = q(e),
          { inputSelectorProps: l } = x({
            allowed: O,
            control: A,
            onChange: (e) => {
              (0, E.startTransition)(() => {
                i(
                  (t) => ({ ...t, packetRatePerSecond: e }),
                  c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: s.packetRatePerSecond,
            valuesVersion: n,
          }),
          { inputSelectorProps: u } = x({
            allowed: k,
            control: j,
            onChange: (e) => {
              (0, E.startTransition)(() => {
                i(
                  (t) => ({ ...t, chargePerPacketCoulombs: e }),
                  c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: s.chargePerPacketCoulombs,
            valuesVersion: n,
          }),
          d = q({
            packetRatePerSecond: l.value,
            chargePerPacketCoulombs: u.value,
          }),
          p = a.formatMessage({
            id: `learningBlock.electricCurrentChargeFlow.packetRateControlLabel`,
            defaultMessage: `Packets per second`,
          }),
          m = a.formatMessage({
            id: `learningBlock.electricCurrentChargeFlow.chargeControlLabel`,
            defaultMessage: `Charge in each packet`,
          }),
          h = a.formatMessage({
            id: `learningBlock.electricCurrentChargeFlow.packetRateControlAriaLabel`,
            defaultMessage: `Positive charge packet rate in packets per second`,
          }),
          _ = a.formatMessage({
            id: `learningBlock.electricCurrentChargeFlow.chargeControlAriaLabel`,
            defaultMessage: `Charge per packet in coulombs`,
          });
        return (0, D.jsx)(f, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.electricCurrentChargeFlow.controlsDescription`,
            defaultMessage: `Use the sliders to change how many positive charge packets cross each second and how much charge each packet carries.`,
          }),
          children: (0, D.jsx)(v, {
            inputs: [
              {
                variable: p,
                variableFormat: `text`,
                ariaLabel: h,
                displayValue: d.packetRatePerSecond,
                ...l,
                ...o,
              },
              {
                variable: m,
                variableFormat: `text`,
                unit: `C`,
                ariaLabel: _,
                displayValue: d.chargePerPacketCoulombs,
                ...u,
                ...o,
              },
            ],
          }),
        });
      }),
      (X = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, E.useDeferredValue)(e),
          {
            packetRatePerSecond: a,
            chargePerPacketCoulombs: o,
            chargePerSecond: c,
            current: l,
          } = q(i),
          u = t === `thumbnail`,
          d = (0, E.useId)().replace(/:/g, ``),
          { packetCount: f, flowDurationSeconds: p } = K(a),
          { radius: m } = G(o),
          g = (e) =>
            n.formatNumber(e, {
              maximumFractionDigits: 2,
              minimumFractionDigits: 0,
              useGrouping: !1,
            }),
          _ = g(a),
          v = g(o),
          y = g(c),
          x = g(l),
          S = n.formatMessage({
            id: `learningBlock.electricCurrentChargeFlow.countingPlane`,
            defaultMessage: `Cross-section`,
          }),
          C = n.formatMessage(
            {
              id: `learningBlock.electricCurrentChargeFlow.visualizationDescription`,
              defaultMessage: `A teaching model of positive charge packets moving right through a wire, in the same direction as conventional current I, and crossing a marked cross-section. {rateCount, plural, one {{rate} packet crosses} other {{rate} packets cross}} each second. Each packet represents a bundle of positive charge and transports {chargeCount, plural, one {{charge} coulomb} other {{charge} coulombs}}, so {chargePerSecondCount, plural, one {{chargePerSecond} coulomb crosses} other {{chargePerSecond} coulombs cross}} per second and the electric current is {currentCount, plural, one {{current} ampere} other {{current} amperes}}. Circle size encodes charge per packet and does not represent the size of a physical particle.`,
            },
            {
              rateCount: h(a, { maximumFractionDigits: 2 }),
              chargeCount: h(o, { maximumFractionDigits: 2 }),
              chargePerSecondCount: h(c, { maximumFractionDigits: 2 }),
              currentCount: h(l, { maximumFractionDigits: 2 }),
              rate: _,
              charge: v,
              chargePerSecond: y,
              current: x,
            },
          );
        return (0, D.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${N.width} ${N.height}`,
          preserveAspectRatio: `xMidYMid meet`,
          role: `img`,
          "aria-label": C,
          className: u ? `h-full max-h-none w-full` : `h-auto w-full`,
          style: { aspectRatio: `${N.width} / ${N.height}` },
          children: [
            (0, D.jsx)(`defs`, {
              children: (0, D.jsx)(`clipPath`, {
                id: `${d}-wire-clip`,
                children: (0, D.jsx)(`rect`, {
                  x: F.x,
                  y: F.y,
                  width: F.width,
                  height: F.height,
                  rx: F.height / 2,
                }),
              }),
            }),
            (0, D.jsx)(`rect`, {
              x: P.x,
              y: P.y,
              width: P.width,
              height: P.height,
              rx: P.height / 2,
              fill: `var(--bg-secondary)`,
            }),
            (0, D.jsx)(`g`, {
              clipPath: `url(#${d}-wire-clip)`,
              children: Array.from({ length: f }, (e, t) => {
                let n = t / f,
                  r = z[t % z.length],
                  i = L + n * (R - L);
                return (0, D.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, D.jsx)(`circle`, {
                        cx: i,
                        cy: r,
                        r: m,
                        fill: `var(--learning-block-accent)`,
                        fillOpacity: 0.8,
                        children: (0, D.jsx)(s, {
                          attributeName: `cx`,
                          values: `${L};${R}`,
                          dur: `${p.toFixed(3)}s`,
                          begin: `-${(n * p).toFixed(3)}s`,
                          repeatCount: `indefinite`,
                        }),
                      }),
                      (0, D.jsxs)(`text`, {
                        x: i,
                        y: r + 0.4,
                        className: `text-xs font-semibold`,
                        fill: `var(--text-inverted-static)`,
                        textAnchor: `middle`,
                        dominantBaseline: `middle`,
                        pointerEvents: `none`,
                        children: [
                          `+`,
                          (0, D.jsx)(s, {
                            attributeName: `x`,
                            values: `${L};${R}`,
                            dur: `${p.toFixed(3)}s`,
                            begin: `-${(n * p).toFixed(3)}s`,
                            repeatCount: `indefinite`,
                          }),
                        ],
                      }),
                    ],
                  },
                  t,
                );
              }),
            }),
            (0, D.jsx)(`ellipse`, {
              cx: I,
              cy: P.y + P.height / 2,
              rx: 8,
              ry: P.height / 2 - 3,
              fill: `var(--learning-block-accent)`,
              fillOpacity: 0.18,
            }),
            (0, D.jsx)(b, {
              from: { x: B.startX, y: B.y },
              to: { x: B.endX, y: B.y },
              variant: `roundedArrowAccent`,
              arrowHeadLength: 8,
            }),
            u
              ? null
              : (0, D.jsxs)(`g`, {
                  children: [
                    (0, D.jsx)(`text`, {
                      x: V.x,
                      y: V.y,
                      className: `text-xs font-semibold`,
                      fill: `var(--learning-block-accent)`,
                      textAnchor: `middle`,
                      children: `I`,
                    }),
                    (0, D.jsx)(b, {
                      from: H.elbow,
                      to: { x: H.labelEdgeX, y: H.elbow.y },
                      strokeWidth: 1,
                      opacity: 0.45,
                    }),
                    (0, D.jsx)(b, {
                      from: H.elbow,
                      to: { x: H.elbow.x, y: H.endY },
                      strokeWidth: 1,
                      opacity: 0.45,
                    }),
                    (0, D.jsx)(`foreignObject`, {
                      x: H.label.x,
                      y: H.label.y,
                      width: H.label.width,
                      height: H.label.height,
                      "data-i18n-region": `cross-section-label`,
                      children: (0, D.jsx)(`div`, {
                        className: `flex h-full w-full items-center text-start`,
                        style: {
                          color: `var(--text-secondary)`,
                          overflowWrap: `anywhere`,
                        },
                        children: (0, D.jsx)(`span`, {
                          className: `text-xs`,
                          children: S,
                        }),
                      }),
                    }),
                  ],
                }),
            u
              ? (0, D.jsx)(`text`, {
                  x: V.x,
                  y: V.y,
                  className: `text-xs font-semibold`,
                  fill: `var(--learning-block-accent)`,
                  textAnchor: `middle`,
                  children: `I`,
                })
              : null,
          ],
        });
      }));
  }))();
}
Z();
export {
  J as ElectricCurrentChargeFlowCaption,
  Y as ElectricCurrentChargeFlowControls,
  X as ElectricCurrentChargeFlowVisualization,
};
//# sourceMappingURL=visualization-82779d5121bd.js.map
