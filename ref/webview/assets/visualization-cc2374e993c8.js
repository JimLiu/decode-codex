import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
import {
  a as _,
  i as v,
  n as y,
  o as b,
  r as x,
  t as S,
} from "./model-c8be72ed6ac0.js";
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`food-web-organisms-f675c4c62df7.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (c(),
      (T = a()),
      r(),
      l(),
      p(),
      h(),
      w(),
      v(),
      (E = o()),
      (D = t({
        terrestrialApex: {
          id: `learningBlock.foodWeb.organism.terrestrial.apex`,
          defaultMessage: `Coyote`,
        },
        terrestrialOmnivore: {
          id: `learningBlock.foodWeb.organism.terrestrial.omnivore`,
          defaultMessage: `Fox`,
        },
        terrestrialHunter: {
          id: `learningBlock.foodWeb.organism.terrestrial.hunter`,
          defaultMessage: `Snake`,
        },
        terrestrialPrimaryLeft: {
          id: `learningBlock.foodWeb.organism.terrestrial.primaryLeft`,
          defaultMessage: `Rabbit`,
        },
        terrestrialPrimaryMiddle: {
          id: `learningBlock.foodWeb.organism.terrestrial.primaryMiddle`,
          defaultMessage: `Mouse`,
        },
        terrestrialPrimaryRight: {
          id: `learningBlock.foodWeb.organism.terrestrial.primaryRight`,
          defaultMessage: `Grasshopper`,
        },
        terrestrialProducerLeft: {
          id: `learningBlock.foodWeb.organism.terrestrial.producerLeft`,
          defaultMessage: `Grass`,
        },
        terrestrialProducerRight: {
          id: `learningBlock.foodWeb.organism.terrestrial.producerRight`,
          defaultMessage: `Berry plant`,
        },
        freshwaterApex: {
          id: `learningBlock.foodWeb.organism.freshwater.apex`,
          defaultMessage: `Eagle`,
        },
        freshwaterOmnivore: {
          id: `learningBlock.foodWeb.organism.freshwater.omnivore`,
          defaultMessage: `Duck`,
        },
        freshwaterHunter: {
          id: `learningBlock.foodWeb.organism.freshwater.hunter`,
          defaultMessage: `Pike`,
        },
        freshwaterPrimaryLeft: {
          id: `learningBlock.foodWeb.organism.freshwater.primaryLeft`,
          defaultMessage: `Snail`,
        },
        freshwaterPrimaryMiddle: {
          id: `learningBlock.foodWeb.organism.freshwater.primaryMiddle`,
          defaultMessage: `Minnow`,
        },
        freshwaterPrimaryRight: {
          id: `learningBlock.foodWeb.organism.freshwater.primaryRight`,
          defaultMessage: `Mayfly larva`,
        },
        freshwaterProducerLeft: {
          id: `learningBlock.foodWeb.organism.freshwater.producerLeft`,
          defaultMessage: `Algae`,
        },
        freshwaterProducerRight: {
          id: `learningBlock.foodWeb.organism.freshwater.producerRight`,
          defaultMessage: `Pondweed`,
        },
        marineApex: {
          id: `learningBlock.foodWeb.organism.marine.apex`,
          defaultMessage: `Seal`,
        },
        marineOmnivore: {
          id: `learningBlock.foodWeb.organism.marine.omnivore`,
          defaultMessage: `Crab`,
        },
        marineHunter: {
          id: `learningBlock.foodWeb.organism.marine.hunter`,
          defaultMessage: `Cod`,
        },
        marinePrimaryLeft: {
          id: `learningBlock.foodWeb.organism.marine.primaryLeft`,
          defaultMessage: `Krill`,
        },
        marinePrimaryMiddle: {
          id: `learningBlock.foodWeb.organism.marine.primaryMiddle`,
          defaultMessage: `Herring`,
        },
        marinePrimaryRight: {
          id: `learningBlock.foodWeb.organism.marine.primaryRight`,
          defaultMessage: `Scallop`,
        },
        marineProducerLeft: {
          id: `learningBlock.foodWeb.organism.marine.producerLeft`,
          defaultMessage: `Phytoplankton`,
        },
        marineProducerRight: {
          id: `learningBlock.foodWeb.organism.marine.producerRight`,
          defaultMessage: `Seaweed`,
        },
      })),
      (O = t({
        producer: {
          id: `learningBlock.foodWeb.role.producer`,
          defaultMessage: `Producer`,
        },
        consumer: {
          id: `learningBlock.foodWeb.role.consumer`,
          defaultMessage: `Consumer`,
        },
        omnivore: {
          id: `learningBlock.foodWeb.role.omnivore`,
          defaultMessage: `Omnivore`,
        },
      })),
      (k = (e, t) =>
        `${e}${t.messageKey[0].toUpperCase()}${t.messageKey.slice(1)}`),
      (A = (e, t, n) =>
        n
          .map((n) => {
            let r = S[t].nodes.find((e) => e.id === n);
            return r ? e(D[k(t, r)]) : n;
          })
          .join(` → `)),
      (j = (e, t) => {
        let n = Math.abs(e.y - t.y) < 50,
          r = Math.sign(t.x - e.x) || 1;
        if (n) {
          let n = { x: e.x + r * 42, y: e.y - 4 },
            i = { x: t.x - r * 42, y: t.y - 4 },
            a = { x: n.x + r * 34, y: n.y - 56 },
            o = { x: i.x - r * 34, y: i.y - 56 };
          return {
            path: `M${n.x} ${n.y} C${a.x} ${a.y} ${o.x} ${o.y} ${i.x} ${i.y}`,
            endTangent: { from: o, to: i },
          };
        }
        let i = e.x < t.x ? -1 : 1,
          a = { x: e.x + r * 18, y: e.y - 34 },
          o = { x: t.x + i * 43, y: t.y + 2 },
          s = e.id === `producerRight` && t.id === `omnivore`,
          c = s ? { x: e.x - 184, y: e.y - 46 } : { x: a.x, y: a.y - 48 },
          l = s
            ? { x: t.x + 98, y: t.y + 88 }
            : { x: o.x + i * 46, y: o.y + 34 };
        return {
          path: `M${a.x} ${a.y} C${c.x} ${c.y} ${l.x} ${l.y} ${o.x} ${o.y}`,
          endTangent: { from: l, to: o },
        };
      }),
      (M = (e) =>
        e === `producer`
          ? `var(--learning-block-color-secondary)`
          : e === `omnivore`
            ? `var(--learning-block-color-companion)`
            : `var(--text-tertiary)`),
      (N = 1254),
      (P = N / 4),
      (F = N / 6),
      (I = { terrestrial: 0, freshwater: 2, marine: 4 }),
      (L = (e, t) => {
        let n = t % 4,
          r = I[e] + Math.floor(t / 4);
        return `${n * P} ${r * F} ${P} ${F}`;
      }),
      (R = ({
        ecosystem: e,
        node: t,
        nodeIndex: n,
        selected: r,
        thumbnail: i = !1,
      }) => {
        let a = i ? 9 : 38,
          o = M(t.role),
          s = i ? 1.7 : 3.5;
        return (0, E.jsxs)(`g`, {
          children: [
            t.role === `producer`
              ? (0, E.jsx)(`rect`, {
                  x: t.x - a,
                  y: t.y - a,
                  width: a * 2,
                  height: a * 2,
                  rx: a * 0.32,
                  fill: r
                    ? `var(--learning-block-accent-surface)`
                    : `var(--bg-primary)`,
                  stroke: o,
                  strokeWidth: i ? 1.4 : 2.5,
                })
              : (0, E.jsx)(`circle`, {
                  cx: t.x,
                  cy: t.y,
                  r: a,
                  fill: r
                    ? `var(--learning-block-accent-surface)`
                    : `var(--bg-primary)`,
                  stroke: o,
                  strokeWidth: i ? 1.4 : 2.5,
                }),
            r
              ? t.role === `producer`
                ? (0, E.jsx)(`rect`, {
                    x: t.x - a - s,
                    y: t.y - a - s,
                    width: (a + s) * 2,
                    height: (a + s) * 2,
                    rx: a * 0.38,
                    fill: `none`,
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: i ? 1.3 : 2.5,
                  })
                : (0, E.jsx)(`circle`, {
                    cx: t.x,
                    cy: t.y,
                    r: a + s,
                    fill: `none`,
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: i ? 1.3 : 2.5,
                  })
              : null,
            (0, E.jsx)(`svg`, {
              x: t.x - a * 0.84,
              y: t.y - a * 0.7,
              width: a * 1.68,
              height: a * 1.4,
              viewBox: L(e, n),
              preserveAspectRatio: `xMidYMid meet`,
              "aria-hidden": `true`,
              children: (0, E.jsx)(`image`, {
                href: C,
                x: 0,
                y: 0,
                width: N,
                height: N,
              }),
            }),
          ],
        });
      }),
      (z = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = b(e),
          r = x(n),
          a = A(t.formatMessage, n.ecosystem, r);
        return (0, E.jsx)(f, {
          reserveLines: 3,
          children: (0, E.jsx)(u, {
            children: t.formatMessage(
              {
                id: `learningBlock.foodWeb.caption`,
                defaultMessage: `Selected chain: {path}`,
              },
              { path: a },
            ),
          }),
        });
      }),
      (B = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = b(e),
          o = x(a),
          c = S[a.ecosystem];
        return (0, E.jsx)(d, {
          screenReaderContent: (0, E.jsx)(n, {
            id: `learningBlock.foodWeb.controlsDescription`,
            defaultMessage: `Choose a food-chain path to trace through the food web.`,
          }),
          children: (0, E.jsx)(m, {
            inputs: [
              {
                min: y.minPath,
                max: y.maxPath,
                step: y.step,
                value: a.pathIndex,
                variable: r.formatMessage({
                  id: `learningBlock.foodWeb.pathSelectorLabel`,
                  defaultMessage: `Food chain`,
                }),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.foodWeb.pathSelectorAriaLabel`,
                  defaultMessage: `Food-chain path`,
                }),
                ariaValueText: A(r.formatMessage, a.ecosystem, o),
                options: c.paths.map((e, t) => ({
                  value: t,
                  label: r.formatMessage(
                    {
                      id: `learningBlock.foodWeb.pathOption`,
                      defaultMessage: `Chain {letter}`,
                    },
                    { letter: String.fromCharCode(65 + t) },
                  ),
                  ariaLabel: A(r.formatMessage, a.ecosystem, e),
                })),
                onChange: (e) => {
                  (0, T.startTransition)(() => {
                    t(
                      b({ ...a, pathIndex: e }),
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (V = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let r = i(),
          a = b(e),
          o = S[a.ecosystem],
          s = x(a),
          c = t === `thumbnail`,
          l = A(r.formatMessage, a.ecosystem, s),
          u = c
            ? r.formatMessage(
                {
                  id: `learningBlock.foodWeb.thumbnailAriaLabel`,
                  defaultMessage: `Food-chain thumbnail showing {path}. Arrows point from the organism being eaten to the consumer.`,
                },
                { path: l },
              )
            : r.formatMessage(
                {
                  id: `learningBlock.foodWeb.visualizationAriaLabel`,
                  defaultMessage: `Food web with the path {path} highlighted. Arrows point from the organism being eaten to the consumer. The remaining feeding links stay visible.`,
                },
                { path: l },
              );
        if (c) {
          let e = s
              .map((e) => o.nodes.find((t) => t.id === e))
              .filter((e) => !!e),
            t = e.map((t, n) => ({
              x: 13 + n * (74 / Math.max(e.length - 1, 1)),
              y: 86 - n * (72 / Math.max(e.length - 1, 1)),
            }));
          return (0, E.jsxs)(`div`, {
            role: `img`,
            "aria-label": u,
            className: `text-token-text-primary relative h-full w-full`,
            children: [
              (0, E.jsx)(`svg`, {
                "aria-hidden": `true`,
                className: `absolute inset-0 h-full w-full`,
                viewBox: `0 0 100 100`,
                children: t.slice(1).map((e, n) => {
                  let r = t[n],
                    i = e.x - r.x,
                    a = e.y - r.y,
                    o = Math.hypot(i, a),
                    s = i / o,
                    c = a / o;
                  return (0, E.jsx)(
                    g,
                    {
                      points: [
                        { x: r.x + s * 8, y: r.y + c * 8 },
                        { x: e.x - s * 8, y: e.y - c * 8 },
                      ],
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-accent)`,
                      strokeWidth: 2.5,
                      arrowHeadLength: 6,
                      arrowHeadHalfWidth: 2.5,
                    },
                    n,
                  );
                }),
              }),
              e.map((e, n) =>
                (0, E.jsx)(
                  `svg`,
                  {
                    "aria-hidden": `true`,
                    style: {
                      position: `absolute`,
                      left: `${t[n].x}%`,
                      top: `${t[n].y}%`,
                      width: `19px`,
                      height: `19px`,
                      transform: `translate(-50%, -50%)`,
                    },
                    viewBox: `0 0 30 30`,
                    children: (0, E.jsx)(R, {
                      ecosystem: a.ecosystem,
                      node: { ...e, x: 15, y: 15 },
                      nodeIndex: o.nodes.indexOf(e),
                      selected: !0,
                      thumbnail: !0,
                    }),
                  },
                  e.id,
                ),
              ),
            ],
          });
        }
        return (0, E.jsxs)(`div`, {
          role: `img`,
          "aria-label": u,
          className: `text-token-text-primary relative mx-auto flex w-full max-w-[680px] flex-col items-center justify-center`,
          style: {
            height: `clamp(300px, 35vw, 324px)`,
            padding: `0 24px 40px`,
          },
          children: [
            (0, E.jsxs)(`div`, {
              className: `relative w-full`,
              style: { aspectRatio: `60 / 43`, maxWidth: `376px` },
              children: [
                (0, E.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `absolute inset-0 h-full w-full`,
                  viewBox: `0 0 600 430`,
                  preserveAspectRatio: `xMidYMid meet`,
                  children: [
                    o.links.map(([e, t]) => {
                      let n = o.nodes.find((t) => t.id === e),
                        r = o.nodes.find((e) => e.id === t);
                      if (!n || !r) return null;
                      let i = _(s, e, t),
                        a = j(n, r);
                      return (0, E.jsx)(
                        g,
                        {
                          path: a.path,
                          endTangent: a.endTangent,
                          variant: `roundedArrowAccent`,
                          color: i
                            ? `var(--learning-block-accent)`
                            : `var(--text-tertiary)`,
                          opacity: i ? 1 : 0.46,
                          strokeWidth: i ? 4 : 2.5,
                          arrowHeadLength: i ? 13 : 10,
                          arrowHeadHalfWidth: i ? 5 : 4,
                        },
                        `${e}-${t}`,
                      );
                    }),
                    o.nodes.map((e, t) =>
                      (0, E.jsx)(
                        R,
                        {
                          ecosystem: a.ecosystem,
                          node: e,
                          nodeIndex: t,
                          selected: s.includes(e.id),
                        },
                        e.id,
                      ),
                    ),
                  ],
                }),
                o.nodes.map((e) => {
                  let t = e.role === `producer`,
                    n = r.formatMessage(D[k(a.ecosystem, e)]);
                  return (0, E.jsx)(
                    `div`,
                    {
                      className: `absolute flex flex-col items-center text-center`,
                      style: {
                        left: `${e.x / 6}%`,
                        top: `${e.y / 4.3}%`,
                        width: t ? `48%` : `34%`,
                        maxWidth: t ? `170px` : `132px`,
                        transform:
                          e.id === `producerLeft`
                            ? `translate(-58%, -4px)`
                            : e.id === `producerRight`
                              ? `translate(-42%, -4px)`
                              : `translate(-50%, -4px)`,
                      },
                      children: (0, E.jsx)(`span`, {
                        className: `text-token-text-primary block max-w-full text-xs font-semibold`,
                        style: {
                          marginTop: `30px`,
                          lineHeight: `16px`,
                          overflowWrap: `anywhere`,
                          background: `var(--bg-primary)`,
                        },
                        children: n,
                      }),
                    },
                    e.id,
                  );
                }),
              ],
            }),
            (0, E.jsxs)(`div`, {
              className: `text-token-text-secondary flex max-w-full flex-wrap items-center justify-center text-xs`,
              style: { columnGap: `12px`, rowGap: `4px`, marginTop: `12px` },
              children: [
                (0, E.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1`,
                  children: [
                    (0, E.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `h-2 w-2 rounded-full`,
                      style: { background: M(`producer`) },
                    }),
                    r.formatMessage(O.producer),
                  ],
                }),
                (0, E.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1`,
                  children: [
                    (0, E.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `h-2 w-2 rounded-full`,
                      style: { background: M(`consumer`) },
                    }),
                    r.formatMessage(O.consumer),
                  ],
                }),
                (0, E.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1`,
                  children: [
                    (0, E.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `h-2 w-2 rounded-full`,
                      style: { background: M(`omnivore`) },
                    }),
                    r.formatMessage(O.omnivore),
                  ],
                }),
                (0, E.jsx)(`span`, {
                  className: `text-token-text-primary font-semibold`,
                  children: (0, E.jsx)(n, {
                    id: `learningBlock.foodWeb.arrowDirection`,
                    defaultMessage: `Food → eater`,
                  }),
                }),
              ],
            }),
          ],
        });
      }));
  }))();
}
H();
export { z as FoodWebCaption, B as FoodWebControls, V as FoodWebVisualization };
//# sourceMappingURL=visualization-cc2374e993c8.js.map
