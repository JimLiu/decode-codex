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
import { o as p, u as m } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
import { n as _, t as v } from "./learning-block-image-icon-22e99e57012f.js";
import {
  a as y,
  i as b,
  n as x,
  o as S,
  r as C,
  s as w,
  t as T,
} from "./model-eed880ff8885.js";
var E;
function D() {
  return (D = e(() => {
    E =
      `` +
      new URL(`image-icon-bee-v1@3x-bef4ce249394.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var O;
function k() {
  return (k = e(() => {
    O =
      `` +
      new URL(
        `image-icon-flower-base-v1@3x-c2bbfd69224c.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var A;
function j() {
  return (j = e(() => {
    (D(),
      k(),
      (A = {
        bee: { colorMode: `semantic`, source: E },
        flower: { colorMode: `semantic`, source: O },
      }));
  }))();
}
var M, N;
function P() {
  return (P = e(() => {
    ((M = `_visualization_1uc1h_2`), (N = { visualization: M }));
  }))();
}
var F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    (o(),
      n(),
      s(),
      d(),
      m(),
      _(),
      h(),
      S(),
      j(),
      P(),
      (F = i()),
      (I = `var(--learning-block-color-companion)`),
      (L = `var(--learning-block-color-green)`),
      (R = `var(--learning-block-accent)`),
      (z = `var(--learning-block-color-yellow)`),
      (B = `var(--text-secondary)`),
      (V = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (H = (e, t) =>
        [
          t.formatMessage({
            id: `learningBlock.flowerPollination.stage.anther`,
            defaultMessage: `Pollen on anther`,
          }),
          t.formatMessage({
            id: `learningBlock.flowerPollination.stage.pickup`,
            defaultMessage: `Pollen is picked up`,
          }),
          t.formatMessage({
            id: `learningBlock.flowerPollination.stage.stigma`,
            defaultMessage: `Pollen reaches stigma`,
          }),
          t.formatMessage({
            id: `learningBlock.flowerPollination.stage.tube`,
            defaultMessage: `Pollen tube grows`,
          }),
        ][e] ?? ``),
      (U = (e, t, n) =>
        e === 0
          ? n.formatMessage({
              id: `learningBlock.flowerPollination.caption.anther`,
              defaultMessage: `Anthers make pollen; stigmas receive it.`,
            })
          : e === 1
            ? n.formatMessage({
                id: `learningBlock.flowerPollination.caption.pickup`,
                defaultMessage: `The insect picks up pollen from an anther.`,
              })
            : e === 2
              ? t === `self-pollination`
                ? n.formatMessage({
                    id: `learningBlock.flowerPollination.caption.selfStigma`,
                    defaultMessage: `Pollen reaches a stigma on the same plant.`,
                  })
                : n.formatMessage({
                    id: `learningBlock.flowerPollination.caption.crossStigma`,
                    defaultMessage: `Another plant's stigma receives the pollen.`,
                  })
              : n.formatMessage({
                  id: `learningBlock.flowerPollination.caption.tube`,
                  defaultMessage: `Tube to ovule follows pollination; seeds can form.`,
                })),
      (W = ({ x: e, pollenOnAnther: t, pollenOnStigma: n, pollenTube: r }) =>
        (0, F.jsxs)(`g`, {
          children: [
            (0, F.jsx)(v, {
              asset: A.flower,
              x: e - 57,
              y: 62,
              width: 114,
              height: 90,
            }),
            t
              ? (0, F.jsxs)(`g`, {
                  fill: R,
                  stroke: V,
                  strokeWidth: 0.8,
                  children: [
                    (0, F.jsx)(`circle`, { cx: e + 7, cy: 78, r: 3.1 }),
                    (0, F.jsx)(`circle`, { cx: e + 14, cy: 75, r: 3.1 }),
                    (0, F.jsx)(`circle`, { cx: e + 19, cy: 80, r: 3.1 }),
                  ],
                })
              : null,
            n
              ? (0, F.jsxs)(`g`, {
                  fill: R,
                  stroke: V,
                  strokeWidth: 1,
                  children: [
                    (0, F.jsx)(`circle`, { cx: e - 7, cy: 78, r: 3.4 }),
                    (0, F.jsx)(`circle`, { cx: e, cy: 74, r: 3.4 }),
                    (0, F.jsx)(`circle`, { cx: e + 7, cy: 78, r: 3.4 }),
                  ],
                })
              : null,
            r
              ? (0, F.jsx)(g, {
                  path: `M ${e} 82 C ${e - 2} 94 ${e + 4} 106 ${e - 5} 121`,
                  endTangent: {
                    from: { x: e - 1, y: 112 },
                    to: { x: e - 5, y: 121 },
                  },
                  variant: `roundedArrowAccent`,
                  color: R,
                  strokeWidth: 3,
                })
              : null,
          ],
        })),
      (G = ({ x: e, y: t, carriesPollen: n, thumbnail: r = !1 }) =>
        (0, F.jsxs)(`g`, {
          transform: `translate(${e} ${t})`,
          children: [
            r
              ? (0, F.jsxs)(F.Fragment, {
                  children: [
                    (0, F.jsx)(`ellipse`, {
                      cx: -4,
                      cy: -12,
                      rx: 12,
                      ry: 7,
                      transform: `rotate(-25)`,
                      fill: V,
                      stroke: B,
                      strokeWidth: 1.7,
                    }),
                    (0, F.jsx)(`ellipse`, {
                      cx: 10,
                      cy: -12,
                      rx: 12,
                      ry: 7,
                      transform: `rotate(20)`,
                      fill: V,
                      stroke: B,
                      strokeWidth: 1.7,
                    }),
                    (0, F.jsx)(`ellipse`, {
                      cx: 3,
                      cy: 1,
                      rx: 22,
                      ry: 13,
                      fill: z,
                      stroke: B,
                      strokeWidth: 2,
                    }),
                    (0, F.jsx)(`path`, {
                      d: `M -7 -10 L -7 11 M 4 -12 L 4 13 M 15 -8 L 15 9`,
                      stroke: B,
                      strokeWidth: 3,
                      opacity: 0.82,
                    }),
                    (0, F.jsx)(`circle`, { cx: -19, cy: -2, r: 8, fill: B }),
                    (0, F.jsx)(`path`, {
                      d: `M -20 -8 L -25 -15 M -15 -8 L -13 -16`,
                      stroke: B,
                      strokeWidth: 1.8,
                      strokeLinecap: `round`,
                    }),
                    (0, F.jsx)(`circle`, { cx: -22, cy: -3, r: 1.4, fill: V }),
                  ],
                })
              : (0, F.jsx)(v, {
                  asset: A.bee,
                  x: -28,
                  y: -22,
                  width: 56,
                  height: 39,
                }),
            n
              ? (0, F.jsxs)(`g`, {
                  fill: R,
                  stroke: V,
                  strokeWidth: 1,
                  children: [
                    (0, F.jsx)(`circle`, { cx: -7, cy: 16, r: 3.1 }),
                    (0, F.jsx)(`circle`, { cx: 1, cy: 18, r: 3.1 }),
                    (0, F.jsx)(`circle`, { cx: 9, cy: 16, r: 3.1 }),
                  ],
                })
              : null,
          ],
        })),
      (K = ({ x: e, pollenOnAnther: t, pollenOnStigma: n, pollenTube: r }) =>
        (0, F.jsxs)(`g`, {
          children: [
            (0, F.jsx)(`path`, {
              d: `M ${e} 81 C ${e - 23} 72 ${e - 22} 44 ${e - 11} 40 C ${e - 4} 38 ${e - 3} 54 ${e} 59 C ${e + 3} 54 ${e + 4} 38 ${e + 11} 40 C ${e + 22} 44 ${e + 23} 72 ${e} 81 Z`,
              fill: I,
              opacity: 0.28,
              stroke: I,
              strokeWidth: 1.6,
            }),
            (0, F.jsx)(`path`, {
              d: `M ${e} 83 L ${e} 46`,
              stroke: B,
              strokeWidth: 2.3,
            }),
            (0, F.jsx)(`path`, {
              d: `M ${e - 7} 44 Q ${e} 39 ${e + 7} 44`,
              fill: `none`,
              stroke: B,
              strokeWidth: 2.8,
              strokeLinecap: `round`,
            }),
            (0, F.jsx)(`path`, {
              d: `M ${e - 9} 69 L ${e - 9} 52 M ${e + 9} 69 L ${e + 9} 52`,
              stroke: B,
              strokeWidth: 1.6,
            }),
            (0, F.jsx)(`ellipse`, {
              cx: e - 9,
              cy: 49,
              rx: 4.7,
              ry: 2.7,
              fill: R,
            }),
            (0, F.jsx)(`ellipse`, {
              cx: e + 9,
              cy: 49,
              rx: 4.7,
              ry: 2.7,
              fill: R,
            }),
            (0, F.jsx)(`ellipse`, {
              cx: e,
              cy: 82,
              rx: 11,
              ry: 6,
              fill: V,
              stroke: L,
            }),
            t
              ? (0, F.jsx)(`circle`, {
                  cx: e + 13,
                  cy: 43,
                  r: 2.3,
                  fill: R,
                  stroke: V,
                })
              : null,
            n
              ? (0, F.jsx)(`circle`, {
                  cx: e,
                  cy: 38,
                  r: 2.7,
                  fill: R,
                  stroke: V,
                })
              : null,
            r
              ? (0, F.jsx)(`path`, {
                  d: `M ${e} 43 Q ${e + 3} 64 ${e - 4} 81`,
                  fill: `none`,
                  stroke: R,
                  strokeWidth: 2,
                  strokeLinecap: `round`,
                })
              : null,
          ],
        })),
      (q = ({ ariaLabel: e, isSelf: t, layout: n, stage: r }) => {
        let i = C(r),
          a = n === `wide`,
          o = a ? 140 : 90,
          s = a ? 520 : 310,
          c = r === 0 ? o - 24 : r === 1 ? o + 39 : r === 2 ? s - 16 : s + 36,
          l = r === 0 ? 33 : r === 1 ? 56 : r === 2 ? 54 : 31;
        return (0, F.jsxs)(`svg`, {
          viewBox: a ? `0 0 660 190` : `0 0 400 190`,
          role: `img`,
          "aria-label": e,
          className: a
            ? `hidden min-h-0 w-full flex-1 sm:block`
            : `min-h-0 w-full flex-1 sm:hidden`,
          children: [
            (0, F.jsx)(`path`, {
              d: t
                ? `M ${o} 148 L ${o} 174 Q ${(o + s) / 2} 198 ${s} 174 L ${s} 148`
                : `M ${o} 148 L ${o} 185 M ${s} 148 L ${s} 185`,
              fill: `none`,
              stroke: L,
              strokeWidth: 5,
              strokeLinecap: `round`,
            }),
            (0, F.jsx)(`path`, {
              d: `M ${o} 174 Q ${o - 37} 158 ${o - 46} 181 Q ${o - 21} 188 ${o} 174 M ${s} 174 Q ${s + 36} 158 ${s + 46} 181 Q ${s + 21} 188 ${s} 174`,
              fill: L,
              opacity: 0.24,
              stroke: L,
              strokeWidth: 2,
            }),
            (0, F.jsx)(W, {
              x: o,
              pollenOnAnther: i.pollenOnAnther,
              pollenOnStigma: !1,
              pollenTube: !1,
            }),
            (0, F.jsx)(W, {
              x: s,
              pollenOnAnther: !1,
              pollenOnStigma: i.pollenOnStigma,
              pollenTube: i.pollenTube,
            }),
            (0, F.jsx)(g, {
              path: `M ${o + 22} 83 C ${o + 68} 17 ${s - 64} 18 ${s - 5} 72`,
              endTangent: {
                from: { x: s - 16, y: 62 },
                to: { x: s - 5, y: 72 },
              },
              variant: `roundedArrowAccent`,
              color: R,
              strokeWidth: 3,
              dashArray: `6 6`,
              opacity: r === 0 ? 0.5 : 0.9,
            }),
            (0, F.jsx)(G, { x: c, y: l, carriesPollen: i.pollenOnPollinator }),
          ],
        });
      }),
      (J = ({ children: e, pointerSide: t, style: n }) =>
        (0, F.jsx)(p, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute z-10`,
          contentClassName: `text-token-text-secondary text-xs font-semibold`,
          fill: V,
          pointerSide: t,
          stroke: `var(--border-light)`,
          strokeWidth: 1,
          style: n,
          children: e,
        })),
      (Y = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          { pollination_type: a, stage: o } = w(e),
          s = C(o),
          c = a === `self-pollination`,
          l = n === `thumbnail`,
          u = c
            ? i.formatMessage({
                id: `learningBlock.flowerPollination.relationship.samePlant`,
                defaultMessage: `Same plant`,
              })
            : i.formatMessage({
                id: `learningBlock.flowerPollination.relationship.differentPlants`,
                defaultMessage: `Different plants · same species`,
              }),
          d = i.formatMessage(
            {
              id: `learningBlock.flowerPollination.visualizationAria`,
              defaultMessage: `Flower-pollination diagram. {relationship}. {stage}. Pollen moves from anther to insect to stigma; the style leads to the ovary and ovule.`,
            },
            { relationship: u, stage: H(o, i) },
          );
        if (l) {
          let e = o === 0 ? 20 : o === 1 ? 42 : o === 2 ? 92 : 108,
            t = o === 0 ? 20 : o === 1 ? 31 : o === 2 ? 29 : 19;
          return (0, F.jsxs)(`svg`, {
            viewBox: `0 0 132 108`,
            role: `img`,
            "aria-label": d,
            className: `h-full w-full`,
            children: [
              (0, F.jsx)(`path`, {
                d: c
                  ? `M 29 82 L 29 98 Q 66 107 103 98 L 103 82`
                  : `M 29 82 L 29 102 M 103 82 L 103 102`,
                fill: `none`,
                stroke: L,
                strokeWidth: 3,
                strokeLinecap: `round`,
              }),
              (0, F.jsx)(K, {
                x: 29,
                pollenOnAnther: s.pollenOnAnther,
                pollenOnStigma: !1,
                pollenTube: !1,
              }),
              (0, F.jsx)(K, {
                x: 103,
                pollenOnAnther: !1,
                pollenOnStigma: s.pollenOnStigma,
                pollenTube: s.pollenTube,
              }),
              (0, F.jsx)(g, {
                path: `M 40 46 C 58 16 82 16 101 39`,
                endTangent: { from: { x: 94, y: 32 }, to: { x: 101, y: 39 } },
                variant: `roundedArrowAccent`,
                color: R,
                strokeWidth: 2.4,
                dashArray: `4 4`,
                opacity: o === 0 ? 0.55 : 0.9,
              }),
              (0, F.jsx)(`g`, {
                transform: `translate(${e} ${t}) scale(0.48)`,
                children: (0, F.jsx)(G, {
                  x: 0,
                  y: 0,
                  carriesPollen: s.pollenOnPollinator,
                  thumbnail: !0,
                }),
              }),
            ],
          });
        }
        return (0, F.jsx)(`div`, {
          "data-learning-block-wide-width": `42rem`,
          className: `${N.visualization} text-token-text-primary flex h-full min-h-0 w-full min-w-0 items-center justify-center px-6 pb-4`,
          children: (0, F.jsxs)(`div`, {
            className: `relative flex h-full min-h-0 w-full max-w-[680px] flex-col`,
            children: [
              (0, F.jsx)(q, {
                ariaLabel: d,
                isSelf: c,
                layout: `compact`,
                stage: o,
              }),
              (0, F.jsx)(q, {
                ariaLabel: d,
                isSelf: c,
                layout: `wide`,
                stage: o,
              }),
              (0, F.jsx)(J, {
                pointerSide: `right`,
                style: { left: `0%`, top: `44%` },
                children: (0, F.jsx)(t, {
                  id: `learningBlock.flowerPollination.label.anther`,
                  defaultMessage: `Anther`,
                }),
              }),
              (0, F.jsx)(J, {
                pointerSide: `bottom`,
                style: { right: `1%`, top: `25%` },
                children: (0, F.jsx)(t, {
                  id: `learningBlock.flowerPollination.label.stigma`,
                  defaultMessage: `Stigma`,
                }),
              }),
              o === 3
                ? (0, F.jsxs)(F.Fragment, {
                    children: [
                      (0, F.jsx)(J, {
                        pointerSide: `left`,
                        style: { right: `0%`, top: `49%` },
                        children: (0, F.jsx)(t, {
                          id: `learningBlock.flowerPollination.label.style`,
                          defaultMessage: `Style`,
                        }),
                      }),
                      (0, F.jsx)(J, {
                        pointerSide: `left`,
                        style: { right: `0%`, bottom: `14%` },
                        children: (0, F.jsx)(t, {
                          id: `learningBlock.flowerPollination.label.ovaryOvule`,
                          defaultMessage: `Ovary · ovule`,
                        }),
                      }),
                    ],
                  })
                : null,
              (0, F.jsx)(`span`, {
                className: `text-token-text-secondary mt-1 w-full shrink-0 text-center text-xs font-semibold`,
                children: u,
              }),
            ],
          }),
        });
      }),
      (X = ({ values: e, setValues: n }) => {
        let i = r(),
          o = w(e);
        return (0, F.jsx)(l, {
          screenReaderContent: (0, F.jsx)(t, {
            id: `learningBlock.flowerPollination.controlsDescription`,
            defaultMessage: `Choose self- or cross-pollination, then step through the pollen-transfer sequence.`,
          }),
          children: (0, F.jsx)(f, {
            inputs: [
              {
                min: T.min,
                max: T.max,
                step: T.step,
                value: y(o.pollination_type),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.flowerPollination.control.type`,
                  defaultMessage: `Pollination type`,
                }),
                options: [
                  {
                    value: 0,
                    label: i.formatMessage({
                      id: `learningBlock.flowerPollination.control.self`,
                      defaultMessage: `Self`,
                    }),
                  },
                  {
                    value: 1,
                    label: i.formatMessage({
                      id: `learningBlock.flowerPollination.control.cross`,
                      defaultMessage: `Cross`,
                    }),
                  },
                ],
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, pollination_type: b(e) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: x.min,
                max: x.max,
                step: x.step,
                value: o.stage,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.flowerPollination.control.stage`,
                  defaultMessage: `Pollen-transfer stage`,
                }),
                ariaValueText: H(o.stage, i),
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, stage: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Z = ({ values: e }) => {
        let t = r(),
          { pollination_type: n, stage: i } = w(e);
        return (0, F.jsxs)(u, {
          reserveLines: 2,
          children: [
            (0, F.jsx)(c, { variant: `title`, children: H(i, t) }),
            (0, F.jsx)(c, { children: U(i, n, t) }),
          ],
        });
      }));
  }))();
}
Q();
export {
  Z as FlowerPollinationCaption,
  X as FlowerPollinationControls,
  Y as FlowerPollinationVisualization,
};
//# sourceMappingURL=visualization-1f01677fa709.js.map
