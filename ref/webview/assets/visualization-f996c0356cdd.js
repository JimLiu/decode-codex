import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./learning-block-image-icon-22e99e57012f.js";
import { n as g, t as _ } from "./svg-arrow-110061980a04.js";
import { n as v, t as y } from "./type-a2c1e373aef7.js";
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(
        `image-icon-whole-plant-v1@3x-9d92dc34899d.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var S;
function C() {
  return (C = e(() => {
    (x(), (S = { wholePlant: { colorMode: `semantic`, source: b } }));
  }))();
}
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (n(),
      a(),
      l(),
      f(),
      m(),
      g(),
      C(),
      y(),
      (w = i()),
      (T = [`root`, `stem`, `leaf`]),
      (E = [`xylem`, `phloem`]),
      (D = `var(--learning-block-color-companion)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = `var(--learning-block-color-primary)`),
      (A = `color-mix(in srgb, var(--learning-block-color-third) 72%, var(--text-primary))`),
      (j = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (M = (e) => ({
        organ:
          e.initial_organ === `stem` || e.initial_organ === `leaf`
            ? e.initial_organ
            : `root`,
        transport: e.initial_transport_tissue === `phloem` ? `phloem` : `xylem`,
      })),
      (N = (e, n) =>
        e.formatMessage(
          t(
            n === `root`
              ? {
                  id: `learningBlock.plantAnatomy.root`,
                  defaultMessage: `Root`,
                }
              : n === `stem`
                ? {
                    id: `learningBlock.plantAnatomy.stem`,
                    defaultMessage: `Stem`,
                  }
                : {
                    id: `learningBlock.plantAnatomy.leaf`,
                    defaultMessage: `Leaf`,
                  },
          ),
        )),
      (P = (e, n) =>
        e.formatMessage(
          t(
            n === `xylem`
              ? {
                  id: `learningBlock.plantAnatomy.xylem`,
                  defaultMessage: `Xylem`,
                }
              : {
                  id: `learningBlock.plantAnatomy.phloem`,
                  defaultMessage: `Phloem`,
                },
          ),
        )),
      (F = (e, t) =>
        t === `root`
          ? {
              title: e.formatMessage({
                id: `learningBlock.plantAnatomy.rootSection`,
                defaultMessage: `Root cross section`,
              }),
              dermal: e.formatMessage({
                id: `learningBlock.plantAnatomy.rootDermal`,
                defaultMessage: `Epidermis · root hairs`,
              }),
              ground: e.formatMessage({
                id: `learningBlock.plantAnatomy.rootGround`,
                defaultMessage: `Cortex · endodermis`,
              }),
              vascular: e.formatMessage({
                id: `learningBlock.plantAnatomy.rootVascular`,
                defaultMessage: `Central xylem · phloem`,
              }),
            }
          : t === `stem`
            ? {
                title: e.formatMessage({
                  id: `learningBlock.plantAnatomy.stemSection`,
                  defaultMessage: `Stem cross section`,
                }),
                dermal: e.formatMessage({
                  id: `learningBlock.plantAnatomy.stemDermal`,
                  defaultMessage: `Outer epidermis`,
                }),
                ground: e.formatMessage({
                  id: `learningBlock.plantAnatomy.stemGround`,
                  defaultMessage: `Ground tissue`,
                }),
                vascular: e.formatMessage({
                  id: `learningBlock.plantAnatomy.stemVascular`,
                  defaultMessage: `Bundles: xylem in · phloem out`,
                }),
              }
            : {
                title: e.formatMessage({
                  id: `learningBlock.plantAnatomy.leafSection`,
                  defaultMessage: `Leaf cross section`,
                }),
                dermal: e.formatMessage({
                  id: `learningBlock.plantAnatomy.leafDermal`,
                  defaultMessage: `Cuticle · epidermis · guard cells + stoma`,
                }),
                ground: e.formatMessage({
                  id: `learningBlock.plantAnatomy.leafGround`,
                  defaultMessage: `Palisade · spongy mesophyll`,
                }),
                vascular: e.formatMessage({
                  id: `learningBlock.plantAnatomy.leafVascular`,
                  defaultMessage: `Vein: xylem over phloem`,
                }),
              }),
      (I = ({ organ: e, transport: t, thumbnail: n }) => {
        let r = t === `xylem` ? k : A,
          i = e === `leaf` ? 55 : e === `stem` ? 117 : 201;
        return (0, w.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 150 250`,
          children: [
            (0, w.jsx)(`path`, {
              d: `M16 166H136`,
              stroke: `var(--border-light)`,
              strokeWidth: `2`,
            }),
            n
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(`path`, {
                      d: `M75 173C74 141 77 116 76 91C75 70 79 50 80 31`,
                      fill: `none`,
                      stroke: O,
                      strokeLinecap: `round`,
                      strokeWidth: `13`,
                    }),
                    (0, w.jsx)(`path`, {
                      d: `M77 85C57 79 38 64 26 43C47 40 68 54 77 70Z`,
                      fill: O,
                    }),
                    (0, w.jsx)(`path`, {
                      d: `M78 117C101 110 119 95 129 77C107 75 88 86 78 101Z`,
                      fill: O,
                    }),
                    (0, w.jsx)(`path`, {
                      d: `M79 55C94 45 107 31 112 16C96 17 82 29 78 43Z`,
                      fill: O,
                    }),
                    (0, w.jsx)(`path`, {
                      d: `M75 171C76 191 79 209 75 235M74 193C61 201 57 213 53 226M77 199C89 203 94 215 98 230M76 215C68 220 65 230 64 240`,
                      fill: `none`,
                      stroke: O,
                      strokeLinecap: `round`,
                      strokeWidth: `8`,
                    }),
                  ],
                })
              : (0, w.jsx)(h, { asset: S.wholePlant, width: 150, height: 250 }),
            (0, w.jsx)(`path`, {
              d: `M75 238C76 213 76 191 76 168C77 133 77 95 79 45M77 74C62 65 44 53 30 46M78 101C93 93 111 84 126 80`,
              fill: `none`,
              stroke: r,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `3.5`,
            }),
            t === `xylem`
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(_, {
                      anchor: { x: 77, y: 164 },
                      toward: { x: 77, y: 126 },
                      size: 10,
                      color: r,
                      strokeWidth: 2.5,
                    }),
                    (0, w.jsx)(_, {
                      anchor: { x: 77, y: 84 },
                      toward: { x: 40, y: 54 },
                      size: 10,
                      color: r,
                      strokeWidth: 2.5,
                    }),
                  ],
                })
              : (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(_, {
                      anchor: { x: 45, y: 58 },
                      toward: { x: 75, y: 82 },
                      size: 10,
                      color: r,
                      strokeWidth: 2.5,
                    }),
                    (0, w.jsx)(_, {
                      anchor: { x: 77, y: 110 },
                      toward: { x: 77, y: 157 },
                      size: 10,
                      color: r,
                      strokeWidth: 2.5,
                    }),
                    (0, w.jsx)(_, {
                      anchor: { x: 76, y: 185 },
                      toward: { x: 56, y: 222 },
                      size: 10,
                      color: r,
                      strokeWidth: 2.5,
                    }),
                    (0, w.jsx)(_, {
                      anchor: { x: 77, y: 111 },
                      toward: { x: 80, y: 48 },
                      size: 10,
                      color: r,
                      strokeWidth: 2.5,
                    }),
                  ],
                }),
            (0, w.jsx)(`circle`, {
              cx: `77`,
              cy: i,
              r: `15`,
              fill: `none`,
              stroke: r,
              strokeDasharray: `3 3`,
              strokeWidth: `2`,
            }),
            (0, w.jsx)(`circle`, {
              cx: `77`,
              cy: i,
              r: `19`,
              fill: `none`,
              stroke: j,
              strokeWidth: `2`,
              opacity: `0.7`,
            }),
          ],
        });
      }),
      (L = ({ transport: e }) =>
        (0, w.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 300 170`,
          children: [
            Array.from({ length: 18 }, (e, t) => {
              let n = (t * Math.PI * 2) / 18;
              return (0, w.jsx)(
                `path`,
                {
                  d: `M${150 + Math.cos(n) * 73} ${85 + Math.sin(n) * 73}L${150 + Math.cos(n) * 81} ${85 + Math.sin(n) * 81}`,
                  fill: `none`,
                  stroke: D,
                  strokeLinecap: `round`,
                  strokeWidth: `2`,
                },
                t,
              );
            }),
            (0, w.jsx)(`circle`, {
              cx: `150`,
              cy: `85`,
              r: `71`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 13%, var(--bg-primary))`,
              stroke: D,
              strokeWidth: `5`,
            }),
            (0, w.jsx)(`circle`, {
              cx: `150`,
              cy: `85`,
              r: `42`,
              fill: `none`,
              stroke: O,
              strokeDasharray: `4 3`,
              strokeWidth: `4`,
            }),
            (0, w.jsx)(`path`, {
              d: `M150 51L158 74L181 85L158 96L150 119L142 96L119 85L142 74Z`,
              fill: k,
              opacity: e === `xylem` ? 1 : 0.42,
              stroke: j,
              strokeWidth: `2`,
            }),
            [0, 1, 2, 3].map((t) => {
              let n = Math.PI / 4 + (t * Math.PI) / 2;
              return (0, w.jsx)(
                `circle`,
                {
                  cx: 150 + Math.cos(n) * 26,
                  cy: 85 + Math.sin(n) * 26,
                  r: `8`,
                  fill: A,
                  opacity: e === `phloem` ? 1 : 0.45,
                  stroke: j,
                  strokeWidth: `2`,
                },
                t,
              );
            }),
            e === `xylem`
              ? (0, w.jsx)(_, {
                  anchor: { x: 52, y: 86 },
                  toward: { x: 116, y: 86 },
                  size: 11,
                  color: k,
                  strokeWidth: 3,
                })
              : (0, w.jsx)(_, {
                  anchor: { x: 169, y: 67 },
                  toward: { x: 112, y: 44 },
                  size: 11,
                  color: A,
                  strokeWidth: 3,
                }),
          ],
        })),
      (R = ({ transport: e }) =>
        (0, w.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 300 170`,
          children: [
            (0, w.jsx)(`circle`, {
              cx: `150`,
              cy: `85`,
              r: `72`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 13%, var(--bg-primary))`,
              stroke: D,
              strokeWidth: `5`,
            }),
            (0, w.jsx)(`circle`, {
              cx: `150`,
              cy: `85`,
              r: `22`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 24%, var(--bg-primary))`,
            }),
            Array.from({ length: 9 }, (t, n) => {
              let r = -Math.PI / 2 + (n * Math.PI * 2) / 9,
                i = Math.cos(r),
                a = Math.sin(r);
              return (0, w.jsxs)(
                `g`,
                {
                  children: [
                    (0, w.jsx)(`ellipse`, {
                      cx: 150 + i * 49,
                      cy: 85 + a * 49,
                      rx: `14`,
                      ry: `18`,
                      transform: `rotate(${(r * 180) / Math.PI + 90} ${150 + i * 49} ${85 + a * 49})`,
                      fill: j,
                      opacity: `0.82`,
                    }),
                    (0, w.jsx)(`circle`, {
                      cx: 150 + i * 42,
                      cy: 85 + a * 42,
                      r: `8`,
                      fill: k,
                      opacity: e === `xylem` ? 1 : 0.4,
                      stroke: j,
                      strokeWidth: `2`,
                    }),
                    (0, w.jsx)(`circle`, {
                      cx: 150 + i * 55,
                      cy: 85 + a * 55,
                      r: `7`,
                      fill: A,
                      opacity: e === `phloem` ? 1 : 0.42,
                      stroke: j,
                      strokeWidth: `2`,
                    }),
                  ],
                },
                n,
              );
            }),
          ],
        })),
      (z = ({ transport: e }) =>
        (0, w.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 300 170`,
          children: [
            (0, w.jsx)(`path`, {
              d: `M22 34H278`,
              fill: `none`,
              stroke: D,
              strokeLinecap: `round`,
              strokeWidth: `4`,
            }),
            (0, w.jsx)(`rect`, {
              x: `24`,
              y: `39`,
              width: `252`,
              height: `16`,
              rx: `7`,
              fill: `color-mix(in srgb, var(--learning-block-color-companion) 28%, var(--bg-primary))`,
              stroke: D,
              strokeWidth: `2`,
            }),
            (0, w.jsx)(`rect`, {
              x: `25`,
              y: `57`,
              width: `250`,
              height: `40`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 20%, var(--bg-primary))`,
            }),
            Array.from({ length: 13 }, (e, t) =>
              (0, w.jsx)(
                `ellipse`,
                {
                  cx: 38 + t * 19,
                  cy: `76`,
                  rx: `6.5`,
                  ry: `17`,
                  fill: O,
                  opacity: `0.65`,
                },
                t,
              ),
            ),
            (0, w.jsx)(`rect`, {
              x: `25`,
              y: `98`,
              width: `250`,
              height: `36`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 12%, var(--bg-primary))`,
            }),
            [45, 76, 106, 194, 224, 253].map((e, t) =>
              (0, w.jsx)(
                `ellipse`,
                {
                  cx: e,
                  cy: 113 + (t % 2) * 8,
                  rx: `12`,
                  ry: `7`,
                  fill: O,
                  opacity: `0.42`,
                },
                e,
              ),
            ),
            (0, w.jsx)(`ellipse`, {
              cx: `151`,
              cy: `105`,
              rx: `32`,
              ry: `28`,
              fill: j,
              stroke: O,
              strokeWidth: `2`,
            }),
            (0, w.jsx)(`ellipse`, {
              cx: `151`,
              cy: `97`,
              rx: `22`,
              ry: `9`,
              fill: k,
              opacity: e === `xylem` ? 1 : 0.42,
            }),
            (0, w.jsx)(`ellipse`, {
              cx: `151`,
              cy: `115`,
              rx: `19`,
              ry: `8`,
              fill: A,
              opacity: e === `phloem` ? 1 : 0.44,
            }),
            (0, w.jsx)(`path`, {
              d: `M25 143H113M188 143H275`,
              fill: `none`,
              stroke: D,
              strokeLinecap: `round`,
              strokeWidth: `12`,
              opacity: `0.52`,
            }),
            (0, w.jsx)(`ellipse`, {
              cx: `135`,
              cy: `143`,
              rx: `20`,
              ry: `9`,
              transform: `rotate(-14 135 143)`,
              fill: D,
              opacity: `0.85`,
            }),
            (0, w.jsx)(`ellipse`, {
              cx: `166`,
              cy: `143`,
              rx: `20`,
              ry: `9`,
              transform: `rotate(14 166 143)`,
              fill: D,
              opacity: `0.85`,
            }),
            (0, w.jsx)(`path`, {
              d: `M146 143Q151 148 156 143`,
              fill: `none`,
              stroke: j,
              strokeLinecap: `round`,
              strokeWidth: `3`,
            }),
            e === `xylem`
              ? (0, w.jsx)(_, {
                  anchor: { x: 130, y: 97 },
                  toward: { x: 78, y: 77 },
                  size: 11,
                  color: k,
                  strokeWidth: 3,
                })
              : (0, w.jsx)(_, {
                  anchor: { x: 231, y: 118 },
                  toward: { x: 173, y: 115 },
                  size: 11,
                  color: A,
                  strokeWidth: 3,
                }),
          ],
        })),
      (B = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          { organ: a, transport: o } = M(e),
          s = F(i, a),
          c = n === `thumbnail`,
          l = P(i, o),
          u = i.formatMessage(
            t(
              o === `xylem`
                ? {
                    id: `learningBlock.plantAnatomy.xylemRoute`,
                    defaultMessage: `water and minerals from roots to leaves`,
                  }
                : {
                    id: `learningBlock.plantAnatomy.phloemRoute`,
                    defaultMessage: `sugars from a source leaf to growing or storage tissues`,
                  },
            ),
          ),
          d = i.formatMessage(
            {
              id: `learningBlock.plantAnatomy.visualAria`,
              defaultMessage: `{section}. Dermal: {dermal}. Ground: {ground}. Vascular: {vascular}. {tissue} carries {route}.`,
            },
            {
              section: s.title,
              dermal: s.dermal,
              ground: s.ground,
              vascular: s.vascular,
              tissue: l,
              route: u,
            },
          );
        if (c) {
          let e = i.formatMessage(
            {
              id: `learningBlock.plantAnatomy.thumbnailAria`,
              defaultMessage: `Plant with {organ} highlighted. {tissue} carries {route}.`,
            },
            { organ: N(i, a), tissue: l, route: u },
          );
          return (0, w.jsx)(`div`, {
            "aria-label": e,
            className: `text-token-text-primary mx-auto w-full`,
            role: `img`,
            style: { height: 76 },
            children: (0, w.jsx)(I, { organ: a, transport: o, thumbnail: !0 }),
          });
        }
        return (0, w.jsx)(`div`, {
          "aria-label": d,
          className: `text-token-text-primary mx-auto flex w-full items-center justify-center px-6 pb-6`,
          "data-learning-block-time-loop": ``,
          role: `img`,
          style: { height: 304, maxWidth: 720 },
          children: (0, w.jsxs)(`div`, {
            className: `flex h-full min-h-0 w-full flex-col gap-3`,
            children: [
              (0, w.jsxs)(`div`, {
                className: `grid min-h-0 flex-1 items-center gap-3 sm:gap-6`,
                style: {
                  gridTemplateColumns: `minmax(64px, 0.68fr) minmax(132px, 1.32fr)`,
                },
                children: [
                  (0, w.jsxs)(`div`, {
                    className: `relative h-full min-w-0`,
                    children: [
                      (0, w.jsx)(`div`, {
                        className: `absolute inset-0`,
                        children: (0, w.jsx)(I, {
                          organ: a,
                          transport: o,
                          thumbnail: !1,
                        }),
                      }),
                      (0, w.jsx)(`span`, {
                        className: `text-token-text-secondary absolute top-0 left-0 text-xs font-semibold`,
                        children: i.formatMessage({
                          id: `learningBlock.plantAnatomy.shoot`,
                          defaultMessage: `Shoot`,
                        }),
                      }),
                      (0, w.jsx)(`span`, {
                        className: `text-token-text-secondary absolute start-0 bottom-0 text-xs font-semibold`,
                        children: i.formatMessage({
                          id: `learningBlock.plantAnatomy.rootSystem`,
                          defaultMessage: `Root system`,
                        }),
                      }),
                    ],
                  }),
                  (0, w.jsxs)(`div`, {
                    className: `flex h-full min-h-0 min-w-0 flex-col`,
                    children: [
                      (0, w.jsx)(`div`, {
                        className: `text-token-text-primary shrink-0 text-xs font-semibold`,
                        children: s.title,
                      }),
                      (0, w.jsx)(`div`, {
                        className: `relative min-h-0 flex-1`,
                        children: (0, w.jsx)(`div`, {
                          className: `absolute inset-0`,
                          children:
                            a === `root`
                              ? (0, w.jsx)(L, { transport: o })
                              : a === `stem`
                                ? (0, w.jsx)(R, { transport: o })
                                : (0, w.jsx)(z, { transport: o }),
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              (0, w.jsxs)(`div`, {
                className: `grid shrink-0 gap-y-1 text-xs leading-4`,
                children: [
                  (0, w.jsxs)(`div`, {
                    className: `text-token-text-secondary flex min-w-0 items-start gap-1.5`,
                    children: [
                      (0, w.jsx)(`span`, {
                        className: `mt-1 h-2 w-2 shrink-0 rounded-full`,
                        style: { backgroundColor: D },
                      }),
                      (0, w.jsx)(`span`, {
                        className: `font-semibold`,
                        children: i.formatMessage({
                          id: `learningBlock.plantAnatomy.dermal`,
                          defaultMessage: `Dermal`,
                        }),
                      }),
                      (0, w.jsx)(`span`, {
                        className: `min-w-0`,
                        children: s.dermal,
                      }),
                    ],
                  }),
                  (0, w.jsxs)(`div`, {
                    className: `text-token-text-secondary flex min-w-0 items-start gap-1.5`,
                    children: [
                      (0, w.jsx)(`span`, {
                        className: `mt-1 h-2 w-2 shrink-0 rounded-full`,
                        style: { backgroundColor: O },
                      }),
                      (0, w.jsx)(`span`, {
                        className: `font-semibold`,
                        children: i.formatMessage({
                          id: `learningBlock.plantAnatomy.ground`,
                          defaultMessage: `Ground`,
                        }),
                      }),
                      (0, w.jsx)(`span`, {
                        className: `min-w-0`,
                        children: s.ground,
                      }),
                    ],
                  }),
                  (0, w.jsxs)(`div`, {
                    className: `text-token-text-secondary flex min-w-0 items-start gap-1.5`,
                    children: [
                      (0, w.jsx)(`span`, {
                        className: `mt-1 h-2 w-2 shrink-0 rounded-full`,
                        style: { backgroundColor: o === `xylem` ? k : A },
                      }),
                      (0, w.jsx)(`span`, {
                        className: `font-semibold`,
                        children: i.formatMessage({
                          id: `learningBlock.plantAnatomy.vascular`,
                          defaultMessage: `Vascular`,
                        }),
                      }),
                      (0, w.jsx)(`span`, {
                        className: `min-w-0`,
                        children: s.vascular,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (V = ({ values: e, setValues: t }) => {
        let n = r(),
          { organ: i, transport: a } = M(e),
          o = u([
            { value: 0, label: N(n, `root`) },
            { value: 1, label: N(n, `stem`) },
            { value: 2, label: N(n, `leaf`) },
          ]),
          c = u([
            { value: 0, label: P(n, `xylem`) },
            { value: 1, label: P(n, `phloem`) },
          ]);
        return (0, w.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.plantAnatomy.controlsHelp`,
            defaultMessage: `Select an organ to compare its anatomy, then select a vascular tissue to trace what it transports.`,
          }),
          children: (0, w.jsx)(p, {
            inputs: [
              d(`initial_organ`, { min: 0, max: 2, step: 1 }, e, t, {
                options: o,
                optionLabelFormat: `text`,
                value: T.indexOf(i),
                variable: n.formatMessage({
                  id: `learningBlock.plantAnatomy.organControl`,
                  defaultMessage: `Organ`,
                }),
                variableFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.plantAnatomy.organAria`,
                  defaultMessage: `Plant organ`,
                }),
                mapValue: (e) =>
                  T[e] ?? v.parameters.initial_organ.defaultValue,
              }),
              d(`initial_transport_tissue`, { min: 0, max: 1, step: 1 }, e, t, {
                options: c,
                optionLabelFormat: `text`,
                value: E.indexOf(a),
                variable: n.formatMessage({
                  id: `learningBlock.plantAnatomy.transportControl`,
                  defaultMessage: `Transport`,
                }),
                variableFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.plantAnatomy.transportAria`,
                  defaultMessage: `Vascular transport tissue`,
                }),
                mapValue: (e) =>
                  E[e] ?? v.parameters.initial_transport_tissue.defaultValue,
              }),
            ],
          }),
        });
      }),
      (H = ({ values: e }) => {
        let n = r(),
          { organ: i, transport: a } = M(e),
          s = n.formatMessage(
            t(
              i === `root` && a === `xylem`
                ? {
                    id: `learningBlock.plantAnatomy.rootXylemTakeaway`,
                    defaultMessage: `Root hairs absorb water + minerals; xylem carries them toward the shoot`,
                  }
                : i === `root`
                  ? {
                      id: `learningBlock.plantAnatomy.rootPhloemTakeaway`,
                      defaultMessage: `Root hairs absorb water + minerals; phloem brings sugars to growing or storage roots`,
                    }
                  : i === `stem` && a === `xylem`
                    ? {
                        id: `learningBlock.plantAnatomy.stemXylemTakeaway`,
                        defaultMessage: `Stem bundles support the shoot and carry water + minerals upward in xylem`,
                      }
                    : i === `stem`
                      ? {
                          id: `learningBlock.plantAnatomy.stemPhloemTakeaway`,
                          defaultMessage: `Stem bundles support the shoot and move sugars from sources to sinks in phloem`,
                        }
                      : a === `xylem`
                        ? {
                            id: `learningBlock.plantAnatomy.leafXylemTakeaway`,
                            defaultMessage: `Xylem supplies water + minerals to leaf tissues; mesophyll captures light`,
                          }
                        : {
                            id: `learningBlock.plantAnatomy.leafPhloemTakeaway`,
                            defaultMessage: `Mesophyll produces sugars; the vein loads phloem for growing or storage tissues`,
                          },
            ),
          );
        return (0, w.jsx)(c, {
          reserveLines: 2,
          children: (0, w.jsx)(o, { content: s }),
        });
      }));
  }))();
}
U();
export { H as Caption, V as Controls, B as Visualization };
//# sourceMappingURL=visualization-f996c0356cdd.js.map
