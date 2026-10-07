import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as g,
  o as _,
  u as v,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as y, t as b } from "./learning-block-path-6cee608f096f.js";
import {
  a as x,
  i as S,
  n as C,
  o as w,
  r as T,
  t as E,
} from "./model-6d0fe1644e34.js";
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      v(),
      y(),
      x(),
      (D = a()),
      (O = `var(--learning-block-accent)`),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-secondary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (N = 600),
      (P = 300),
      (F = t({
        secretion: {
          id: `learningBlock.endomembranePathway.destination.secretion`,
          defaultMessage: `Secrete`,
        },
        membrane: {
          id: `learningBlock.endomembranePathway.destination.membrane`,
          defaultMessage: `Membrane`,
        },
        lysosome: {
          id: `learningBlock.endomembranePathway.destination.lysosome`,
          defaultMessage: `Lysosome`,
        },
        secretionAria: {
          id: `learningBlock.endomembranePathway.destination.secretionAria`,
          defaultMessage: `Soluble secretory protein`,
        },
        membraneAria: {
          id: `learningBlock.endomembranePathway.destination.membraneAria`,
          defaultMessage: `Integral plasma-membrane protein`,
        },
        lysosomeAria: {
          id: `learningBlock.endomembranePathway.destination.lysosomeAria`,
          defaultMessage: `Soluble lysosomal protein`,
        },
        destinationLabel: {
          id: `learningBlock.endomembranePathway.controls.destinationLabel`,
          defaultMessage: `Cargo`,
        },
        stageRoughEr: {
          id: `learningBlock.endomembranePathway.stage.roughEr`,
          defaultMessage: `Rough ER`,
        },
        stageCis: {
          id: `learningBlock.endomembranePathway.stage.cis`,
          defaultMessage: `Transport to cis Golgi`,
        },
        stageGolgi: {
          id: `learningBlock.endomembranePathway.stage.golgi`,
          defaultMessage: `Golgi processing and sorting`,
        },
        stageOutgoing: {
          id: `learningBlock.endomembranePathway.stage.outgoing`,
          defaultMessage: `Outgoing vesicle`,
        },
        stageDelivery: {
          id: `learningBlock.endomembranePathway.stage.delivery`,
          defaultMessage: `Delivery`,
        },
        nucleus: {
          id: `learningBlock.endomembranePathway.label.nucleus`,
          defaultMessage: `Nucleus`,
        },
        roughEr: {
          id: `learningBlock.endomembranePathway.label.roughEr`,
          defaultMessage: `Rough ER + ribosomes`,
        },
        erVesicle: {
          id: `learningBlock.endomembranePathway.label.erVesicle`,
          defaultMessage: `ER vesicle`,
        },
        cisGolgi: {
          id: `learningBlock.endomembranePathway.label.cisGolgi`,
          defaultMessage: `cis Golgi`,
        },
        golgiLabel: {
          id: `learningBlock.endomembranePathway.label.golgi`,
          defaultMessage: `Golgi`,
        },
        transGolgi: {
          id: `learningBlock.endomembranePathway.label.transGolgi`,
          defaultMessage: `trans Golgi`,
        },
        outgoingVesicle: {
          id: `learningBlock.endomembranePathway.label.outgoingVesicle`,
          defaultMessage: `Outgoing vesicle`,
        },
        lysosomeLabel: {
          id: `learningBlock.endomembranePathway.label.lysosome`,
          defaultMessage: `Lysosome`,
        },
        plasmaMembrane: {
          id: `learningBlock.endomembranePathway.label.plasmaMembrane`,
          defaultMessage: `Plasma membrane`,
        },
        outside: {
          id: `learningBlock.endomembranePathway.label.outside`,
          defaultMessage: `Outside`,
        },
        roughErTitle: {
          id: `learningBlock.endomembranePathway.caption.roughErTitle`,
          defaultMessage: `Rough ER entry`,
        },
        roughErSoluble: {
          id: `learningBlock.endomembranePathway.caption.roughErSoluble`,
          defaultMessage: `A bound ribosome feeds the soluble protein into the ER lumen, away from the cytosol.`,
        },
        roughErMembrane: {
          id: `learningBlock.endomembranePathway.caption.roughErMembrane`,
          defaultMessage: `A bound ribosome inserts the protein into the ER membrane, with its marked luminal face inside.`,
        },
        cisTitle: {
          id: `learningBlock.endomembranePathway.caption.cisTitle`,
          defaultMessage: `Transport to cis Golgi`,
        },
        cisSoluble: {
          id: `learningBlock.endomembranePathway.caption.cisSoluble`,
          defaultMessage: `The ER vesicle fuses with the receiving cis face while the soluble cargo stays enclosed.`,
        },
        cisMembrane: {
          id: `learningBlock.endomembranePathway.caption.cisMembrane`,
          defaultMessage: `The ER vesicle fuses with the receiving cis face while the protein stays embedded.`,
        },
        golgiTitle: {
          id: `learningBlock.endomembranePathway.caption.golgiTitle`,
          defaultMessage: `Golgi processing and sorting`,
        },
        golgi: {
          id: `learningBlock.endomembranePathway.caption.golgi`,
          defaultMessage: `The cargo moves from cis to trans Golgi, where it is modified and sorted.`,
        },
        outgoingTitle: {
          id: `learningBlock.endomembranePathway.caption.outgoingTitle`,
          defaultMessage: `Outgoing vesicle`,
        },
        outgoingSecretion: {
          id: `learningBlock.endomembranePathway.caption.outgoingSecretion`,
          defaultMessage: `A trans-Golgi vesicle carries the soluble cargo toward the cell surface, enclosed from the cytosol.`,
        },
        outgoingMembrane: {
          id: `learningBlock.endomembranePathway.caption.outgoingMembrane`,
          defaultMessage: `A trans-Golgi vesicle carries the embedded protein toward the plasma membrane without flipping it.`,
        },
        outgoingLysosome: {
          id: `learningBlock.endomembranePathway.caption.outgoingLysosome`,
          defaultMessage: `A trans-Golgi vesicle carries the soluble cargo toward a lysosome, enclosed from the cytosol.`,
        },
        secretionTitle: {
          id: `learningBlock.endomembranePathway.caption.secretionTitle`,
          defaultMessage: `Secretion`,
        },
        deliverySecretion: {
          id: `learningBlock.endomembranePathway.caption.deliverySecretion`,
          defaultMessage: `Vesicle fusion opens its lumen to the exterior and releases the soluble cargo outside the cell.`,
        },
        membraneTitle: {
          id: `learningBlock.endomembranePathway.caption.membraneTitle`,
          defaultMessage: `Plasma-membrane delivery`,
        },
        deliveryMembrane: {
          id: `learningBlock.endomembranePathway.caption.deliveryMembrane`,
          defaultMessage: `Vesicle fusion adds the protein to the plasma membrane; its former luminal face now points outside.`,
        },
        lysosomeTitle: {
          id: `learningBlock.endomembranePathway.caption.lysosomeTitle`,
          defaultMessage: `Lysosomal delivery`,
        },
        deliveryLysosome: {
          id: `learningBlock.endomembranePathway.caption.deliveryLysosome`,
          defaultMessage: `Vesicle fusion leaves the soluble cargo inside the lysosome, separated from the cytosol.`,
        },
        visualizationAria: {
          id: `learningBlock.endomembranePathway.visualizationAria`,
          defaultMessage: `{title}. {sentence}`,
        },
      })),
      (I = [
        F.stageRoughEr,
        F.stageCis,
        F.stageGolgi,
        F.stageOutgoing,
        F.stageDelivery,
      ]),
      (L = {
        roughErSoluble: { title: F.roughErTitle, sentence: F.roughErSoluble },
        roughErMembrane: { title: F.roughErTitle, sentence: F.roughErMembrane },
        cisSoluble: { title: F.cisTitle, sentence: F.cisSoluble },
        cisMembrane: { title: F.cisTitle, sentence: F.cisMembrane },
        golgi: { title: F.golgiTitle, sentence: F.golgi },
        outgoingSecretion: {
          title: F.outgoingTitle,
          sentence: F.outgoingSecretion,
        },
        outgoingMembrane: {
          title: F.outgoingTitle,
          sentence: F.outgoingMembrane,
        },
        outgoingLysosome: {
          title: F.outgoingTitle,
          sentence: F.outgoingLysosome,
        },
        deliverySecretion: {
          title: F.secretionTitle,
          sentence: F.deliverySecretion,
        },
        deliveryMembrane: {
          title: F.membraneTitle,
          sentence: F.deliveryMembrane,
        },
        deliveryLysosome: {
          title: F.lysosomeTitle,
          sentence: F.deliveryLysosome,
        },
      }),
      (R = (e, t) => {
        let n = L[S(e)];
        return { title: t(n.title), sentence: t(n.sentence) };
      }),
      (z = ({
        children: e,
        x: t,
        y: n,
        active: r = !1,
        align: i = `center`,
        vertical: a = !1,
      }) =>
        (0, D.jsx)(_, {
          "aria-hidden": !0,
          bodyHeight: 18,
          className: `pointer-events-none absolute z-10 -translate-y-1/2`,
          contentClassName: r
            ? `text-xs font-semibold text-token-text-primary`
            : `text-xs text-token-text-secondary`,
          fill: M,
          paddingX: 3,
          style: {
            left: `${(t / N) * 100}%`,
            top: `${(n / P) * 100}%`,
            transform: `${i === `left` ? `translateY(-50%)` : i === `right` ? `translate(-100%, -50%)` : `translate(-50%, -50%)`}${a ? ` rotate(90deg)` : ``}`,
          },
          ...g,
          children: e,
        })),
      (B = ({ x: e, y: t, compact: n = !1 }) =>
        (0, D.jsxs)(`g`, {
          transform: `translate(${e} ${t})`,
          children: [
            (0, D.jsx)(`circle`, {
              r: n ? 6 : 8,
              fill: O,
              stroke: M,
              strokeWidth: n ? 1.5 : 2,
            }),
            (0, D.jsx)(`circle`, {
              cx: n ? -1.5 : -2,
              cy: n ? -1.5 : -2,
              r: `1.5`,
              fill: M,
            }),
          ],
        })),
      (V = ({ x: e, y: t, angle: n = 0, compact: r = !1 }) => {
        let i = r ? 9 : 14,
          a = r ? 3.5 : 5;
        return (0, D.jsxs)(`g`, {
          transform: `translate(${e} ${t}) rotate(${n})`,
          children: [
            (0, D.jsx)(`path`, {
              d: `M0 -${i} L0 ${i} M-${a} -${i - 2} L${a} -${i - 2}`,
              fill: `none`,
              stroke: O,
              strokeLinecap: `round`,
              strokeWidth: r ? 2.6 : 3.5,
            }),
            (0, D.jsx)(`circle`, {
              cx: `0`,
              cy: i - 1,
              r: r ? 3.5 : 5,
              fill: O,
              stroke: M,
              strokeWidth: r ? 1 : 1.5,
            }),
          ],
        });
      }),
      (H = ({ x: e, y: t, active: n }) =>
        (0, D.jsx)(`circle`, {
          cx: e,
          cy: t,
          r: `24`,
          fill: M,
          stroke: n ? O : A,
          strokeWidth: n ? 3.5 : 2.75,
          opacity: n ? 1 : 0.9,
        })),
      (U = (e, t) => {
        let n = e === `plasma membrane`;
        return t === 0
          ? n
            ? { x: 154, y: 153, angle: 0 }
            : { x: 156, y: 145, angle: 0 }
          : t === 1
            ? n
              ? { x: 226, y: 116, angle: 0 }
              : { x: 226, y: 140, angle: 0 }
            : t === 2
              ? n
                ? { x: 361, y: 194, angle: 0 }
                : { x: 328, y: 165, angle: 0 }
              : t === 3
                ? e === `lysosome`
                  ? { x: 415, y: 243, angle: 0 }
                  : n
                    ? { x: 430, y: 121, angle: 0 }
                    : { x: 430, y: 145, angle: 0 }
                : e === `lysosome`
                  ? { x: 481, y: 245, angle: 0 }
                  : n
                    ? { x: 520, y: 145, angle: -90 }
                    : { x: 565, y: 145, angle: 0 };
      }),
      (W = ({ state: e, ariaLabel: t }) => {
        let n = e.cargo_destination === `lysosome`,
          r = e.cargo_destination === `plasma membrane`,
          i =
            e.stageIndex === 0
              ? r
                ? { x: 23, y: 36, angle: 0 }
                : { x: 24, y: 41, angle: 0 }
              : e.stageIndex === 1
                ? r
                  ? { x: 42, y: 35, angle: 0 }
                  : { x: 42, y: 45, angle: 0 }
                : e.stageIndex === 2
                  ? r
                    ? { x: 64, y: 57, angle: 0 }
                    : { x: 58, y: 51, angle: 0 }
                  : e.stageIndex === 3
                    ? n
                      ? { x: 69, y: 76, angle: 0 }
                      : r
                        ? { x: 74, y: 34, angle: 0 }
                        : { x: 74, y: 44, angle: 0 }
                    : n
                      ? { x: 87, y: 77, angle: 0 }
                      : r
                        ? { x: 91, y: 44, angle: -90 }
                        : { x: 97, y: 44, angle: 0 };
        return (0, D.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-1`,
          role: `img`,
          "aria-label": t,
          children: (0, D.jsxs)(`svg`, {
            "aria-hidden": !0,
            viewBox: `0 0 108 108`,
            className: `h-full w-full`,
            children: [
              (0, D.jsx)(`path`, {
                d: `M6 21 C15 12 31 15 37 25 M7 33 C17 26 30 29 37 36 M7 45 C18 39 31 42 37 48 M7 57 C19 51 31 54 37 60`,
                fill: `none`,
                stroke: k,
                strokeLinecap: `round`,
                strokeWidth: `3.5`,
              }),
              [12, 21, 30].map((e) =>
                (0, D.jsx)(
                  `circle`,
                  { cx: e, cy: e === 21 ? 48 : 37, r: `1.7`, fill: j },
                  e,
                ),
              ),
              (0, D.jsx)(`circle`, {
                cx: `42`,
                cy: `45`,
                r: `10`,
                fill: M,
                stroke: e.stageIndex === 1 ? O : A,
                strokeWidth: `2.5`,
              }),
              [34, 43, 52, 61].map((e, t) =>
                (0, D.jsx)(
                  `ellipse`,
                  {
                    cx: `59`,
                    cy: e,
                    rx: 13 - Math.abs(1.5 - t),
                    ry: `3.5`,
                    fill: M,
                    stroke: j,
                    strokeWidth: `2.2`,
                  },
                  e,
                ),
              ),
              (0, D.jsx)(b, {
                path: `M59 33 L59 64`,
                endTangent: { from: { x: 59, y: 58 }, to: { x: 59, y: 64 } },
                color: e.stageIndex >= 2 ? O : A,
                strokeWidth: 2.5,
                dashArray: `2 3`,
                variant: `roundedArrowAccent`,
              }),
              (0, D.jsx)(b, {
                path: n
                  ? `M66 64 C73 67 74 72 78 76`
                  : `M66 64 C75 64 69 48 77 44`,
                endTangent: n
                  ? { from: { x: 74, y: 72 }, to: { x: 78, y: 76 } }
                  : { from: { x: 71, y: 49 }, to: { x: 77, y: 44 } },
                color: e.stageIndex >= 3 ? O : A,
                strokeWidth: 2.5,
                variant: `roundedArrowAccent`,
              }),
              n
                ? (0, D.jsx)(`ellipse`, {
                    cx: `87`,
                    cy: `77`,
                    rx: `13`,
                    ry: `10`,
                    fill: M,
                    stroke: e.stageIndex === 4 ? O : j,
                    strokeWidth: `2.5`,
                  })
                : (0, D.jsx)(`path`, {
                    d: `M91 15 L91 93`,
                    fill: `none`,
                    stroke: k,
                    strokeLinecap: `round`,
                    strokeWidth: `3.5`,
                  }),
              r
                ? (0, D.jsx)(V, { ...i, compact: !0 })
                : (0, D.jsx)(B, { x: i.x, y: i.y, compact: !0 }),
            ],
          }),
        });
      }),
      (G = ({ values: e, presentationMode: t }) => {
        let n = i(),
          r = w(e),
          a = R(r, n.formatMessage),
          o = n.formatMessage(F.visualizationAria, a),
          s = r.cargo_destination === `lysosome`,
          c = r.cargo_destination === `plasma membrane`,
          l = U(r.cargo_destination, r.stageIndex),
          u = r.stageIndex >= 3;
        return t === `thumbnail`
          ? (0, D.jsx)(W, { state: r, ariaLabel: o })
          : (0, D.jsx)(`div`, {
              className: `text-token-text-primary flex h-[250px] w-full items-center justify-center px-6 pb-6 sm:h-[280px]`,
              role: `img`,
              "aria-label": o,
              children: (0, D.jsxs)(`div`, {
                className: `relative aspect-[2/1] w-full max-w-[620px]`,
                children: [
                  (0, D.jsxs)(`svg`, {
                    "aria-hidden": !0,
                    className: `h-full w-full`,
                    viewBox: `0 0 ${N} ${P}`,
                    children: [
                      (0, D.jsx)(`path`, {
                        d: `M26 40 C63 13 132 12 175 39 C189 48 197 62 200 78 M36 51 C70 30 126 30 164 50 C177 57 184 67 186 79`,
                        fill: `none`,
                        stroke: k,
                        strokeLinecap: `round`,
                        strokeWidth: `3`,
                      }),
                      [
                        `M50 88 C80 65 123 72 160 82 C179 87 196 85 208 78 C194 91 176 101 158 98 C122 90 81 84 50 108 Z`,
                        `M50 119 C82 97 123 103 161 113 C181 118 199 115 210 108 C198 122 180 132 161 129 C122 121 81 115 50 139 Z`,
                        `M52 151 C84 129 125 135 162 145 C182 150 200 148 212 140 C200 155 181 165 162 161 C124 153 82 147 52 172 Z`,
                        `M56 183 C88 162 128 166 164 176 C186 182 204 180 216 172 C204 187 185 197 164 193 C126 185 84 180 56 204 Z`,
                      ].map((e) =>
                        (0, D.jsx)(
                          `path`,
                          {
                            d: e,
                            fill: M,
                            stroke: k,
                            strokeLinejoin: `round`,
                            strokeWidth: `2.6`,
                          },
                          e,
                        ),
                      ),
                      [
                        [71, 98],
                        [105, 92],
                        [141, 94],
                        [175, 102],
                        [76, 129],
                        [108, 122],
                        [143, 124],
                        [180, 132],
                        [78, 161],
                        [111, 154],
                        [146, 156],
                        [183, 164],
                      ].map(([e, t]) =>
                        (0, D.jsx)(
                          `circle`,
                          { cx: e, cy: t, r: `3.4`, fill: j },
                          `${e}-${t}`,
                        ),
                      ),
                      (0, D.jsx)(b, {
                        path: `M208 143 L199 143`,
                        color: k,
                        strokeWidth: 2.5,
                        variant: `solidAccent`,
                      }),
                      (0, D.jsx)(b, {
                        path: `M207 140 L198 140`,
                        color: k,
                        strokeWidth: 2.5,
                        variant: `solidAccent`,
                      }),
                      (0, D.jsx)(H, {
                        x: 226,
                        y: 140,
                        active: r.stageIndex === 1,
                      }),
                      (0, D.jsx)(b, {
                        path: `M251 130 C260 119 263 108 272 103`,
                        endTangent: {
                          from: { x: 263, y: 108 },
                          to: { x: 272, y: 103 },
                        },
                        color: r.stageIndex >= 1 ? O : A,
                        strokeWidth: 3,
                        opacity: r.stageIndex >= 1 ? 1 : 0.7,
                        variant: `roundedArrowAccent`,
                      }),
                      r.stageIndex === 1
                        ? (0, D.jsxs)(D.Fragment, {
                            children: [
                              (0, D.jsx)(b, {
                                path: `M245 123 C257 111 267 98 279 96`,
                                color: O,
                                strokeWidth: 2.4,
                                variant: `solidAccent`,
                              }),
                              (0, D.jsx)(b, {
                                path: `M249 145 C262 134 267 113 283 107`,
                                color: O,
                                strokeWidth: 2.4,
                                variant: `solidAccent`,
                              }),
                            ],
                          })
                        : null,
                      [0, 1, 2, 3, 4].map((e) => {
                        let t = 103 + e * 25,
                          n = Math.abs(2 - e) * 4;
                        return (0, D.jsx)(
                          `ellipse`,
                          {
                            cx: `330`,
                            cy: t,
                            rx: 66 - n,
                            ry: `9`,
                            fill: M,
                            stroke: j,
                            strokeWidth: `2.8`,
                          },
                          e,
                        );
                      }),
                      (0, D.jsx)(b, {
                        path: `M330 102 L330 211`,
                        endTangent: {
                          from: { x: 330, y: 201 },
                          to: { x: 330, y: 211 },
                        },
                        color: r.stageIndex >= 2 ? O : A,
                        strokeWidth: 3,
                        dashArray: `5 5`,
                        opacity: r.stageIndex >= 2 ? 1 : 0.75,
                        variant: `roundedArrowAccent`,
                      }),
                      (0, D.jsx)(b, {
                        path: `M382 211 C419 215 390 158 407 147`,
                        endTangent: {
                          from: { x: 402, y: 160 },
                          to: { x: 407, y: 147 },
                        },
                        color: !s && u ? O : A,
                        strokeWidth: 3,
                        opacity: s ? 0.32 : u ? 1 : 0.8,
                        variant: `roundedArrowAccent`,
                      }),
                      (0, D.jsx)(H, {
                        x: 430,
                        y: 145,
                        active: !s && r.stageIndex === 3,
                      }),
                      (0, D.jsx)(b, {
                        path: `M455 145 L497 145`,
                        endTangent: {
                          from: { x: 487, y: 145 },
                          to: { x: 497, y: 145 },
                        },
                        color: !s && u ? O : A,
                        strokeWidth: 3,
                        opacity: s ? 0.32 : u ? 1 : 0.8,
                        variant: `roundedArrowAccent`,
                      }),
                      (0, D.jsx)(b, {
                        path: `M359 211 C372 225 389 241 392 243`,
                        endTangent: {
                          from: { x: 383, y: 236 },
                          to: { x: 392, y: 243 },
                        },
                        color: s && u ? O : A,
                        strokeWidth: 3,
                        opacity: s ? (u ? 1 : 0.8) : 0.32,
                        variant: `roundedArrowAccent`,
                      }),
                      (0, D.jsx)(H, {
                        x: 415,
                        y: 243,
                        active: s && r.stageIndex === 3,
                      }),
                      (0, D.jsx)(b, {
                        path: `M440 243 L445 243`,
                        endTangent: {
                          from: { x: 441, y: 243 },
                          to: { x: 445, y: 243 },
                        },
                        color: s && u ? O : A,
                        strokeWidth: 3,
                        opacity: s ? (u ? 1 : 0.8) : 0.32,
                        variant: `roundedArrowAccent`,
                      }),
                      (0, D.jsx)(`ellipse`, {
                        cx: `481`,
                        cy: `245`,
                        rx: `35`,
                        ry: `27`,
                        fill: M,
                        stroke: s && r.stageIndex === 4 ? O : j,
                        strokeWidth: s && r.stageIndex === 4 ? 3.5 : 2.75,
                        opacity: s ? 1 : 0.6,
                      }),
                      [
                        [-13, -7],
                        [10, 10],
                        [15, -9],
                      ].map(([e, t]) =>
                        (0, D.jsx)(
                          `circle`,
                          { cx: 481 + e, cy: 245 + t, r: `2.8`, fill: j },
                          `${e}-${t}`,
                        ),
                      ),
                      (0, D.jsx)(`path`, {
                        d: `M520 44 L520 267`,
                        fill: `none`,
                        stroke: k,
                        strokeLinecap: `round`,
                        strokeWidth: `4`,
                      }),
                      !s && r.stageIndex === 4
                        ? (0, D.jsx)(b, {
                            path: `M501 145 C513 134 527 132 540 139 C550 144 556 145 569 145`,
                            endTangent: {
                              from: { x: 559, y: 145 },
                              to: { x: 569, y: 145 },
                            },
                            color: O,
                            strokeWidth: 3,
                            opacity: 1,
                            variant: `roundedArrowAccent`,
                          })
                        : null,
                      c
                        ? (0, D.jsx)(V, { x: l.x, y: l.y, angle: l.angle })
                        : (0, D.jsx)(B, { x: l.x, y: l.y }),
                    ],
                  }),
                  r.stageIndex === 0
                    ? (0, D.jsx)(z, {
                        x: 98,
                        y: 23,
                        active: !0,
                        align: `left`,
                        children: n.formatMessage(F.nucleus),
                      })
                    : null,
                  r.stageIndex <= 1
                    ? (0, D.jsx)(z, {
                        x: 42,
                        y: 228,
                        active: r.stageIndex === 0,
                        align: `left`,
                        children: n.formatMessage(F.roughEr),
                      })
                    : null,
                  r.stageIndex === 1
                    ? (0, D.jsx)(z, {
                        x: 226,
                        y: 189,
                        active: !0,
                        children: n.formatMessage(F.erVesicle),
                      })
                    : null,
                  r.stageIndex === 1 || r.stageIndex === 2
                    ? (0, D.jsx)(z, {
                        x: 329,
                        y: 70,
                        active: !0,
                        children: n.formatMessage(F.cisGolgi),
                      })
                    : null,
                  r.stageIndex === 0
                    ? (0, D.jsx)(z, {
                        x: 329,
                        y: 70,
                        children: n.formatMessage(F.golgiLabel),
                      })
                    : null,
                  r.stageIndex === 2 || r.stageIndex === 3
                    ? (0, D.jsx)(z, {
                        x: 331,
                        y: 229,
                        active: !0,
                        children: n.formatMessage(F.transGolgi),
                      })
                    : null,
                  r.stageIndex === 3
                    ? (0, D.jsx)(z, {
                        x: s ? 578 : 437,
                        y: s ? 285 : 102,
                        active: !0,
                        align: s ? `right` : `center`,
                        children: n.formatMessage(F.outgoingVesicle),
                      })
                    : null,
                  s && r.stageIndex === 4
                    ? (0, D.jsx)(z, {
                        x: 582,
                        y: 266,
                        active: !0,
                        align: `right`,
                        children: n.formatMessage(F.lysosomeLabel),
                      })
                    : s
                      ? null
                      : (0, D.jsxs)(D.Fragment, {
                          children: [
                            r.stageIndex >= 3
                              ? (0, D.jsx)(z, {
                                  x: 586,
                                  y: 25,
                                  active: r.stageIndex === 4,
                                  align: `right`,
                                  children: n.formatMessage(F.plasmaMembrane),
                                })
                              : null,
                            r.stageIndex === 3
                              ? null
                              : (0, D.jsx)(z, {
                                  x: 576,
                                  y: 173,
                                  active: r.stageIndex === 4,
                                  vertical: !0,
                                  children: n.formatMessage(F.outside),
                                }),
                          ],
                        }),
                ],
              }),
            });
      }),
      (K = ({ values: e, setValues: t }) => {
        let r = w(e),
          a = i(),
          s = p([
            {
              value: 0,
              label: a.formatMessage(F.secretion),
              ariaLabel: a.formatMessage(F.secretionAria),
            },
            {
              value: 1,
              label: a.formatMessage(F.membrane),
              ariaLabel: a.formatMessage(F.membraneAria),
            },
            {
              value: 2,
              label: a.formatMessage(F.lysosome),
              ariaLabel: a.formatMessage(F.lysosomeAria),
            },
          ]);
        return (0, D.jsx)(u, {
          screenReaderContent: (0, D.jsx)(n, {
            id: `learningBlock.endomembranePathway.controls.description`,
            defaultMessage: `Choose a cargo destination, then move through the five membrane-transport stages.`,
          }),
          children: (0, D.jsx)(h, {
            inputs: [
              {
                min: E.destinationMin,
                max: E.destinationMax,
                step: E.step,
                value: T(r.cargo_destination),
                variable: a.formatMessage(F.destinationLabel),
                variableFormat: `text`,
                options: s,
                optionLabelFormat: `text`,
                ariaLabel: a.formatMessage({
                  id: `learningBlock.endomembranePathway.controls.destination`,
                  defaultMessage: `Cargo destination`,
                }),
                onChange: (e) =>
                  t(
                    { ...r, cargo_destination: C(e) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: E.stageMin,
                max: E.stageMax,
                step: E.step,
                value: r.stageIndex,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: a.formatMessage({
                  id: `learningBlock.endomembranePathway.controls.stage`,
                  defaultMessage: `Endomembrane transport stage`,
                }),
                ariaValueText: a.formatMessage(I[r.stageIndex]),
                onChange: (e) =>
                  t(
                    { ...r, stageIndex: Math.round(e) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (q = ({ values: e }) => {
        let t = i(),
          n = w(e),
          r = R(n, t.formatMessage);
        return (0, D.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, D.jsx)(l, { variant: `title`, children: r.title }),
            (0, D.jsx)(l, { children: r.sentence }),
          ],
        });
      }));
  }))();
}
J();
export { q as Caption, K as Controls, G as Visualization };
//# sourceMappingURL=visualization-e96546e3d66c.js.map
