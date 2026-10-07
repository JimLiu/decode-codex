import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
import { n as _, t as v } from "./learning-block-image-icon-22e99e57012f.js";
import {
  a as y,
  c as b,
  i as x,
  l as S,
  o as C,
  r as w,
  s as T,
} from "./model-31563588c1d0.js";
var E;
function D() {
  return (D = e(() => {
    E =
      `` +
      new URL(`image-icon-body-v1@3x-4310a02185bc.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var O;
function k() {
  return (k = e(() => {
    (D(), (O = { body: { colorMode: `semantic`, source: E } }));
  }))();
}
var A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (r(),
      (A = t({
        integumentary: {
          id: `human-body-systems-map.system.integumentary`,
          defaultMessage: `Integumentary`,
        },
        skeletal: {
          id: `human-body-systems-map.system.skeletal`,
          defaultMessage: `Skeletal`,
        },
        muscular: {
          id: `human-body-systems-map.system.muscular`,
          defaultMessage: `Muscular`,
        },
        nervous: {
          id: `human-body-systems-map.system.nervous`,
          defaultMessage: `Nervous`,
        },
        endocrine: {
          id: `human-body-systems-map.system.endocrine`,
          defaultMessage: `Endocrine`,
        },
        cardiovascular: {
          id: `human-body-systems-map.system.cardiovascular`,
          defaultMessage: `Cardiovascular`,
        },
        "lymphatic-immune": {
          id: `human-body-systems-map.system.lymphatic-immune`,
          defaultMessage: `Lymphatic/immune`,
        },
        respiratory: {
          id: `human-body-systems-map.system.respiratory`,
          defaultMessage: `Respiratory`,
        },
        digestive: {
          id: `human-body-systems-map.system.digestive`,
          defaultMessage: `Digestive`,
        },
        "urinary-excretory": {
          id: `human-body-systems-map.system.urinary-excretory`,
          defaultMessage: `Urinary/excretory`,
        },
        reproductive: {
          id: `human-body-systems-map.system.reproductive`,
          defaultMessage: `Reproductive`,
        },
      })),
      (j = t({
        integumentary: {
          id: `human-body-systems-map.anchors.integumentary`,
          defaultMessage: `Skin · hair · nails`,
        },
        skeletal: {
          id: `human-body-systems-map.anchors.skeletal`,
          defaultMessage: `Skull · ribs · spine · joints`,
        },
        muscular: {
          id: `human-body-systems-map.anchors.muscular`,
          defaultMessage: `Shoulder · arm · trunk · leg muscles`,
        },
        nervous: {
          id: `human-body-systems-map.anchors.nervous`,
          defaultMessage: `Brain · spinal cord · peripheral nerves`,
        },
        endocrine: {
          id: `human-body-systems-map.anchors.endocrine`,
          defaultMessage: `Pituitary · thyroid · pancreas · adrenal glands`,
        },
        cardiovascular: {
          id: `human-body-systems-map.anchors.cardiovascular`,
          defaultMessage: `Heart · arteries · veins`,
        },
        "lymphatic-immune": {
          id: `human-body-systems-map.anchors.lymphatic-immune`,
          defaultMessage: `Lymph nodes · vessels · spleen`,
        },
        respiratory: {
          id: `human-body-systems-map.anchors.respiratory`,
          defaultMessage: `Nose · trachea · lungs`,
        },
        digestive: {
          id: `human-body-systems-map.anchors.digestive`,
          defaultMessage: `Mouth · stomach · liver · intestines`,
        },
        "urinary-excretory": {
          id: `human-body-systems-map.anchors.urinary-excretory`,
          defaultMessage: `Kidneys · ureters · bladder`,
        },
        reproductive: {
          id: `human-body-systems-map.anchors.reproductive`,
          defaultMessage: `Gonads · reproductive organs`,
        },
      })),
      (M = t({
        integumentary: {
          id: `human-body-systems-map.system-control.integumentary`,
          defaultMessage: `Skin`,
        },
        skeletal: {
          id: `human-body-systems-map.system-control.skeletal`,
          defaultMessage: `Skeleton`,
        },
        muscular: {
          id: `human-body-systems-map.system-control.muscular`,
          defaultMessage: `Muscles`,
        },
        nervous: {
          id: `human-body-systems-map.system-control.nervous`,
          defaultMessage: `Nerves`,
        },
        endocrine: {
          id: `human-body-systems-map.system-control.endocrine`,
          defaultMessage: `Hormones`,
        },
        cardiovascular: {
          id: `human-body-systems-map.system-control.cardiovascular`,
          defaultMessage: `Circulation`,
        },
        "lymphatic-immune": {
          id: `human-body-systems-map.system-control.lymphatic-immune`,
          defaultMessage: `Lymph/immune`,
        },
        respiratory: {
          id: `human-body-systems-map.system-control.respiratory`,
          defaultMessage: `Breathing`,
        },
        digestive: {
          id: `human-body-systems-map.system-control.digestive`,
          defaultMessage: `Digestion`,
        },
        "urinary-excretory": {
          id: `human-body-systems-map.system-control.urinary-excretory`,
          defaultMessage: `Urinary`,
        },
        reproductive: {
          id: `human-body-systems-map.system-control.reproductive`,
          defaultMessage: `Reproduction`,
        },
      })),
      (N = t({
        integumentary: {
          id: `human-body-systems-map.role.integumentary`,
          defaultMessage: `Protects and senses the outside world`,
        },
        skeletal: {
          id: `human-body-systems-map.role.skeletal`,
          defaultMessage: `Supports and protects; bones are levers for movement`,
        },
        muscular: {
          id: `human-body-systems-map.role.muscular`,
          defaultMessage: `Pulls on bones to move and maintain posture`,
        },
        nervous: {
          id: `human-body-systems-map.role.nervous`,
          defaultMessage: `Detects change and coordinates responses`,
        },
        endocrine: {
          id: `human-body-systems-map.role.endocrine`,
          defaultMessage: `Hormones regulate body processes`,
        },
        cardiovascular: {
          id: `human-body-systems-map.role.cardiovascular`,
          defaultMessage: `Blood moves gases, nutrients, signals, and wastes`,
        },
        "lymphatic-immune": {
          id: `human-body-systems-map.role.lymphatic-immune`,
          defaultMessage: `Returns fluid, transports dietary fats, and helps defend`,
        },
        respiratory: {
          id: `human-body-systems-map.role.respiratory`,
          defaultMessage: `Exchanges oxygen and carbon dioxide with air`,
        },
        digestive: {
          id: `human-body-systems-map.role.digestive`,
          defaultMessage: `Breaks down food and absorbs nutrients`,
        },
        "urinary-excretory": {
          id: `human-body-systems-map.role.urinary-excretory`,
          defaultMessage: `Removes dissolved wastes and balances water`,
        },
        reproductive: {
          id: `human-body-systems-map.role.reproductive`,
          defaultMessage: `Produces sex cells and hormones; supports reproduction`,
        },
      })),
      (P = t({
        "oxygen-delivery": {
          id: `human-body-systems-map.need.oxygen-delivery`,
          defaultMessage: `Oxygen delivery`,
        },
        "nutrient-delivery": {
          id: `human-body-systems-map.need.nutrient-delivery`,
          defaultMessage: `Nutrient delivery`,
        },
        "waste-removal": {
          id: `human-body-systems-map.need.waste-removal`,
          defaultMessage: `Waste removal`,
        },
        "movement-response": {
          id: `human-body-systems-map.need.movement-response`,
          defaultMessage: `Movement and response`,
        },
      })),
      (F = t({
        "oxygen-delivery": {
          id: `human-body-systems-map.need-control.oxygen-delivery`,
          defaultMessage: `Oxygen`,
        },
        "nutrient-delivery": {
          id: `human-body-systems-map.need-control.nutrient-delivery`,
          defaultMessage: `Nutrients`,
        },
        "waste-removal": {
          id: `human-body-systems-map.need-control.waste-removal`,
          defaultMessage: `Waste`,
        },
        "movement-response": {
          id: `human-body-systems-map.need-control.movement-response`,
          defaultMessage: `Move/respond`,
        },
      })),
      (I = t({
        oxygen: {
          id: `human-body-systems-map.route.oxygen`,
          defaultMessage: `Air → lungs → blood → body tissues`,
        },
        nutrientBlood: {
          id: `human-body-systems-map.route.nutrient-blood`,
          defaultMessage: `Many nutrients: food → intestines → blood → body tissues`,
        },
        nutrientLymph: {
          id: `human-body-systems-map.route.nutrient-lymph`,
          defaultMessage: `Dietary fats: food → intestines → lymph → blood → body tissues`,
        },
        wasteCarbonDioxide: {
          id: `human-body-systems-map.route.waste-carbon-dioxide`,
          defaultMessage: `Carbon dioxide: tissues → blood → lungs → air`,
        },
        wasteDissolved: {
          id: `human-body-systems-map.route.waste-dissolved`,
          defaultMessage: `Dissolved wastes: tissues → blood → kidneys → urine`,
        },
        wasteUndigested: {
          id: `human-body-systems-map.route.waste-undigested`,
          defaultMessage: `Undigested material: intestines → digestive tract → out`,
        },
        movement: {
          id: `human-body-systems-map.route.movement`,
          defaultMessage: `Stimulus → nerves → muscles pull on bones → movement`,
        },
      })),
      (L = {
        "oxygen-delivery": [`oxygen`],
        "nutrient-delivery": [`nutrientBlood`, `nutrientLymph`],
        "waste-removal": [
          `wasteCarbonDioxide`,
          `wasteDissolved`,
          `wasteUndigested`,
        ],
        "movement-response": [`movement`],
      }));
  }))();
}
var z, B, V, H;
function U() {
  return (U = e(() => {
    ((z = `_figure_14y29_1`),
      (B = `_labels_14y29_6`),
      (V = `_visualization_14y29_11`),
      (H = { figure: z, labels: B, visualization: V }));
  }))();
}
var W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (r(),
      o(),
      u(),
      p(),
      _(),
      h(),
      k(),
      R(),
      b(),
      U(),
      (W = a()),
      (G = `var(--learning-block-accent-surface)`),
      (K = `var(--text-tertiary)`),
      (q = ({ system: e, participates: t, emphasis: n }) => {
        let r = C[e].color,
          i = t ? (n ? 1 : 0.86) : 0.38,
          a = t ? (n ? 2.8 : 2.4) : 1.8;
        switch (e) {
          case `integumentary`:
            return (0, W.jsxs)(`g`, {
              fill: `none`,
              stroke: r,
              strokeWidth: a,
              opacity: i,
              children: [
                (0, W.jsx)(`path`, {
                  d: `M110 10c-17 0-26 11-26 25 0 7 2 13 5 18M110 10c17 0 26 11 26 25 0 7-2 13-5 18`,
                }),
                (0, W.jsx)(`path`, {
                  d: `M80 75c-8 5-13 14-17 27l-17 64M140 75c8 5 13 14 17 27l17 64M87 257l-8 91m62-91 8 91`,
                }),
                (0, W.jsx)(`path`, {
                  d: `M43 175l-5 9m13-7-5 10m150-12 5 9m-13-7 5 10M77 348l-3 8m10-8-2 9m76-9 3 8m-10-8 2 9`,
                }),
              ],
            });
          case `skeletal`:
            return (0, W.jsxs)(`g`, {
              fill: `none`,
              stroke: r,
              strokeWidth: a,
              opacity: i,
              children: [
                (0, W.jsx)(`ellipse`, {
                  cx: `110`,
                  cy: `34`,
                  rx: `19`,
                  ry: `23`,
                }),
                (0, W.jsx)(`path`, {
                  d: `M110 58v191M78 80l32-13 32 13M80 83l60 0M81 92l58 0M82 101l56 0M84 110l52 0M87 119l46 0M89 128l42 0`,
                }),
                (0, W.jsx)(`path`, {
                  d: `M79 82 66 147l-12 45m87-110 13 65 12 45M89 191l21-15 21 15-6 25-15 8-15-8zM101 226l-9 63-7 64m35-127 9 63 7 64`,
                }),
                [
                  `66,147`,
                  `154,147`,
                  `92,289`,
                  `128,289`,
                  `85,353`,
                  `135,353`,
                ].map((e) => {
                  let [t, n] = e.split(`,`);
                  return (0, W.jsx)(
                    `circle`,
                    { cx: t, cy: n, r: `3.2`, fill: r },
                    e,
                  );
                }),
              ],
            });
          case `muscular`:
            return (0, W.jsxs)(`g`, {
              fill: r,
              opacity: i,
              children: [
                (0, W.jsx)(`path`, {
                  d: `M78 81c8-8 17-10 29-10l-4 48c-11-3-21-10-27-19zM142 81c-8-8-17-10-29-10l4 48c11-3 21-10 27-19z`,
                }),
                (0, W.jsx)(`path`, {
                  d: `M74 104c-7 8-12 24-15 45l9 4c9-18 13-33 13-47zM146 104c7 8 12 24 15 45l-9 4c-9-18-13-33-13-47zM61 156l-10 35 9 2 13-32zM159 156l10 35-9 2-13-32z`,
                }),
                (0, W.jsx)(`path`, {
                  d: `m104 124 4 57-15-7-6-36zm12 0-4 57 15-7 6-36zM97 222l12 8-10 64-13-7zm26 0-12 8 10 64 13-7zM93 298l7 5-11 52-8-4zm34 0-7 5 11 52 8-4z`,
                }),
              ],
            });
          case `nervous`:
            return (0, W.jsxs)(`g`, {
              fill: `none`,
              stroke: r,
              strokeWidth: a,
              opacity: i,
              children: [
                (0, W.jsx)(`path`, {
                  d: `M96 35c0-16 27-21 29 0 1 11-7 17-15 17-9 0-15-6-14-17z`,
                  fill: r,
                  fillOpacity: `0.24`,
                }),
                (0, W.jsx)(`path`, {
                  d: `M110 53v157M110 77 77 93 61 149 52 191m58-114 33 16 16 56 9 42M110 110l-23 14m23-3 23 14M110 154l-26 21m26-12 26 21M110 209 94 261l-9 89m25-141 16 52 9 89`,
                }),
              ],
            });
          case `endocrine`:
            return (0, W.jsxs)(`g`, {
              fill: r,
              opacity: i,
              children: [
                (0, W.jsx)(`circle`, { cx: `110`, cy: `47`, r: `4` }),
                (0, W.jsx)(`path`, { d: `m99 69 11 5 11-5-3 13-8-4-8 4z` }),
                (0, W.jsx)(`ellipse`, {
                  cx: `111`,
                  cy: `161`,
                  rx: `20`,
                  ry: `7`,
                }),
                (0, W.jsx)(`path`, {
                  d: `m91 166 13-5-6 14zM129 166l-13-5 6 14z`,
                }),
                (0, W.jsx)(`circle`, { cx: `100`, cy: `219`, r: `5` }),
                (0, W.jsx)(`circle`, { cx: `120`, cy: `219`, r: `5` }),
              ],
            });
          case `cardiovascular`:
            return (0, W.jsxs)(`g`, {
              fill: `none`,
              stroke: r,
              strokeWidth: a,
              opacity: i,
              children: [
                (0, W.jsx)(`path`, {
                  d: `M112 111c-10-13-23 0-11 13l11 10 11-10c12-13-1-26-11-13z`,
                  fill: r,
                  fillOpacity: `0.34`,
                }),
                (0, W.jsx)(`path`, {
                  d: `M110 135v72m-3-102-26-21-18 62-10 46m61-87 26-21 18 62 10 46M110 206 93 267l-8 84m25-145 17 61 8 84M104 76V53m12 23V53`,
                }),
              ],
            });
          case `lymphatic-immune`:
            return (0, W.jsxs)(`g`, {
              fill: r,
              stroke: r,
              opacity: i,
              children: [
                (0, W.jsx)(`path`, {
                  d: `M109 72v132M109 93 82 105 70 146m39-53 27 12 12 41M109 204 92 258l-6 82m23-136 18 54 6 82`,
                  fill: `none`,
                  strokeWidth: a,
                }),
                [
                  `83,105`,
                  `137,105`,
                  `92,132`,
                  `128,132`,
                  `97,201`,
                  `121,201`,
                  `92,258`,
                  `128,258`,
                ].map((e) => {
                  let [t, n] = e.split(`,`);
                  return (0, W.jsx)(`circle`, { cx: t, cy: n, r: `3.6` }, e);
                }),
                (0, W.jsx)(`ellipse`, {
                  cx: `141`,
                  cy: `154`,
                  rx: `8`,
                  ry: `12`,
                }),
              ],
            });
          case `respiratory`:
            return (0, W.jsxs)(`g`, {
              fill: `none`,
              stroke: r,
              strokeWidth: a,
              opacity: i,
              children: [
                (0, W.jsx)(`path`, { d: `M110 44v53m0 0-13 16m13-16 13 16` }),
                (0, W.jsx)(`path`, {
                  d: `M102 107c-21-3-31 15-29 42 2 20 19 28 30 14zM118 107c21-3 31 15 29 42-2 20-19 28-30 14z`,
                  fill: r,
                  fillOpacity: `0.2`,
                }),
                (0, W.jsx)(`path`, {
                  d: `m94 121-9 16m12-7-6 22m38-31 9 16m-12-7 6 22`,
                }),
              ],
            });
          case `digestive`:
            return (0, W.jsxs)(`g`, {
              fill: `none`,
              stroke: r,
              strokeWidth: a,
              opacity: i,
              children: [
                (0, W.jsx)(`path`, { d: `M110 46v80` }),
                (0, W.jsx)(`path`, {
                  d: `M110 127c22-7 28 13 23 28-4 16-17 22-28 10-7-8-1-19 5-23z`,
                  fill: r,
                  fillOpacity: `0.24`,
                }),
                (0, W.jsx)(`path`, {
                  d: `M80 138c5-18 31-15 41-8-10 7-22 10-39 10z`,
                  fill: r,
                  fillOpacity: `0.32`,
                }),
                (0, W.jsx)(`path`, {
                  d: `M85 177c12-7 37-7 49 0v41c-13 8-36 8-49 0zM90 185h39M91 194h38M91 203h38M91 212h38`,
                }),
              ],
            });
          case `urinary-excretory`:
            return (0, W.jsxs)(`g`, {
              fill: `none`,
              stroke: r,
              strokeWidth: a,
              opacity: i,
              children: [
                (0, W.jsx)(`path`, {
                  d: `M94 163c-19-8-22 18-12 29 8 9 17 1 15-8zM126 163c19-8 22 18 12 29-8 9-17 1-15-8z`,
                  fill: r,
                  fillOpacity: `0.24`,
                }),
                (0, W.jsx)(`path`, {
                  d: `M96 190c0 12 5 18 8 27m20-27c0 12-5 18-8 27`,
                }),
                (0, W.jsx)(`path`, {
                  d: `M99 217c0-5 22-5 22 0 0 18-5 23-11 23s-11-5-11-23z`,
                  fill: r,
                  fillOpacity: `0.28`,
                }),
              ],
            });
          case `reproductive`:
            return (0, W.jsxs)(`g`, {
              fill: `none`,
              stroke: r,
              strokeWidth: a,
              opacity: i,
              children: [
                (0, W.jsx)(`path`, {
                  d: `M97 213c6-7 20-7 26 0l-7 19h-12z`,
                  fill: r,
                  fillOpacity: `0.25`,
                }),
                (0, W.jsx)(`path`, {
                  d: `M101 218 91 212m28 6 10-6M105 232v12m10-12v12`,
                }),
                (0, W.jsx)(`circle`, { cx: `89`, cy: `211`, r: `4`, fill: r }),
                (0, W.jsx)(`circle`, { cx: `131`, cy: `211`, r: `4`, fill: r }),
              ],
            });
        }
      }),
      (J = ({
        systems: e,
        participants: t,
        focus: n,
        bodyNeed: r,
        illustrated: i = !1,
      }) =>
        (0, W.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 220 370`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            i
              ? (0, W.jsx)(v, {
                  asset: O.body,
                  x: 20,
                  y: 2,
                  width: 180,
                  height: 355,
                })
              : (0, W.jsx)(`path`, {
                  d: `M110 8c-18 0-28 13-28 30 0 14 6 23 13 29l-22 8c-9 3-16 13-20 27l-20 69-9 19 7 10 12-12 12-26 20-48-1 56-8 59 15 17-7 45-10 68 10 11 17-3 4-76 7-64 7 64 4 76 17 3 10-11-10-68-7-45 15-17-8-59-1-56 20 48 12 26 12 12 7-10-9-19-20-69c-4-14-11-24-20-27l-22-8c7-6 13-15 13-29 0-17-10-30-28-30z`,
                  fill: G,
                  stroke: K,
                  strokeWidth: `1.8`,
                }),
            y
              .filter((t) => e.has(t))
              .map((e) =>
                (0, W.jsx)(
                  q,
                  { system: e, participates: t.has(e), emphasis: e === n },
                  e,
                ),
              ),
            (0, W.jsx)(Y, { need: r }),
          ],
        })),
      (Y = ({ need: e }) => {
        let t = C.respiratory.color,
          n = C.cardiovascular.color,
          r = C.digestive.color,
          i = C[`lymphatic-immune`].color,
          a = C[`urinary-excretory`].color,
          o = C.nervous.color,
          s = C.muscular.color;
        switch (e) {
          case `oxygen-delivery`:
            return (0, W.jsxs)(`g`, {
              children: [
                (0, W.jsx)(g, {
                  path: `M110 17v42l-10 42`,
                  endTangent: {
                    from: { x: 104, y: 83 },
                    to: { x: 100, y: 101 },
                  },
                  color: t,
                  strokeWidth: 3.2,
                }),
                (0, W.jsx)(g, {
                  path: `M91 154c5-10 11-15 18-20`,
                  endTangent: {
                    from: { x: 102, y: 141 },
                    to: { x: 109, y: 134 },
                  },
                  color: n,
                  strokeWidth: 3.2,
                }),
                (0, W.jsx)(g, {
                  path: `M112 139v57l19 68 8 77`,
                  endTangent: {
                    from: { x: 134, y: 297 },
                    to: { x: 139, y: 341 },
                  },
                  color: n,
                  strokeWidth: 3.2,
                }),
                (0, W.jsx)(g, {
                  path: `M113 142 141 98l18 55 9 34`,
                  endTangent: {
                    from: { x: 162, y: 162 },
                    to: { x: 168, y: 187 },
                  },
                  color: n,
                  strokeWidth: 3.2,
                }),
              ],
            });
          case `nutrient-delivery`:
            return (0, W.jsxs)(`g`, {
              children: [
                (0, W.jsx)(g, {
                  path: `M110 49v68c17 10 26 20 18 38l-11 23`,
                  endTangent: {
                    from: { x: 122, y: 163 },
                    to: { x: 117, y: 178 },
                  },
                  color: r,
                  strokeWidth: 3.2,
                }),
                (0, W.jsx)(g, {
                  path: `M104 205c-13-15-25-31-19-50 3-12 12-20 22-24`,
                  endTangent: {
                    from: { x: 95, y: 138 },
                    to: { x: 107, y: 131 },
                  },
                  color: i,
                  strokeWidth: 3.2,
                }),
                (0, W.jsx)(g, {
                  path: `M117 204c15-19 15-48-4-68`,
                  endTangent: {
                    from: { x: 121, y: 149 },
                    to: { x: 113, y: 136 },
                  },
                  color: n,
                  strokeWidth: 3.2,
                }),
                (0, W.jsx)(g, {
                  path: `M112 139v57l18 68 9 77`,
                  endTangent: {
                    from: { x: 134, y: 298 },
                    to: { x: 139, y: 341 },
                  },
                  color: n,
                  strokeWidth: 3.2,
                }),
              ],
            });
          case `waste-removal`:
            return (0, W.jsxs)(`g`, {
              children: [
                (0, W.jsx)(g, {
                  path: `M138 340 129 262l-16-61v-63`,
                  endTangent: {
                    from: { x: 113, y: 160 },
                    to: { x: 113, y: 138 },
                  },
                  color: n,
                  strokeWidth: 3.2,
                }),
                (0, W.jsx)(g, {
                  path: `M110 132c-3-13-11-23-21-29l20-42V19`,
                  endTangent: {
                    from: { x: 109, y: 44 },
                    to: { x: 109, y: 19 },
                  },
                  color: t,
                  strokeWidth: 3.2,
                }),
                (0, W.jsx)(g, {
                  path: `M54 188l24-55 18 21c5 17-1 30-5 40l15 36v30`,
                  endTangent: {
                    from: { x: 106, y: 242 },
                    to: { x: 106, y: 260 },
                  },
                  color: a,
                  strokeWidth: 3.2,
                }),
                (0, W.jsx)(g, {
                  path: `M127 185v33c-4 7-9 11-14 15v31`,
                  endTangent: {
                    from: { x: 113, y: 247 },
                    to: { x: 113, y: 264 },
                  },
                  color: r,
                  strokeWidth: 3.2,
                }),
              ],
            });
          case `movement-response`:
            return (0, W.jsxs)(`g`, {
              children: [
                (0, W.jsx)(g, {
                  path: `M110 31v178`,
                  endTangent: {
                    from: { x: 110, y: 184 },
                    to: { x: 110, y: 209 },
                  },
                  color: o,
                  strokeWidth: 3.2,
                }),
                (0, W.jsx)(g, {
                  path: `M110 81 80 96 68 141 57 186`,
                  endTangent: {
                    from: { x: 62, y: 167 },
                    to: { x: 57, y: 186 },
                  },
                  color: o,
                  strokeWidth: 3.2,
                }),
                (0, W.jsx)(g, {
                  path: `M90 283 98 235l10-36`,
                  endTangent: {
                    from: { x: 103, y: 216 },
                    to: { x: 108, y: 199 },
                  },
                  color: s,
                  strokeWidth: 3.2,
                }),
                (0, W.jsx)(g, {
                  path: `M162 181 151 146l-15-40`,
                  endTangent: {
                    from: { x: 143, y: 124 },
                    to: { x: 136, y: 106 },
                  },
                  color: s,
                  strokeWidth: 3.2,
                }),
              ],
            });
        }
      }),
      (X = ({ values: e, presentationMode: t }) => {
        let r = i(),
          a = S(e),
          o = x[a.bodyNeed],
          s = T(a),
          c = new Set(o.participants),
          l = c.has(a.focus_system),
          u = t === `thumbnail`,
          d = r.formatMessage(A[a.focus_system]),
          f = r.formatMessage(P[a.bodyNeed]),
          p = L[a.bodyNeed].map((e) => r.formatMessage(I[e])),
          m = l
            ? ``
            : r.formatMessage(
                {
                  id: `human-body-systems-map.visualization.inspection-aria`,
                  defaultMessage: `{system} is shown for inspection and is not part of this pathway`,
                },
                { system: d },
              );
        return (0, W.jsxs)(`div`, {
          role: `img`,
          "aria-label": r.formatMessage(
            {
              id: `human-body-systems-map.visualization.aria`,
              defaultMessage: `Human body systems map. {system} is selected: {anchors}. {role}. {need} involves {participants}. {routes}. {focusNote}`,
            },
            {
              system: d,
              anchors: r.formatMessage(j[a.focus_system]),
              role: r.formatMessage(N[a.focus_system]),
              need: f,
              participants: o.participants
                .map((e) => r.formatMessage(A[e]))
                .join(`, `),
              routes: p.join(`. `),
              focusNote: m,
            },
          ),
          "data-learning-block-wide-width": `44rem`,
          className: `${H.visualization} text-token-text-primary mx-auto flex w-full flex-col items-center justify-center gap-2 px-6 pb-6 sm:flex-row sm:gap-8 sm:pb-3`,
          style: { height: u ? 80 : void 0 },
          children: [
            (0, W.jsx)(`div`, {
              className: `${H.figure} shrink-0`,
              style: { height: u ? 76 : void 0, width: u ? 48 : void 0 },
              children: (0, W.jsx)(J, {
                systems: s,
                participants: c,
                focus: a.focus_system,
                bodyNeed: a.bodyNeed,
                illustrated: !u,
              }),
            }),
            u
              ? null
              : (0, W.jsxs)(`div`, {
                  className: `${H.labels} grid w-full min-w-0 items-start gap-x-4 sm:flex-1 sm:gap-x-8`,
                  children: [
                    (0, W.jsxs)(`div`, {
                      children: [
                        (0, W.jsxs)(`div`, {
                          className: `flex items-center gap-2 text-xs leading-5 font-semibold`,
                          children: [
                            (0, W.jsx)(`span`, {
                              "aria-hidden": `true`,
                              className: `inline-block h-2.5 w-2.5 shrink-0 rounded-full`,
                              style: {
                                backgroundColor: l
                                  ? C[a.focus_system].color
                                  : `transparent`,
                                border: `2px solid ${C[a.focus_system].color}`,
                              },
                            }),
                            d,
                          ],
                        }),
                        (0, W.jsx)(`div`, {
                          className: `text-token-text-primary mt-0.5 text-xs font-semibold`,
                          children: r.formatMessage(j[a.focus_system]),
                        }),
                        (0, W.jsx)(`div`, {
                          className: `text-token-text-secondary mt-0.5 text-xs`,
                          children: r.formatMessage(N[a.focus_system]),
                        }),
                      ],
                    }),
                    (0, W.jsxs)(`div`, {
                      children: [
                        (0, W.jsx)(`div`, {
                          className: `text-xs leading-5 font-semibold`,
                          children: (0, W.jsx)(n, {
                            id: `human-body-systems-map.visualization.cooperating`,
                            defaultMessage: `In this pathway`,
                          }),
                        }),
                        (0, W.jsx)(`div`, {
                          className: `mt-1 flex flex-wrap gap-x-3 gap-y-1`,
                          children: o.participants.map((e) =>
                            (0, W.jsxs)(
                              `span`,
                              {
                                className: `flex items-center gap-1 text-xs`,
                                children: [
                                  (0, W.jsx)(`span`, {
                                    "aria-hidden": `true`,
                                    className: `inline-block h-2 w-2 rounded-full`,
                                    style: { backgroundColor: C[e].color },
                                  }),
                                  r.formatMessage(A[e]),
                                ],
                              },
                              e,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
          ],
        });
      }),
      (Z = ({ values: e, setValues: t }) => {
        let r = i(),
          a = S(e),
          o = d(
            y.map((e, t) => ({
              value: t,
              label: r.formatMessage(M[e]),
              ariaLabel: r.formatMessage(A[e]),
            })),
          ),
          s = d(
            w.map((e, t) => ({
              value: t,
              label: r.formatMessage(F[e]),
              ariaLabel: r.formatMessage(P[e]),
            })),
          );
        return (0, W.jsx)(c, {
          screenReaderContent: (0, W.jsx)(n, {
            id: `human-body-systems-map.controls.instructions`,
            defaultMessage: `Select an organ system and a bodily need to compare locations and trace how systems cooperate.`,
          }),
          children: (0, W.jsx)(m, {
            inputs: [
              f(`focus_system`, { min: 0, max: y.length - 1, step: 1 }, a, t, {
                value: y.indexOf(a.focus_system),
                mapValue: (e) => y[e] ?? y[0],
                options: o,
                optionLabelFormat: `text`,
                variable: r.formatMessage({
                  id: `human-body-systems-map.controls.system`,
                  defaultMessage: `System`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `human-body-systems-map.controls.system-aria`,
                  defaultMessage: `Select an organ system`,
                }),
              }),
              f(`bodyNeed`, { min: 0, max: w.length - 1, step: 1 }, a, t, {
                value: w.indexOf(a.bodyNeed),
                mapValue: (e) => w[e] ?? w[0],
                options: s,
                optionLabelFormat: `text`,
                variable: r.formatMessage({
                  id: `human-body-systems-map.controls.need`,
                  defaultMessage: `Need`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `human-body-systems-map.controls.need-aria`,
                  defaultMessage: `Select a bodily need`,
                }),
              }),
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        let t = S(e),
          r = {
            "oxygen-delivery": (0, W.jsx)(n, {
              id: `human-body-systems-map.caption.oxygen`,
              defaultMessage: `Lungs pass oxygen to blood; the heart and vessels carry it to body tissues`,
            }),
            "nutrient-delivery": (0, W.jsx)(n, {
              id: `human-body-systems-map.caption.nutrient`,
              defaultMessage: `Intestines pass nutrients to blood and fats to lymph; vessels deliver both to tissues`,
            }),
            "waste-removal": (0, W.jsx)(n, {
              id: `human-body-systems-map.caption.waste`,
              defaultMessage: `Carbon dioxide leaves via lungs; dissolved wastes via urine; undigested material via the gut`,
            }),
            "movement-response": (0, W.jsx)(n, {
              id: `human-body-systems-map.caption.movement`,
              defaultMessage: `Nerves signal muscles; muscles pull on bones to produce movement`,
            }),
          }[t.bodyNeed];
        return (0, W.jsx)(l, { children: (0, W.jsx)(s, { children: r }) });
      }));
  }))();
}
$();
export { Q as Caption, Z as Controls, X as Visualization };
//# sourceMappingURL=visualization-58f01d4ae217.js.map
