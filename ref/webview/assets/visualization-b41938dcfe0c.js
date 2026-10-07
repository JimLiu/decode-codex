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
import { i as f, o as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./type-58df9aa6d32b.js";
var b,
  x,
  S,
  C,
  w,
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
  Q,
  $,
  ee,
  te,
  ne;
function re() {
  return (re = e(() => {
    (f(),
      s(),
      (b = i()),
      n(),
      c(),
      m(),
      g(),
      y(),
      (x = a()),
      (S = v.parameters.supportSegments),
      (C = Array.from({ length: S.max - S.min + 1 }, (e, t) => S.min + t)),
      (w = 600),
      (T = 1),
      (E = { width: 384, height: 320 }),
      (D = 192),
      (O = 64),
      (k = 216),
      (A = 88),
      (j = 184),
      (M = 224),
      (N = 312),
      (P = 72),
      (F = 312),
      (I = { 2: 96, 3: 64, 4: 48, 5: 40, 6: 32 }),
      (L = `var(--learning-block-accent)`),
      (R = `var(--text-primary)`),
      (z = `var(--text-secondary)`),
      (B = `var(--bg-primary)`),
      (V = `N`),
      (H = `m`),
      (U = 2),
      (W = 0.1),
      (G = 18),
      (K = (e, t, n) => Math.min(Math.max(e, t), n)),
      (q = (e) => {
        let t = typeof e == `number` && Number.isFinite(e) ? e : S.defaultValue;
        return K(Math.round(t), S.min, S.max);
      }),
      (J = (e) => ({ supportSegments: q(e.supportSegments) })),
      (Y = (e) => {
        let t = q(e),
          n = w / t,
          r = t * T;
        return {
          inputWorkJoules: n * r,
          idealMechanicalAdvantage: t,
          liftDistanceMeters: T,
          loadWeightNewtons: w,
          pullDistanceMeters: r,
          pullForceNewtons: n,
          supportSegments: t,
        };
      }),
      (X = (e) => {
        let t = q(e),
          n = I[t],
          r = D - (n * (t - 1)) / 2;
        return Array.from({ length: t }, (e, t) => r + n * t);
      }),
      (Z = (e) => {
        let t = q(e),
          n = t % 2 == 0 ? `upper` : `moving`,
          r = X(t),
          i = r.map((e) => ({
            from: { x: e, y: A },
            to: { x: e, y: j },
            x: e,
          })),
          a = r[0],
          o = n === `upper`,
          s = [`M ${a} ${o ? O : k}`, `L ${a} ${o ? A : j}`],
          c = [];
        for (let e = 0; e < r.length - 1; e += 1) {
          let t = o ? e % 2 == 0 : e % 2 == 1,
            n = r[e],
            i = r[e + 1],
            a = (n + i) / 2,
            l = t ? j : A,
            u = l + (t ? 24 : -24);
          (s.push(`M ${n} ${l}`, `C ${n} ${u} ${i} ${u} ${i} ${l}`),
            c.push({ x: a, y: t ? 192 : 80, position: t ? `lower` : `upper` }));
        }
        let l = r[r.length - 1];
        return (
          s.push(`M ${l} ${A}`, `C ${l} 64 ${N} 64 ${N} ${A}`, `L ${N} ${M}`),
          c.push({ x: (l + N) / 2, y: 80, position: `upper` }),
          {
            fixedEnd: n,
            freeEnd: { x: N, y: M },
            ropePath: s.join(` `),
            sheaves: c,
            supportSegments: i,
          }
        );
      }),
      (Q = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 1, useGrouping: !1 })),
      ($ = ({ maxWidth: e, text: t, ...n }) => {
        let r = (0, b.useRef)(null),
          [i, a] = (0, b.useState)(!1);
        return (
          (0, b.useLayoutEffect)(() => {
            let t = r.current?.getComputedTextLength() ?? 0;
            a(t > e);
          }, [e, t]),
          (0, x.jsxs)(x.Fragment, {
            children: [
              (0, x.jsx)(`text`, {
                ...n,
                ref: r,
                "aria-hidden": `true`,
                "data-text-measurement": !0,
                visibility: `hidden`,
                children: t,
              }),
              (0, x.jsx)(`text`, {
                ...n,
                "data-fitted-text": !0,
                "data-max-width": e,
                lengthAdjust: i ? `spacingAndGlyphs` : void 0,
                textLength: i ? e - U : void 0,
                children: t,
              }),
            ],
          })
        );
      }),
      (ee = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = Y(e.supportSegments);
        return (0, x.jsx)(d, {
          children: (0, x.jsx)(l, {
            children: (0, x.jsx)(t, {
              id: `learningBlock.compoundPulley.stateCaption`,
              defaultMessage: `{segments} segments: pull {pullDistance} {meterUnit} at {pullForce} {newtonUnit} to rise {liftDistance} {meterUnit}.`,
              values: {
                liftDistance: Q(n, i.liftDistanceMeters),
                meterUnit: H,
                newtonUnit: V,
                pullDistance: Q(n, i.pullDistanceMeters),
                pullForce: Q(n, i.pullForceNewtons),
                segments: Q(n, i.supportSegments),
              },
            }),
          }),
        });
      }),
      (te = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = J(e),
          s = i.formatMessage({
            id: `learningBlock.compoundPulley.supportSegmentsAriaLabel`,
            defaultMessage: `Number of supporting rope segments`,
          });
        return (0, x.jsxs)(u, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `learningBlock.compoundPulley.controlsDescription`,
            defaultMessage: `Choose from two through six rope segments supporting the moving block.`,
          }),
          children: [
            (0, x.jsx)(`div`, {
              className: `mb-2 min-w-0 break-words`,
              children: (0, x.jsx)(t, {
                id: `learningBlock.compoundPulley.supportSegmentsInstruction`,
                defaultMessage: `Choose supporting rope segments`,
              }),
            }),
            (0, x.jsx)(h, {
              inputs: [
                {
                  ariaLabel: s,
                  max: S.max,
                  min: S.min,
                  onChange: (e) =>
                    n(
                      J({ supportSegments: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                  options: C.map((e) => ({ value: e, label: Q(i, e) })),
                  step: 1,
                  value: a.supportSegments,
                },
              ],
            }),
          ],
        });
      }),
      (ne = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = J(e),
          a = Y(i.supportSegments),
          o = (0, b.useMemo)(() => Z(a.supportSegments), [a.supportSegments]),
          s = t === `thumbnail`,
          c = n.formatMessage({
            id: `learningBlock.compoundPulley.fixedEnd`,
            defaultMessage: `Fixed end`,
          }),
          l = n.formatMessage({
            id: `learningBlock.compoundPulley.liftHeading`,
            defaultMessage: `Load rises`,
          }),
          u = n.formatMessage(
            {
              id: `learningBlock.compoundPulley.liftValue`,
              defaultMessage: `{distance} {meterUnit}`,
            },
            { distance: Q(n, a.liftDistanceMeters), meterUnit: H },
          ),
          d = n.formatMessage({
            id: `learningBlock.compoundPulley.loadHeading`,
            defaultMessage: `Load weight`,
          }),
          f = n.formatMessage(
            {
              id: `learningBlock.compoundPulley.loadValue`,
              defaultMessage: `{weight} {newtonUnit}`,
            },
            { newtonUnit: V, weight: Q(n, a.loadWeightNewtons) },
          ),
          m = n.formatMessage({
            id: `learningBlock.compoundPulley.pullHeading`,
            defaultMessage: `Pull`,
          }),
          h = n.formatMessage(
            {
              id: `learningBlock.compoundPulley.pullForceValue`,
              defaultMessage: `Force: {force} {newtonUnit}`,
            },
            { force: Q(n, a.pullForceNewtons), newtonUnit: V },
          ),
          g = n.formatMessage(
            {
              id: `learningBlock.compoundPulley.pullDistanceValue`,
              defaultMessage: `Rope: {distance} {meterUnit}`,
            },
            { distance: Q(n, a.pullDistanceMeters), meterUnit: H },
          ),
          v = (e) =>
            n.formatMessage(
              {
                id: `learningBlock.compoundPulley.segmentNumber`,
                defaultMessage: `Supporting rope segment {segmentNumber}`,
              },
              { segmentNumber: Q(n, e) },
            ),
          y = n.formatMessage(
            {
              id: `learningBlock.compoundPulley.visualizationAriaLabel`,
              defaultMessage: `Ideal block-and-tackle with {segmentsCount, plural, one {{segments} rope segment} other {{segments} rope segments}} supporting the moving block. To raise the {load}-newton load by {liftDistanceCount, plural, one {{liftDistance} meter} other {{liftDistance} meters}}, pull with {pullForceCount, plural, one {{pullForce} newton} other {{pullForce} newtons}} while {pullDistanceCount, plural, one {{pullDistance} meter of rope passes} other {{pullDistance} meters of rope pass}} through the system.`,
            },
            {
              segmentsCount: p(a.supportSegments, { maximumFractionDigits: 1 }),
              liftDistanceCount: p(a.liftDistanceMeters, {
                maximumFractionDigits: 1,
              }),
              pullForceCount: p(a.pullForceNewtons, {
                maximumFractionDigits: 1,
              }),
              pullDistanceCount: p(a.pullDistanceMeters, {
                maximumFractionDigits: 1,
              }),
              liftDistance: Q(n, a.liftDistanceMeters),
              load: Q(n, a.loadWeightNewtons),
              pullDistance: Q(n, a.pullDistanceMeters),
              pullForce: Q(n, a.pullForceNewtons),
              segments: Q(n, a.supportSegments),
            },
          ),
          S = o.sheaves.filter((e) => e.position === `upper`),
          C = o.sheaves.filter((e) => e.position === `lower`),
          w = a.liftDistanceMeters * G,
          T = a.pullForceNewtons * W;
        return (0, x.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${s ? `p-2` : `p-6`}`,
          children: (0, x.jsxs)(`svg`, {
            "aria-label": y,
            className: `h-full w-full max-w-[430px]`,
            "data-support-segments": a.supportSegments,
            height: `100%`,
            preserveAspectRatio: `xMidYMid meet`,
            role: `img`,
            viewBox: `0 0 ${E.width} ${E.height}`,
            width: `100%`,
            children: [
              (0, x.jsx)(`path`, {
                d: o.ropePath,
                fill: `none`,
                stroke: z,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `4`,
              }),
              o.supportSegments.map((e, t) =>
                (0, x.jsxs)(
                  `g`,
                  {
                    "aria-label": v(t + 1),
                    children: [
                      (0, x.jsx)(_, {
                        "data-support-segment": t + 1,
                        from: e.from,
                        to: e.to,
                        variant: `solidAccent`,
                        strokeWidth: 4,
                      }),
                      s
                        ? null
                        : (0, x.jsxs)(x.Fragment, {
                            children: [
                              (0, x.jsx)(`circle`, {
                                cx: e.x,
                                cy: `136`,
                                r: `8`,
                                fill: L,
                              }),
                              (0, x.jsx)(`circle`, {
                                cx: e.x,
                                cy: `136`,
                                r: `6`,
                                fill: B,
                              }),
                              (0, x.jsx)(`text`, {
                                className: `text-xs font-semibold`,
                                x: e.x,
                                y: `136`,
                                fill: R,
                                textAnchor: `middle`,
                                dominantBaseline: `central`,
                                children: Q(n, t + 1),
                              }),
                            ],
                          }),
                    ],
                  },
                  e.x,
                ),
              ),
              S.map((e, t) =>
                (0, x.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, x.jsx)(`circle`, {
                        cx: e.x,
                        cy: e.y,
                        r: `16`,
                        fill: z,
                      }),
                      (0, x.jsx)(`circle`, {
                        cx: e.x,
                        cy: e.y,
                        r: `14`,
                        fill: B,
                      }),
                      (0, x.jsx)(`circle`, {
                        cx: e.x,
                        cy: e.y,
                        r: `3`,
                        fill: z,
                      }),
                    ],
                  },
                  `upper-${e.x}-${t}`,
                ),
              ),
              C.map((e, t) =>
                (0, x.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, x.jsx)(`circle`, {
                        cx: e.x,
                        cy: e.y,
                        r: `16`,
                        fill: z,
                      }),
                      (0, x.jsx)(`circle`, {
                        cx: e.x,
                        cy: e.y,
                        r: `14`,
                        fill: B,
                      }),
                      (0, x.jsx)(`circle`, {
                        cx: e.x,
                        cy: e.y,
                        r: `3`,
                        fill: z,
                      }),
                    ],
                  },
                  `lower-${e.x}-${t}`,
                ),
              ),
              (0, x.jsx)(_, {
                color: z,
                from: { x: 96, y: O },
                to: { x: 288, y: O },
                variant: `solidNeutral`,
                strokeWidth: 4,
              }),
              (0, x.jsx)(_, {
                color: R,
                from: { x: 96, y: k },
                to: { x: 288, y: k },
                variant: `solidNeutral`,
                strokeWidth: 4,
              }),
              (0, x.jsx)(_, {
                color: R,
                from: { x: D, y: k },
                to: { x: D, y: 240 },
                variant: `solidNeutral`,
                strokeWidth: 4,
              }),
              o.fixedEnd === `upper`
                ? (0, x.jsxs)(x.Fragment, {
                    children: [
                      (0, x.jsx)(`circle`, {
                        cx: o.supportSegments[0].x,
                        cy: O,
                        r: `4`,
                        fill: R,
                      }),
                      s
                        ? null
                        : (0, x.jsx)($, {
                            className: `text-xs`,
                            x: o.supportSegments[0].x,
                            y: `52`,
                            fill: z,
                            maxWidth: 88,
                            textAnchor: `middle`,
                            text: c,
                          }),
                    ],
                  })
                : (0, x.jsxs)(x.Fragment, {
                    children: [
                      (0, x.jsx)(`circle`, {
                        cx: o.supportSegments[0].x,
                        cy: k,
                        r: `4`,
                        fill: R,
                      }),
                      s
                        ? null
                        : (0, x.jsx)($, {
                            className: `text-xs`,
                            x: o.supportSegments[0].x,
                            y: `232`,
                            fill: z,
                            maxWidth: 88,
                            textAnchor: `middle`,
                            text: c,
                          }),
                    ],
                  }),
              (0, x.jsx)(_, {
                from: { x: P, y: 240 },
                to: { x: P, y: 240 - w },
                variant: `roundedArrowAccent`,
              }),
              (0, x.jsx)(_, {
                "data-pull-force-arrow": ``,
                "data-pull-force-newtons": a.pullForceNewtons,
                from: o.freeEnd,
                to: { x: N, y: o.freeEnd.y + T },
                variant: `roundedArrowAccent`,
              }),
              [
                { heading: l, values: [u], x: P, valueColor: L },
                { heading: d, values: [f], x: D, valueColor: R },
                { heading: m, values: [h, g], x: F, valueColor: L },
              ].map((e) =>
                (0, x.jsxs)(
                  `g`,
                  {
                    children: [
                      s
                        ? null
                        : (0, x.jsx)($, {
                            className: `text-xs`,
                            x: e.x,
                            y: `264`,
                            fill: z,
                            maxWidth: 104,
                            textAnchor: `middle`,
                            text: e.heading,
                          }),
                      e.values.map((t, n) =>
                        (0, x.jsx)(
                          $,
                          {
                            className: `text-xs font-semibold`,
                            x: e.x,
                            y: (s ? 272 : 280) + n * 16,
                            fill: e.valueColor,
                            maxWidth: 104,
                            textAnchor: `middle`,
                            text: t,
                          },
                          t,
                        ),
                      ),
                    ],
                  },
                  e.heading,
                ),
              ),
            ],
          }),
        });
      }));
  }))();
}
re();
export {
  ee as CompoundPulleyCaption,
  te as CompoundPulleyControls,
  ne as CompoundPulleyVisualization,
};
//# sourceMappingURL=visualization-b41938dcfe0c.js.map
