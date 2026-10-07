import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as b, t as x } from "./learning-block-path-6cee608f096f.js";
var S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    ((S = [
      `omnidirectional`,
      `cardioid`,
      `supercardioid`,
      `hypercardioid`,
      `figure-eight`,
    ]),
      (C = {
        omnidirectional: 1,
        cardioid: 0.5,
        supercardioid: 0.37,
        hypercardioid: 0.25,
        "figure-eight": 0,
      }),
      (w = (e) => (((Number.isFinite(e) ? e : 0) % 360) + 360) % 360),
      (T = (e) => {
        let t = Number.isFinite(e) ? Math.round(e) : 1;
        return S[Math.min(S.length - 1, Math.max(0, t))] ?? `cardioid`;
      }),
      (E = (e, t) => {
        let n = C[e],
          r = (w(t) * Math.PI) / 180;
        return Math.abs(n + (1 - n) * Math.cos(r));
      }),
      (D = (e, t, n, r) =>
        `${Array.from({ length: 181 }, (i, a) => {
          let o = a * 2,
            s = (o * Math.PI) / 180,
            c = E(e, o);
          return { x: t + Math.sin(s) * r * c, y: n - Math.cos(s) * r * c };
        })
          .map((e, t) => `${t === 0 ? `M` : `L`} ${e.x} ${e.y}`)
          .join(` `)} Z`),
      (O = (e) =>
        e < 0.025
          ? `null`
          : e < 0.35
            ? `low`
            : e < 0.7
              ? `moderate`
              : `strong`),
      (k = ({ pattern: e, sourceAngle: t }) => {
        let n = T(e),
          r = w(t),
          i = E(n, r);
        return { pattern: n, sourceAngle: r, sensitivity: i, response: O(i) };
      }));
  }))();
}
var j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    ((j = r()),
      t(),
      o(),
      s(),
      d(),
      m(),
      y(),
      b(),
      g(),
      A(),
      (M = i()),
      (N = (e, t) => {
        switch (t) {
          case `omnidirectional`:
            return e.formatMessage({
              id: `learningBlock.microphonePolarPatterns.omnidirectional`,
              defaultMessage: `Omnidirectional`,
            });
          case `cardioid`:
            return e.formatMessage({
              id: `learningBlock.microphonePolarPatterns.cardioid`,
              defaultMessage: `Cardioid`,
            });
          case `supercardioid`:
            return e.formatMessage({
              id: `learningBlock.microphonePolarPatterns.supercardioid`,
              defaultMessage: `Supercardioid`,
            });
          case `hypercardioid`:
            return e.formatMessage({
              id: `learningBlock.microphonePolarPatterns.hypercardioid`,
              defaultMessage: `Hypercardioid`,
            });
          case `figure-eight`:
            return e.formatMessage({
              id: `learningBlock.microphonePolarPatterns.figureEight`,
              defaultMessage: `Figure-eight`,
            });
        }
      }),
      (P = (e, t) => {
        switch (t) {
          case `null`:
            return e.formatMessage({
              id: `learningBlock.microphonePolarPatterns.responseNull`,
              defaultMessage: `near a null`,
            });
          case `low`:
            return e.formatMessage({
              id: `learningBlock.microphonePolarPatterns.responseLow`,
              defaultMessage: `weak pickup`,
            });
          case `moderate`:
            return e.formatMessage({
              id: `learningBlock.microphonePolarPatterns.responseModerate`,
              defaultMessage: `moderate pickup`,
            });
          case `strong`:
            return e.formatMessage({
              id: `learningBlock.microphonePolarPatterns.responseStrong`,
              defaultMessage: `strong pickup`,
            });
        }
      }),
      (F = (e, t) => {
        switch (t) {
          case `omnidirectional`:
            return e.formatMessage({
              id: `learningBlock.microphonePolarPatterns.omniOption`,
              defaultMessage: `Omni`,
            });
          case `cardioid`:
            return N(e, t);
          case `supercardioid`:
            return e.formatMessage({
              id: `learningBlock.microphonePolarPatterns.superOption`,
              defaultMessage: `Super`,
            });
          case `hypercardioid`:
            return e.formatMessage({
              id: `learningBlock.microphonePolarPatterns.hyperOption`,
              defaultMessage: `Hyper`,
            });
          case `figure-eight`:
            return e.formatMessage({
              id: `learningBlock.microphonePolarPatterns.figureEightOption`,
              defaultMessage: `Figure-8`,
            });
        }
      }),
      (I = ({
        pattern: e,
        sourceAngle: t,
        sensitivity: n,
        isThumbnail: r,
        setValues: i,
      }) => {
        let o = (0, j.useRef)(null),
          s = (t * Math.PI) / 180,
          c = 150 + Math.sin(s) * 126,
          l = 150 - Math.cos(s) * 126,
          u = 150 + Math.sin(s) * 106 * n,
          d = 150 - Math.cos(s) * 106 * n,
          f = (0, j.useMemo)(() => D(e, 150, 150, 106), [e]),
          p = v({
            elementRef: o,
            disabled: r,
            shouldThrottle: () => !1,
            onDrag: ({ clientX: e, clientY: t, bounds: n }) => {
              let r = ((e - n.left) / n.width) * 300,
                o = ((t - n.top) / n.height) * 300,
                s = w((Math.atan2(r - 150, 150 - o) * 180) / Math.PI);
              i(
                (e) => ({ ...e, sourceAngle: s }),
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              );
            },
          });
        return (0, M.jsxs)(`svg`, {
          ref: o,
          viewBox: `0 0 300 300`,
          className: `block aspect-square h-full w-full touch-none`,
          "aria-hidden": `true`,
          onPointerMove: p.handlePointerMove,
          onPointerUp: p.handlePointerEnd,
          onPointerCancel: p.handlePointerEnd,
          children: [
            (0, M.jsx)(`path`, {
              d: f,
              fill: `var(--bg-secondary)`,
              fillOpacity: 0.56,
            }),
            (r ? [0.5, 1] : [0.25, 0.5, 0.75, 1]).map((e) =>
              (0, M.jsx)(
                `circle`,
                {
                  cx: 150,
                  cy: 150,
                  r: 106 * e,
                  fill: `none`,
                  stroke: `var(--border-heavy)`,
                  strokeOpacity: e === 1 ? 0.72 : 0.52,
                  strokeWidth: e === 1 ? 1.5 : 1.1,
                },
                e,
              ),
            ),
            Array.from({ length: r ? 4 : 12 }, (e, t) => {
              let n = (t * Math.PI * 2) / (r ? 4 : 12);
              return (0, M.jsx)(
                _,
                {
                  from: { x: 150, y: 150 },
                  to: {
                    x: 150 + Math.sin(n) * 106,
                    y: 150 - Math.cos(n) * 106,
                  },
                  variant: `solidNeutral`,
                  color: `var(--border-heavy)`,
                  strokeWidth: t % 3 == 0 || r ? 1.15 : 0.85,
                  opacity: t % 3 == 0 || r ? 0.72 : 0.52,
                },
                t,
              );
            }),
            (0, M.jsx)(x, {
              path: f,
              color: `var(--learning-block-color-primary)`,
              strokeWidth: r ? 3.6 : 2.8,
            }),
            (0, M.jsx)(_, {
              from: { x: 150, y: 150 },
              to: { x: c, y: l },
              variant: `guideDashed`,
              color: `var(--learning-block-color-primary)`,
              strokeWidth: r ? 1.7 : 1.5,
              opacity: r ? 0.78 : 0.92,
            }),
            (0, M.jsx)(`circle`, {
              cx: u,
              cy: d,
              r: r ? 5.5 : 4.8,
              fill: `var(--learning-block-color-primary)`,
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              strokeWidth: 2,
            }),
            (0, M.jsx)(`circle`, {
              cx: c,
              cy: l,
              r: r ? 9 : 10,
              fill: `var(--learning-block-color-primary)`,
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              strokeWidth: 2.5,
              className: r ? void 0 : `cursor-grab active:cursor-grabbing`,
              onPointerDown: r ? void 0 : (e) => p.startDrag(`source`, e),
            }),
            (0, M.jsx)(`path`, {
              d: `M ${c - 4} ${l} Q ${c} ${l - 4} ${c + 4} ${l}`,
              fill: `none`,
              pointerEvents: `none`,
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              strokeLinecap: `round`,
              strokeWidth: 1.5,
            }),
            (0, M.jsx)(`rect`, {
              x: 144,
              y: 141,
              width: 12,
              height: 18,
              rx: 5,
              fill: `var(--text-secondary)`,
            }),
            (0, M.jsx)(_, {
              from: { x: 150, y: 136 },
              to: { x: 150, y: 129 },
              variant: `solidAccent`,
              color: `var(--learning-block-color-primary)`,
              strokeWidth: 2,
            }),
          ],
        });
      }),
      (L = ({ values: e, setValues: t, presentationMode: r }) => {
        let i = n(),
          a = r === `thumbnail`,
          { pattern: o, sourceAngle: s, sensitivity: c, response: l } = k(e),
          u = i.formatMessage(
            {
              id: `learningBlock.microphonePolarPatterns.visualAria`,
              defaultMessage: `{pattern} polar pattern. A source at {angle, plural, one {# degree} other {# degrees}}: {response}, {percent, plural, one {# percent} other {# percent}} relative sensitivity.`,
            },
            {
              pattern: N(i, o),
              angle: Math.round(s),
              response: P(i, l),
              percent: Math.round(c * 100),
            },
          );
        return a
          ? (0, M.jsx)(`div`, {
              className: `text-token-text-primary aspect-square h-full w-full p-1`,
              role: `img`,
              "aria-label": u,
              children: (0, M.jsx)(I, {
                pattern: o,
                sourceAngle: s,
                sensitivity: c,
                isThumbnail: !0,
                setValues: t,
              }),
            })
          : (0, M.jsxs)(`div`, {
              className: `text-token-text-primary mx-auto flex w-full max-w-[520px] flex-col px-6 pb-5`,
              role: `img`,
              "aria-label": u,
              children: [
                (0, M.jsxs)(`div`, {
                  className: `mx-auto flex min-h-[60px] w-full max-w-[420px] flex-col justify-start`,
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: `text-token-text-secondary flex flex-wrap items-baseline justify-between gap-x-4 text-xs`,
                      children: [
                        (0, M.jsx)(`span`, {
                          children: i.formatMessage({
                            id: `learningBlock.microphonePolarPatterns.dragHint`,
                            defaultMessage: `Drag the sound source`,
                          }),
                        }),
                        (0, M.jsx)(`span`, {
                          children: i.formatMessage({
                            id: `learningBlock.microphonePolarPatterns.scale`,
                            defaultMessage: `Rings · 25/50/75/100%`,
                          }),
                        }),
                      ],
                    }),
                    (0, M.jsx)(`div`, {
                      className: `text-token-text-tertiary text-xs`,
                      children: i.formatMessage({
                        id: `learningBlock.microphonePolarPatterns.idealized`,
                        defaultMessage: `Idealized response; real patterns vary with frequency`,
                      }),
                    }),
                  ],
                }),
                (0, M.jsxs)(`div`, {
                  className: `relative mx-auto aspect-square w-full max-w-[232px] sm:max-w-[244px]`,
                  children: [
                    (0, M.jsx)(I, {
                      pattern: o,
                      sourceAngle: s,
                      sensitivity: c,
                      isThumbnail: !1,
                      setValues: t,
                    }),
                    (0, M.jsx)(`div`, {
                      className: `text-token-text-primary pointer-events-none absolute top-0 text-xs font-semibold`,
                      style: { left: `calc(50% + 14px)` },
                      children: i.formatMessage({
                        id: `learningBlock.microphonePolarPatterns.front`,
                        defaultMessage: `FRONT · 0°`,
                      }),
                    }),
                    (0, M.jsx)(`div`, {
                      className: `text-token-text-secondary pointer-events-none absolute left-0 text-xs`,
                      style: { top: `calc(50% - 20px)` },
                      children: `270°`,
                    }),
                    (0, M.jsx)(`div`, {
                      className: `text-token-text-secondary pointer-events-none absolute right-0 text-xs`,
                      style: { top: `calc(50% - 20px)` },
                      children: `90°`,
                    }),
                    (0, M.jsx)(`div`, {
                      className: `text-token-text-secondary pointer-events-none absolute bottom-0 text-xs`,
                      style: { right: `calc(50% + 14px)` },
                      children: i.formatMessage({
                        id: `learningBlock.microphonePolarPatterns.rear`,
                        defaultMessage: `REAR · 180°`,
                      }),
                    }),
                  ],
                }),
              ],
            });
      }),
      (R = ({ values: e, setValues: t }) => {
        let r = n(),
          { sourceAngle: i } = k(e),
          a = f([
            { value: 0, label: F(r, `omnidirectional`) },
            { value: 1, label: F(r, `cardioid`) },
            { value: 2, label: F(r, `supercardioid`) },
            { value: 3, label: F(r, `hypercardioid`) },
            { value: 4, label: F(r, `figure-eight`) },
          ]);
        return (0, M.jsx)(l, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.microphonePolarPatterns.controlsHelp`,
            defaultMessage: `Select a polar pattern, then change the source angle to see how relative pickup changes.`,
          }),
          children: (0, M.jsx)(h, {
            inputs: [
              p(
                `pattern`,
                {
                  min: 0,
                  max: 4,
                  step: 1,
                  variable: r.formatMessage({
                    id: `learningBlock.microphonePolarPatterns.patternVariable`,
                    defaultMessage: `Pattern`,
                  }),
                },
                e,
                t,
                {
                  options: a,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.microphonePolarPatterns.patternControl`,
                    defaultMessage: `Polar pattern`,
                  }),
                },
              ),
              p(
                `sourceAngle`,
                {
                  min: 0,
                  max: 359,
                  step: 1,
                  variable: r.formatMessage({
                    id: `learningBlock.microphonePolarPatterns.sourceVariable`,
                    defaultMessage: `Source`,
                  }),
                },
                { ...e, sourceAngle: i },
                t,
                {
                  unit: `°`,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.microphonePolarPatterns.angleControl`,
                    defaultMessage: `Sound source angle`,
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (z = ({ values: e }) => {
        let t = n(),
          { pattern: r, sourceAngle: i, sensitivity: a, response: o } = k(e);
        return (0, M.jsx)(u, {
          reserveLines: 2,
          children: (0, M.jsx)(c, {
            content: t.formatMessage(
              {
                id: `learningBlock.microphonePolarPatterns.caption`,
                defaultMessage: `{pattern} · {angle}° · {percent}% sensitivity ({response})`,
              },
              {
                pattern: N(t, r),
                angle: Math.round(i),
                response: P(t, o),
                percent: Math.round(a * 100),
              },
            ),
          }),
        });
      }));
  }))();
}
B();
export { z as Caption, R as Controls, L as Visualization };
//# sourceMappingURL=visualization-687edc1b03e3.js.map
