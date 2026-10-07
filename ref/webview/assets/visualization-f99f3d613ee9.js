import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import {
  n as d,
  r as f,
  t as ee,
} from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import { o as h, u as g } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import { n as y, t as b } from "./learning-block-image-icon-22e99e57012f.js";
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(
        `image-icon-turbine-v1@3x-c51cdbdfdcf8.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    (S(), (C = { turbine: { colorMode: `semantic`, source: x } }));
  }))();
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = `_diagram_fa9u5_1`),
      (E = `_scene_fa9u5_6`),
      (D = { diagram: T, scene: E }));
  }))();
}
var k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    ((k = 1e3),
      (A = 9.81),
      (j = 0.9),
      (M = (k * A * 120 * 80 * j) / 1e6),
      (N = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r),
      (P = (e) => {
        let t = N(e.turbineFlow, 0, 120, 70),
          n = N(e.reservoirLevel, 20, 80, 60),
          r = n,
          i = (k * A * t * r * j) / 1e6;
        return {
          turbineFlow: t,
          reservoirLevel: n,
          headMetres: r,
          powerMegawatts: i,
          powerFraction: i / M,
          flowFraction: t / 120,
          levelFraction: (n - 20) / 60,
          generating: t > 0,
          spilling: n >= 72,
        };
      }));
  }))();
}
var I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (n(),
      s(),
      f(),
      g(),
      y(),
      _(),
      p(),
      a(),
      w(),
      O(),
      F(),
      (I = i()),
      (L = t({
        reservoir: {
          id: `learningBlock.hydroelectricDam.reservoir`,
          defaultMessage: `Reservoir`,
        },
        intake: {
          id: `learningBlock.hydroelectricDam.intake`,
          defaultMessage: `Intake`,
        },
        penstock: {
          id: `learningBlock.hydroelectricDam.penstock`,
          defaultMessage: `Penstock`,
        },
        turbine: {
          id: `learningBlock.hydroelectricDam.turbine`,
          defaultMessage: `Turbine`,
        },
        generator: {
          id: `learningBlock.hydroelectricDam.generator`,
          defaultMessage: `Generator`,
        },
        powerLines: {
          id: `learningBlock.hydroelectricDam.powerLines`,
          defaultMessage: `Power lines`,
        },
        tailrace: {
          id: `learningBlock.hydroelectricDam.tailrace`,
          defaultMessage: `River`,
        },
        spillway: {
          id: `learningBlock.hydroelectricDam.spillway`,
          defaultMessage: `Spillway`,
        },
        head: {
          id: `learningBlock.hydroelectricDam.head`,
          defaultMessage: `Head {head} m`,
        },
        flowControl: {
          id: `learningBlock.hydroelectricDam.flowControl`,
          defaultMessage: `Turbine flow`,
        },
        levelControl: {
          id: `learningBlock.hydroelectricDam.levelControl`,
          defaultMessage: `Reservoir level`,
        },
        flowAria: {
          id: `learningBlock.hydroelectricDam.flowAria`,
          defaultMessage: `Turbine flow, {flowCount, plural, one {{flow} cubic metre per second} other {{flow} cubic metres per second}}`,
        },
        levelAria: {
          id: `learningBlock.hydroelectricDam.levelAria`,
          defaultMessage: `Reservoir level, {levelCount, plural, one {{level} metre} other {{level} metres}} above the river`,
        },
        visualGeneratingAria: {
          id: `learningBlock.hydroelectricDam.visualGeneratingAria`,
          defaultMessage: `Hydroelectric dam cutaway. Reservoir water is {headCount, plural, one {{head} metre} other {{head} metres}} above the river. {flowCount, plural, one {{flow} cubic metre per second} other {{flow} cubic metres per second}} passes through the intake and penstock, turns the turbine, drives the generator, and returns to the river. Electrical output is {power} megawatts. {spill}`,
        },
        visualClosedAria: {
          id: `learningBlock.hydroelectricDam.visualClosedAria`,
          defaultMessage: `Hydroelectric dam cutaway. Reservoir water is {headCount, plural, one {{head} metre} other {{head} metres}} above the river. The intake is closed, so no water reaches or turns the turbine and electrical output is 0 megawatts. {spill}`,
        },
        spillAria: {
          id: `learningBlock.hydroelectricDam.spillAria`,
          defaultMessage: `High water also passes through the separate spillway and does not turn the turbine.`,
        },
        captionGenerating: {
          id: `learningBlock.hydroelectricDam.captionGenerating`,
          defaultMessage: `{flow} m³/s × {head} m head → {power} MW`,
        },
        captionSpilling: {
          id: `learningBlock.hydroelectricDam.captionSpilling`,
          defaultMessage: `{flow} m³/s × {head} m head → {power} MW; spillway bypasses turbine`,
        },
        captionClosed: {
          id: `learningBlock.hydroelectricDam.captionClosed`,
          defaultMessage: `Intake closed → 0 MW`,
        },
        captionClosedSpilling: {
          id: `learningBlock.hydroelectricDam.captionClosedSpilling`,
          defaultMessage: `Intake closed → 0 MW; spillway bypasses turbine`,
        },
        animationAria: {
          id: `learningBlock.hydroelectricDam.animationAria`,
          defaultMessage: `Hydroelectric water-flow animation`,
        },
      })),
      (R = `var(--learning-block-color-secondary)`),
      (z = `var(--learning-block-color-companion)`),
      (B = `var(--learning-block-color-fourth)`),
      (V = `var(--learning-block-accent)`),
      (H = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (U = (e) => {
        let t = e
          .slice(1)
          .map((t, n) => Math.hypot(t.x - e[n].x, t.y - e[n].y));
        return { points: e, lengths: t, total: t.reduce((e, t) => e + t, 0) };
      }),
      (W = U([
        { x: 184, y: 262 },
        { x: 229, y: 271 },
        { x: 280, y: 281 },
        { x: 336, y: 293 },
        { x: 394, y: 304 },
        { x: 441, y: 316 },
        { x: 499, y: 310 },
        { x: 566, y: 304 },
      ])),
      (G = U([
        { x: 439, y: 229 },
        { x: 470, y: 229 },
        { x: 470, y: 172 },
        { x: 516, y: 172 },
        { x: 531, y: 148 },
        { x: 548, y: 172 },
        { x: 573, y: 172 },
      ])),
      (K = (e, t) => {
        let n = (((t % 1) + 1) % 1) * e.total;
        for (let t = 0; t < e.lengths.length; t += 1) {
          let r = e.lengths[t];
          if (n <= r) {
            let i = e.points[t],
              a = e.points[t + 1],
              o = n / r;
            return { x: i.x + (a.x - i.x) * o, y: i.y + (a.y - i.y) * o };
          }
          n -= r;
        }
        return e.points[e.points.length - 1];
      }),
      (q = ({ children: e, pointerSide: t, style: n, subdued: r = !1 }) =>
        (0, I.jsx)(h, {
          className: `absolute`,
          contentClassName: `text-xs font-semibold`,
          contentStyle: {
            color: r ? `var(--text-secondary)` : `var(--text-primary)`,
          },
          fill: H,
          pointerSide: t,
          style: n,
          children: e,
        })),
      (J = ({ analysis: e, aria: t, progress: n }) => {
        let i = r(),
          a = 286 - e.headMetres * 2.4,
          o = e.generating ? 5 + e.flowFraction * 14 : 0,
          s = e.generating ? 2.5 + e.powerFraction * 6 : 2,
          c = e.generating
            ? Math.max(2, Math.round(2 + e.flowFraction * 6))
            : 0,
          l = e.generating
            ? Math.max(1, Math.round(1 + e.powerFraction * 5))
            : 0,
          u = Math.max(1, Math.round(3 + e.flowFraction * 9)) / 3,
          d = e.generating ? n * 360 * u : 0;
        return (0, I.jsx)(`div`, {
          "data-learning-block-wide-width": `full`,
          className: `${D.scene} text-token-text-primary flex h-[276px] w-full items-center justify-center px-6 pb-4`,
          role: `img`,
          "aria-label": t,
          children: (0, I.jsxs)(`div`, {
            className: `${D.diagram} relative mx-auto w-full max-w-[420px]`,
            children: [
              (0, I.jsxs)(`svg`, {
                viewBox: `0 0 600 360`,
                preserveAspectRatio: `xMidYMid meet`,
                className: `block h-full w-full`,
                "aria-hidden": `true`,
                children: [
                  (0, I.jsx)(`path`, {
                    d: `M 14 315 Q 94 304 173 314 T 329 323 T 586 311 L 586 350 L 14 350 Z`,
                    fill: `var(--bg-tertiary)`,
                  }),
                  (0, I.jsx)(`path`, {
                    d: `M 24 ${a} L 188 ${a} L 188 267 L 142 307 L 24 321 Z`,
                    fill: R,
                    opacity: `0.28`,
                  }),
                  (0, I.jsx)(m, {
                    from: { x: 24, y: a },
                    to: { x: 188, y: a },
                    variant: `solidAccent`,
                    color: R,
                    strokeWidth: 3,
                  }),
                  (0, I.jsx)(`path`, {
                    d: `M 190 73 L 210 73 L 214 160 L 375 311 L 146 326 L 146 120 Z`,
                    fill: `var(--bg-secondary)`,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: `1.5`,
                  }),
                  (0, I.jsx)(`path`, {
                    d: `M 365 191 L 483 191 L 483 298 L 365 298 Z`,
                    fill: `var(--bg-secondary)`,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: `1.5`,
                  }),
                  (0, I.jsx)(`path`, {
                    d: `M 378 181 L 477 181 L 485 191 L 363 191 Z`,
                    fill: `var(--bg-tertiary)`,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: `1.5`,
                  }),
                  (0, I.jsx)(`path`, {
                    d: `M 331 286 Q 457 278 586 284 L 586 344 L 338 344 Z`,
                    fill: R,
                    opacity: `0.28`,
                  }),
                  (0, I.jsx)(m, {
                    from: { x: 337, y: 286 },
                    to: { x: 585, y: 286 },
                    variant: `solidAccent`,
                    color: R,
                    strokeWidth: 3,
                  }),
                  (0, I.jsx)(v, {
                    points: W.points,
                    variant: `solidNeutral`,
                    color: `var(--border-heavy)`,
                    strokeWidth: 26,
                  }),
                  (0, I.jsx)(v, {
                    points: W.points,
                    variant: e.generating
                      ? `roundedArrowAccent`
                      : `solidNeutral`,
                    color: e.generating ? R : `var(--bg-tertiary)`,
                    strokeWidth: e.generating ? o : 20,
                    endTangent: e.generating
                      ? { from: W.points[6], to: W.points[7] }
                      : void 0,
                    arrowHeadLength: 10,
                    arrowHeadHalfWidth: 8,
                  }),
                  (0, I.jsx)(`rect`, {
                    x: `171`,
                    y: `241`,
                    width: `14`,
                    height: `39`,
                    fill: e.generating
                      ? `var(--bg-primary)`
                      : `var(--text-secondary)`,
                    stroke: `var(--text-secondary)`,
                    strokeWidth: `1.5`,
                  }),
                  (0, I.jsx)(m, {
                    from: e.generating
                      ? { x: 178, y: 245 }
                      : { x: 172, y: 261 },
                    to: e.generating ? { x: 178, y: 261 } : { x: 184, y: 261 },
                    variant: `solidAccent`,
                    color: e.generating ? V : H,
                    strokeWidth: 3,
                  }),
                  Array.from({ length: c }, (e, t) => {
                    let r = K(W, n + t / c);
                    return (0, I.jsx)(
                      `circle`,
                      { cx: r.x, cy: r.y, r: `3.5`, fill: H },
                      `water-${t}`,
                    );
                  }),
                  (0, I.jsx)(`circle`, {
                    cx: `394`,
                    cy: `304`,
                    r: `24`,
                    fill: `var(--bg-primary)`,
                    stroke: e.generating ? V : `var(--border-heavy)`,
                    strokeWidth: `3`,
                  }),
                  (0, I.jsx)(`g`, {
                    opacity: e.generating ? 0.9 : 0.55,
                    children: (0, I.jsx)(b, {
                      asset: C.turbine,
                      height: 42,
                      width: 42,
                      x: 373,
                      y: 283,
                    }),
                  }),
                  (0, I.jsx)(`g`, {
                    transform: `rotate(${d} 394 304)`,
                    children: [0, 120, 240].map((t) =>
                      (0, I.jsx)(
                        `path`,
                        {
                          d: `M 394 304 Q 404 292 409 282 Q 397 285 390 297 Z`,
                          fill: e.generating ? V : `var(--text-tertiary)`,
                          transform: `rotate(${t} 394 304)`,
                        },
                        t,
                      ),
                    ),
                  }),
                  (0, I.jsx)(`circle`, {
                    cx: `394`,
                    cy: `304`,
                    r: `4`,
                    fill: `var(--text-primary)`,
                  }),
                  (0, I.jsx)(m, {
                    from: { x: 394, y: 279 },
                    to: { x: 394, y: 244 },
                    variant: `solidNeutral`,
                    color: `var(--text-primary)`,
                    strokeWidth: 4,
                  }),
                  (0, I.jsx)(`rect`, {
                    x: `380`,
                    y: `212`,
                    width: `59`,
                    height: `32`,
                    rx: `6`,
                    fill: e.generating ? z : `var(--bg-tertiary)`,
                    opacity: e.generating ? 0.55 + e.powerFraction * 0.45 : 1,
                    stroke: `var(--text-secondary)`,
                    strokeWidth: `1.5`,
                  }),
                  (0, I.jsx)(v, {
                    points: G.points,
                    variant: e.generating
                      ? `roundedArrowAccent`
                      : `solidNeutral`,
                    color: e.generating ? z : `var(--border-heavy)`,
                    strokeWidth: s,
                    endTangent: e.generating
                      ? { from: G.points[5], to: G.points[6] }
                      : void 0,
                    arrowHeadLength: 10,
                    arrowHeadHalfWidth: 7,
                  }),
                  Array.from({ length: l }, (e, t) => {
                    let r = K(G, n + t / l);
                    return (0, I.jsx)(
                      `circle`,
                      { cx: r.x, cy: r.y, r: `3`, fill: H },
                      `electric-${t}`,
                    );
                  }),
                  (0, I.jsx)(m, {
                    from: { x: 532, y: 147 },
                    to: { x: 532, y: 196 },
                    variant: `solidNeutral`,
                    color: `var(--text-tertiary)`,
                    strokeWidth: 2,
                  }),
                  (0, I.jsx)(m, {
                    from: { x: 520, y: 167 },
                    to: { x: 544, y: 167 },
                    variant: `solidNeutral`,
                    color: `var(--text-tertiary)`,
                    strokeWidth: 2,
                  }),
                  (0, I.jsx)(m, {
                    from: { x: 105, y: a },
                    to: { x: 105, y: 286 },
                    variant: `cappedNeutral`,
                    color: `var(--text-secondary)`,
                    strokeWidth: 1.5,
                    capLength: 10,
                  }),
                  e.spilling
                    ? (0, I.jsx)(v, {
                        path: `M 211 ${a + 4} Q 233 ${a + 28} 260 161 Q 306 222 335 253 L 350 275`,
                        variant: `roundedArrowAccent`,
                        color: B,
                        strokeWidth: 4,
                        dashArray: `7 6`,
                        endTangent: {
                          from: { x: 335, y: 253 },
                          to: { x: 350, y: 275 },
                        },
                        arrowHeadLength: 9,
                        arrowHeadHalfWidth: 6,
                      })
                    : null,
                ],
              }),
              (0, I.jsx)(q, {
                pointerSide: `bottom`,
                style: { left: 0, top: 0 },
                children: i.formatMessage(L.reservoir),
              }),
              (0, I.jsx)(q, {
                pointerSide: `bottom`,
                style: { right: 0, top: 0 },
                children: i.formatMessage(L.powerLines),
              }),
              e.spilling
                ? (0, I.jsx)(q, {
                    pointerSide: `bottom`,
                    style: { right: `20%`, top: `20%` },
                    subdued: !0,
                    children: i.formatMessage(L.spillway),
                  })
                : null,
              (0, I.jsx)(q, {
                pointerSide: `bottom`,
                style: { left: `20%`, top: `42%` },
                children: i.formatMessage(L.intake),
              }),
              (0, I.jsx)(q, {
                pointerSide: `left`,
                style: { right: `8%`, top: `52%` },
                children: i.formatMessage(L.generator),
              }),
              (0, I.jsx)(q, {
                pointerSide: `right`,
                style: { left: 0, top: `61%` },
                subdued: !0,
                children: i.formatMessage(L.head, {
                  head: i.formatNumber(e.headMetres, {
                    maximumFractionDigits: 0,
                  }),
                }),
              }),
              (0, I.jsx)(q, {
                pointerSide: `top`,
                style: { left: 0, bottom: 0 },
                subdued: !0,
                children: i.formatMessage(L.penstock),
              }),
              (0, I.jsx)(q, {
                pointerSide: `top`,
                style: { left: `39%`, bottom: 0 },
                children: i.formatMessage(L.turbine),
              }),
              (0, I.jsx)(q, {
                pointerSide: `bottom`,
                style: { right: 0, bottom: `15%` },
                subdued: !0,
                children: i.formatMessage(L.tailrace),
              }),
            ],
          }),
        });
      }),
      (Y = ({ analysis: e, aria: t }) => {
        let n = 76 - e.levelFraction * 42,
          r = e.generating ? 5 + e.flowFraction * 5 : 6,
          i = e.generating ? 2 + e.powerFraction * 4 : 2;
        return (0, I.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
          role: `img`,
          "aria-label": t,
          children: (0, I.jsxs)(`svg`, {
            viewBox: `0 0 120 108`,
            className: `block h-full w-full`,
            "aria-hidden": !0,
            children: [
              (0, I.jsx)(`path`, {
                d: `M 5 ${n} L 42 ${n} L 42 86 L 6 94 Z`,
                fill: R,
                opacity: `0.36`,
              }),
              (0, I.jsx)(m, {
                from: { x: 6, y: n },
                to: { x: 42, y: n },
                variant: `solidAccent`,
                color: R,
                strokeWidth: 2.5,
              }),
              (0, I.jsx)(`path`, {
                d: `M 42 18 L 49 18 L 50 46 L 81 92 L 36 97 L 36 44 Z`,
                fill: `var(--bg-secondary)`,
                stroke: `var(--border-heavy)`,
                strokeWidth: `1.5`,
              }),
              (0, I.jsx)(`path`, {
                d: `M 79 85 L 116 82 L 116 104 L 78 104 Z`,
                fill: R,
                opacity: `0.36`,
              }),
              (0, I.jsx)(v, {
                path: `M 40 80 Q 61 82 80 90 L 109 91`,
                variant: e.generating ? `roundedArrowAccent` : `solidNeutral`,
                color: e.generating ? R : `var(--border-heavy)`,
                strokeWidth: r,
                endTangent: e.generating
                  ? { from: { x: 80, y: 90 }, to: { x: 109, y: 91 } }
                  : void 0,
                arrowHeadLength: 7,
                arrowHeadHalfWidth: 5,
              }),
              (0, I.jsx)(`circle`, {
                cx: `79`,
                cy: `90`,
                r: `11`,
                fill: `var(--bg-primary)`,
                stroke: e.generating ? V : `var(--border-heavy)`,
                strokeWidth: `2`,
              }),
              [0, 120, 240].map((t) =>
                (0, I.jsx)(
                  `path`,
                  {
                    d: `M 79 90 Q 83 84 87 81 Q 82 82 77 87 Z`,
                    fill: e.generating ? V : `var(--text-tertiary)`,
                    transform: `rotate(${t} 79 90)`,
                  },
                  t,
                ),
              ),
              (0, I.jsx)(m, {
                from: { x: 79, y: 79 },
                to: { x: 79, y: 68 },
                variant: `solidNeutral`,
                color: `var(--text-primary)`,
                strokeWidth: 2.5,
              }),
              (0, I.jsx)(`rect`, {
                x: `71`,
                y: `59`,
                width: `18`,
                height: `9`,
                rx: `2`,
                fill: e.generating ? z : `var(--bg-tertiary)`,
              }),
              (0, I.jsx)(v, {
                path: `M 89 64 L 100 64 L 100 48 L 116 48`,
                variant: e.generating ? `roundedArrowAccent` : `solidNeutral`,
                color: e.generating ? z : `var(--border-heavy)`,
                strokeWidth: i,
                endTangent: e.generating
                  ? { from: { x: 100, y: 48 }, to: { x: 116, y: 48 } }
                  : void 0,
                arrowHeadLength: 6,
                arrowHeadHalfWidth: 4,
              }),
              e.spilling
                ? (0, I.jsx)(v, {
                    path: `M 49 ${n + 2} Q 57 ${n + 14} 67 55 L 73 76`,
                    variant: `roundedArrowAccent`,
                    color: B,
                    strokeWidth: 2.5,
                    dashArray: `4 4`,
                    endTangent: {
                      from: { x: 67, y: 55 },
                      to: { x: 73, y: 76 },
                    },
                    arrowHeadLength: 5,
                    arrowHeadHalfWidth: 3,
                  })
                : null,
            ],
          }),
        });
      }),
      (X = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = P(e),
          a = i.spilling ? n.formatMessage(L.spillAria) : ``,
          s = i.generating
            ? n.formatMessage(L.visualGeneratingAria, {
                flow: n.formatNumber(i.turbineFlow, {
                  maximumFractionDigits: 0,
                }),
                flowCount: i.turbineFlow,
                head: n.formatNumber(i.headMetres, {
                  maximumFractionDigits: 0,
                }),
                headCount: i.headMetres,
                power: n.formatNumber(i.powerMegawatts, {
                  maximumFractionDigits: 1,
                }),
                spill: a,
              })
            : n.formatMessage(L.visualClosedAria, {
                head: n.formatNumber(i.headMetres, {
                  maximumFractionDigits: 0,
                }),
                headCount: i.headMetres,
                spill: a,
              });
        return t === `thumbnail`
          ? (0, I.jsx)(Y, { analysis: i, aria: s })
          : i.generating
            ? (0, I.jsx)(o, {
                durationSeconds: 3,
                timeStepSeconds: 0.05,
                ariaLabel: n.formatMessage(L.animationAria),
                children: ({ progress: e }) =>
                  (0, I.jsx)(J, { analysis: i, aria: s, progress: e }),
              })
            : (0, I.jsx)(J, { analysis: i, aria: s, progress: 0.65 });
      }),
      (Z = ({ values: e, setValues: t }) => {
        let n = r(),
          i = P(e);
        return (0, I.jsx)(l, {
          children: (0, I.jsx)(ee, {
            inputs: [
              d(
                `turbineFlow`,
                {
                  variable: n.formatMessage(L.flowControl),
                  min: 0,
                  max: 120,
                  step: 5,
                  unit: `m³/s`,
                },
                e,
                t,
                {
                  value: i.turbineFlow,
                  ariaLabel: n.formatMessage(L.flowControl),
                  ariaValueText: n.formatMessage(L.flowAria, {
                    flow: n.formatNumber(i.turbineFlow, {
                      maximumFractionDigits: 0,
                    }),
                    flowCount: i.turbineFlow,
                  }),
                },
              ),
              d(
                `reservoirLevel`,
                {
                  variable: n.formatMessage(L.levelControl),
                  min: 20,
                  max: 80,
                  step: 5,
                  unit: `m`,
                },
                e,
                t,
                {
                  value: i.reservoirLevel,
                  ariaLabel: n.formatMessage(L.levelControl),
                  ariaValueText: n.formatMessage(L.levelAria, {
                    level: n.formatNumber(i.reservoirLevel, {
                      maximumFractionDigits: 0,
                    }),
                    levelCount: i.reservoirLevel,
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        let t = r(),
          n = P(e),
          i = n.generating
            ? n.spilling
              ? L.captionSpilling
              : L.captionGenerating
            : n.spilling
              ? L.captionClosedSpilling
              : L.captionClosed;
        return (0, I.jsx)(u, {
          reserveLines: 2,
          children: (0, I.jsx)(c, {
            children: t.formatMessage(i, {
              flow: t.formatNumber(n.turbineFlow, { maximumFractionDigits: 0 }),
              head: t.formatNumber(n.headMetres, { maximumFractionDigits: 0 }),
              power: t.formatNumber(n.powerMegawatts, {
                maximumFractionDigits: 1,
              }),
            }),
          }),
        });
      }));
  }))();
}
$();
export { Q as Caption, Z as Controls, X as Visualization };
//# sourceMappingURL=visualization-f99f3d613ee9.js.map
