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
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import { n as v, t as y } from "./svg-arrow-110061980a04.js";
import {
  a as b,
  c as x,
  i as S,
  l as C,
  o as w,
  r as T,
  s as E,
  t as D,
} from "./model-a050f4969274.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      g(),
      v(),
      E(),
      (O = a()),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-accent)`),
      (j = `var(--learning-block-color-secondary)`),
      (M = `var(--learning-block-color-companion)`),
      (N = `var(--learning-block-accent-surface)`),
      (P = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (F = `var(--text-tertiary)`),
      (I = t({
        fallLabel: {
          id: `learningBlock.landslideRisk.fallLabel`,
          defaultMessage: `Fall`,
        },
        fallMaterial: {
          id: `learningBlock.landslideRisk.fallMaterial`,
          defaultMessage: `Rockfall`,
        },
        fallMechanism: {
          id: `learningBlock.landslideRisk.fallMechanism`,
          defaultMessage: `Fragments detach`,
        },
        fallReach: {
          id: `learningBlock.landslideRisk.fallReach`,
          defaultMessage: `Short-to-moderate runout`,
        },
        fallDescription: {
          id: `learningBlock.landslideRisk.fallDescription`,
          defaultMessage: `Rock fragments detach from the source, bounce downslope, and collect in a talus deposit`,
        },
        toppleLabel: {
          id: `learningBlock.landslideRisk.toppleLabel`,
          defaultMessage: `Topple`,
        },
        toppleMaterial: {
          id: `learningBlock.landslideRisk.toppleMaterial`,
          defaultMessage: `Rock topple`,
        },
        toppleMechanism: {
          id: `learningBlock.landslideRisk.toppleMechanism`,
          defaultMessage: `Block rotates`,
        },
        toppleReach: {
          id: `learningBlock.landslideRisk.toppleReach`,
          defaultMessage: `Near-toe accumulation`,
        },
        toppleDescription: {
          id: `learningBlock.landslideRisk.toppleDescription`,
          defaultMessage: `A rigid rock block rotates forward about its base and accumulates mainly near the toe`,
        },
        rotationalLabel: {
          id: `learningBlock.landslideRisk.rotationalLabel`,
          defaultMessage: `Rotational slide`,
        },
        rotationalMaterial: {
          id: `learningBlock.landslideRisk.rotationalMaterial`,
          defaultMessage: `Earth slide`,
        },
        rotationalMechanism: {
          id: `learningBlock.landslideRisk.rotationalMechanism`,
          defaultMessage: `Curved rupture · back-tilt`,
        },
        rotationalReach: {
          id: `learningBlock.landslideRisk.rotationalReach`,
          defaultMessage: `Moderate runout`,
        },
        rotationalDescription: {
          id: `learningBlock.landslideRisk.rotationalDescription`,
          defaultMessage: `A coherent earth mass rotates along a curved rupture surface, leaving its upper surface back-tilted toward the scarp`,
        },
        translationalLabel: {
          id: `learningBlock.landslideRisk.translationalLabel`,
          defaultMessage: `Translational slide`,
        },
        translationalMaterial: {
          id: `learningBlock.landslideRisk.translationalMaterial`,
          defaultMessage: `Earth slide`,
        },
        translationalMechanism: {
          id: `learningBlock.landslideRisk.translationalMechanism`,
          defaultMessage: `Planar rupture`,
        },
        translationalReach: {
          id: `learningBlock.landslideRisk.translationalReach`,
          defaultMessage: `Moderate-to-long runout`,
        },
        translationalDescription: {
          id: `learningBlock.landslideRisk.translationalDescription`,
          defaultMessage: `A coherent earth mass moves together along a planar weakness and can travel beyond the toe`,
        },
        spreadLabel: {
          id: `learningBlock.landslideRisk.spreadLabel`,
          defaultMessage: `Spread`,
        },
        spreadMaterial: {
          id: `learningBlock.landslideRisk.spreadMaterial`,
          defaultMessage: `Earth spread`,
        },
        spreadMechanism: {
          id: `learningBlock.landslideRisk.spreadMechanism`,
          defaultMessage: `Ground extends · cracks open`,
        },
        spreadReach: {
          id: `learningBlock.landslideRisk.spreadReach`,
          defaultMessage: `Damage can cross low ground`,
        },
        spreadDescription: {
          id: `learningBlock.landslideRisk.spreadDescription`,
          defaultMessage: `Low ground cracks and extends toward a free face over a weakened layer, carrying the building with the deforming ground`,
        },
        flowLabel: {
          id: `learningBlock.landslideRisk.flowLabel`,
          defaultMessage: `Flow`,
        },
        flowMaterial: {
          id: `learningBlock.landslideRisk.flowMaterial`,
          defaultMessage: `Debris flow`,
        },
        flowMechanism: {
          id: `learningBlock.landslideRisk.flowMechanism`,
          defaultMessage: `Mass deforms · follows channel`,
        },
        flowReach: {
          id: `learningBlock.landslideRisk.flowReach`,
          defaultMessage: `Potentially long runout`,
        },
        flowDescription: {
          id: `learningBlock.landslideRisk.flowDescription`,
          defaultMessage: `Debris deforms internally, follows the downslope channel, and can accumulate far from its source`,
        },
        stableLabel: {
          id: `learningBlock.landslideRisk.stableLabel`,
          defaultMessage: `Stable conditions`,
        },
        stableEffect: {
          id: `learningBlock.landslideRisk.stableEffect`,
          defaultMessage: `strength and support remain intact`,
        },
        saturatedLabel: {
          id: `learningBlock.landslideRisk.saturatedLabel`,
          defaultMessage: `Saturated ground`,
        },
        saturatedEffect: {
          id: `learningBlock.landslideRisk.saturatedEffect`,
          defaultMessage: `saturation can reduce strength`,
        },
        undercutLabel: {
          id: `learningBlock.landslideRisk.undercutLabel`,
          defaultMessage: `Toe cut`,
        },
        undercutEffect: {
          id: `learningBlock.landslideRisk.undercutEffect`,
          defaultMessage: `lost toe support raises susceptibility`,
        },
        shakingLabel: {
          id: `learningBlock.landslideRisk.shakingLabel`,
          defaultMessage: `Strong shaking`,
        },
        shakingEffect: {
          id: `learningBlock.landslideRisk.shakingEffect`,
          defaultMessage: `shaking can increase driving forces`,
        },
        exposureInPath: {
          id: `learningBlock.landslideRisk.exposureInPath`,
          defaultMessage: `the building lies within the hazard path`,
        },
        exposureBeyondPath: {
          id: `learningBlock.landslideRisk.exposureBeyondPath`,
          defaultMessage: `the path stops short of the building`,
        },
        exposedGround: {
          id: `learningBlock.landslideRisk.exposedGround`,
          defaultMessage: `Spreading ground · building`,
        },
      })),
      (L = {
        fall: {
          label: I.fallLabel,
          material: I.fallMaterial,
          mechanism: I.fallMechanism,
          reach: I.fallReach,
          description: I.fallDescription,
        },
        topple: {
          label: I.toppleLabel,
          material: I.toppleMaterial,
          mechanism: I.toppleMechanism,
          reach: I.toppleReach,
          description: I.toppleDescription,
        },
        "rotational slide": {
          label: I.rotationalLabel,
          material: I.rotationalMaterial,
          mechanism: I.rotationalMechanism,
          reach: I.rotationalReach,
          description: I.rotationalDescription,
        },
        "translational slide": {
          label: I.translationalLabel,
          material: I.translationalMaterial,
          mechanism: I.translationalMechanism,
          reach: I.translationalReach,
          description: I.translationalDescription,
        },
        spread: {
          label: I.spreadLabel,
          material: I.spreadMaterial,
          mechanism: I.spreadMechanism,
          reach: I.spreadReach,
          description: I.spreadDescription,
        },
        flow: {
          label: I.flowLabel,
          material: I.flowMaterial,
          mechanism: I.flowMechanism,
          reach: I.flowReach,
          description: I.flowDescription,
        },
      }),
      (R = {
        "stable conditions": { label: I.stableLabel, effect: I.stableEffect },
        "saturated ground": {
          label: I.saturatedLabel,
          effect: I.saturatedEffect,
        },
        "undercut or excavated toe": {
          label: I.undercutLabel,
          effect: I.undercutEffect,
        },
        "strong shaking": { label: I.shakingLabel, effect: I.shakingEffect },
      }),
      (z = (e, t) => {
        let n = L[t];
        return {
          label: e.formatMessage(n.label),
          material: e.formatMessage(n.material),
          mechanism: e.formatMessage(n.mechanism),
          reach: e.formatMessage(n.reach),
          description: e.formatMessage(n.description),
        };
      }),
      (B = (e, t) => {
        let n = R[t];
        return {
          label: e.formatMessage(n.label),
          effect: e.formatMessage(n.effect),
        };
      }),
      (V = ({ movement: e, endX: t }) =>
        (0, O.jsxs)(O.Fragment, {
          children: [
            e === `fall` &&
              (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsx)(`path`, {
                    d: `M 234 73 L 259 79 L 255 105 L 230 100 Z`,
                    fill: k,
                    stroke: P,
                    strokeWidth: 3,
                  }),
                  (0, O.jsxs)(`g`, {
                    fill: k,
                    stroke: P,
                    strokeWidth: 2,
                    children: [
                      (0, O.jsx)(`path`, {
                        d: `M 270 118 L 284 112 L 292 127 L 280 135 Z`,
                      }),
                      (0, O.jsx)(`path`, {
                        d: `M 309 148 L 323 142 L 329 157 L 316 165 Z`,
                      }),
                      (0, O.jsx)(`path`, {
                        d: `M 348 174 L 362 168 L 368 182 L 353 190 Z`,
                      }),
                    ],
                  }),
                  (0, O.jsx)(`path`, {
                    d: `M ${t - 86} 211 Q ${t - 48} 180 ${t - 12} 205 L ${t} 219 L ${t - 102} 219 Z`,
                    fill: k,
                    fillOpacity: 0.82,
                  }),
                  (0, O.jsx)(_, {
                    path: `M 260 106 C 300 139, 343 192, ${t} 207`,
                    color: A,
                    dashArray: `7 6`,
                    strokeWidth: 3,
                    variant: `roundedArrowAccent`,
                    endTangent: {
                      from: { x: t - 25, y: 205 },
                      to: { x: t, y: 207 },
                    },
                  }),
                ],
              }),
            e === `topple` &&
              (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsx)(`path`, {
                    d: `M 244 79 L 273 85 L 265 149 L 233 139 Z`,
                    fill: k,
                    stroke: P,
                    strokeWidth: 3,
                    transform: `rotate(18 248 141)`,
                  }),
                  (0, O.jsx)(_, {
                    path: `M 215 83 C 200 117, 216 152, 252 160`,
                    color: A,
                    strokeWidth: 4,
                    variant: `roundedArrowAccent`,
                    endTangent: {
                      from: { x: 232, y: 156 },
                      to: { x: 252, y: 160 },
                    },
                  }),
                  (0, O.jsx)(`path`, {
                    d: `M ${t - 62} 216 Q ${t - 37} 194 ${t - 10} 209 L ${t} 219 L ${t - 74} 219 Z`,
                    fill: k,
                    fillOpacity: 0.78,
                  }),
                  (0, O.jsx)(_, {
                    path: `M 276 166 Q 331 205 ${t} 211`,
                    color: A,
                    dashArray: `7 6`,
                    strokeWidth: 2.5,
                    variant: `roundedArrowAccent`,
                    endTangent: {
                      from: { x: t - 23, y: 211 },
                      to: { x: t, y: 211 },
                    },
                  }),
                ],
              }),
            e === `rotational slide` &&
              (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsx)(`path`, {
                    d: `M 229 108 L 312 94 L 369 181 Q 307 214 247 164 Z`,
                    fill: k,
                    fillOpacity: 0.9,
                    stroke: P,
                    strokeWidth: 3,
                  }),
                  (0, O.jsx)(_, {
                    path: `M 225 101 Q 221 221 370 188`,
                    color: M,
                    dashArray: `7 5`,
                    strokeWidth: 3.5,
                    variant: `guideDashed`,
                  }),
                  (0, O.jsx)(_, {
                    path: `M 278 127 C 305 113, 339 132, 338 160`,
                    color: A,
                    strokeWidth: 3,
                    variant: `roundedArrowAccent`,
                    endTangent: {
                      from: { x: 339, y: 142 },
                      to: { x: 338, y: 160 },
                    },
                  }),
                  (0, O.jsx)(`path`, {
                    d: `M ${t - 80} 212 Q ${t - 42} 190 ${t - 12} 207 L ${t} 219 L ${t - 96} 219 Z`,
                    fill: k,
                    fillOpacity: 0.72,
                  }),
                  (0, O.jsx)(_, {
                    path: `M 301 173 Q 352 218 ${t} 209`,
                    color: A,
                    strokeWidth: 3.5,
                    variant: `roundedArrowAccent`,
                    endTangent: {
                      from: { x: t - 25, y: 210 },
                      to: { x: t, y: 209 },
                    },
                  }),
                ],
              }),
            e === `translational slide` &&
              (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsx)(`path`, {
                    d: `M 218 96 L 337 147 L 390 188 L 312 186 L 229 127 Z`,
                    fill: k,
                    fillOpacity: 0.88,
                    stroke: P,
                    strokeWidth: 3,
                  }),
                  (0, O.jsx)(_, {
                    path: `M 225 129 L 390 190`,
                    color: M,
                    dashArray: `7 5`,
                    strokeWidth: 3.5,
                    variant: `guideDashed`,
                  }),
                  (0, O.jsx)(`path`, {
                    d: `M ${t - 92} 212 Q ${t - 49} 195 ${t - 12} 207 L ${t} 219 L ${t - 105} 219 Z`,
                    fill: k,
                    fillOpacity: 0.72,
                  }),
                  (0, O.jsx)(_, {
                    path: `M 265 136 L 376 187 Q 438 209 ${t} 207`,
                    color: A,
                    strokeWidth: 3.5,
                    variant: `roundedArrowAccent`,
                    endTangent: {
                      from: { x: t - 25, y: 207 },
                      to: { x: t, y: 207 },
                    },
                  }),
                ],
              }),
            e === `spread` &&
              (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsx)(`path`, {
                    d: `M 324 186 L 613 186 L 620 213 L 328 213 Z`,
                    fill: M,
                    fillOpacity: 0.84,
                  }),
                  (0, O.jsxs)(`g`, {
                    fill: k,
                    stroke: P,
                    strokeWidth: 3,
                    children: [
                      (0, O.jsx)(`path`, {
                        d: `M 322 160 L 384 162 L 378 186 L 318 184 Z`,
                      }),
                      (0, O.jsx)(`path`, {
                        d: `M 397 161 L 454 164 L 450 187 L 390 185 Z`,
                      }),
                      (0, O.jsx)(`path`, {
                        d: `M 468 163 L 524 164 L 521 187 L 462 187 Z`,
                      }),
                      (0, O.jsx)(`path`, {
                        d: `M 539 164 L 601 164 L 608 188 L 532 187 Z`,
                      }),
                    ],
                  }),
                  (0, O.jsx)(`g`, {
                    fill: `none`,
                    stroke: P,
                    strokeLinecap: `round`,
                    strokeWidth: 3,
                    children: (0, O.jsx)(`path`, {
                      d: `M 387 160 L 383 171 M 458 162 L 453 177 M 529 162 L 524 176`,
                    }),
                  }),
                  (0, O.jsx)(y, {
                    anchor: { x: 414, y: 141 },
                    toward: { x: 334, y: 136 },
                    size: 1,
                    minLength: 64,
                    maxLength: 64,
                    strokeWidth: 3,
                    color: A,
                  }),
                  (0, O.jsx)(y, {
                    anchor: { x: 473, y: 140 },
                    toward: { x: Math.max(552, t), y: 142 },
                    size: 1,
                    minLength: Math.max(68, t - 473),
                    maxLength: Math.max(68, t - 473),
                    strokeWidth: 3,
                    color: A,
                  }),
                ],
              }),
            e === `flow` &&
              (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsx)(`path`, {
                    d: `M 234 97 Q 292 128 342 162 Q 387 201 436 192 Q 480 181 ${t} 199 L ${t - 8} 219 Q 497 215 439 216 Q 378 221 323 183 Q 269 152 217 121 Z`,
                    fill: k,
                    fillOpacity: 0.9,
                    stroke: P,
                    strokeWidth: 3,
                  }),
                  (0, O.jsx)(`g`, {
                    fill: `none`,
                    stroke: P,
                    strokeLinecap: `round`,
                    strokeWidth: 3,
                    opacity: 0.8,
                    children: (0, O.jsx)(`path`, {
                      d: `M 249 123 Q 309 152 354 185 M 373 199 Q 412 207 445 201 M 458 205 Q 501 194 540 204`,
                    }),
                  }),
                  (0, O.jsxs)(`g`, {
                    fill: j,
                    stroke: P,
                    strokeWidth: 2,
                    children: [
                      (0, O.jsx)(`circle`, { cx: `300`, cy: `153`, r: `6` }),
                      (0, O.jsx)(`circle`, { cx: `347`, cy: `187`, r: `5` }),
                      (0, O.jsx)(`circle`, { cx: `413`, cy: `207`, r: `6` }),
                      (0, O.jsx)(`circle`, { cx: `488`, cy: `205`, r: `5` }),
                    ],
                  }),
                  (0, O.jsx)(_, {
                    path: `M 231 102 Q 293 135 347 180 Q 425 223 ${t} 201`,
                    color: A,
                    dashArray: `8 6`,
                    strokeWidth: 3.5,
                    variant: `roundedArrowAccent`,
                    endTangent: {
                      from: { x: t - 24, y: 203 },
                      to: { x: t, y: 201 },
                    },
                  }),
                ],
              }),
          ],
        })),
      (H = ({ movement: e, endX: t }) => {
        let n = 102 + ((t - 442) / 172) * 48;
        return (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsx)(`path`, {
              d: `M 7 27 L 37 27 L 57 39 L 85 68 L 153 68 L 153 98 L 7 98 Z`,
              fill: N,
            }),
            (0, O.jsx)(`path`, {
              d: `M 7 27 L 37 27 L 57 39 L 85 68 L 153 68`,
              fill: `none`,
              stroke: F,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: 2.5,
            }),
            e === `fall` &&
              (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsxs)(`g`, {
                    fill: k,
                    children: [
                      (0, O.jsx)(`path`, {
                        d: `M 50 32 L 59 36 L 56 45 L 47 41 Z`,
                      }),
                      (0, O.jsx)(`path`, {
                        d: `M 63 47 L 71 44 L 75 52 L 68 57 Z`,
                      }),
                      (0, O.jsx)(`path`, {
                        d: `M 80 59 L 88 56 L 92 63 L 84 67 Z`,
                      }),
                    ],
                  }),
                  (0, O.jsx)(`path`, {
                    d: `M ${n - 24} 73 Q ${n - 14} 61 ${n - 2} 71 L ${n + 4} 78 L ${n - 29} 78 Z`,
                    fill: k,
                  }),
                  (0, O.jsx)(_, {
                    path: `M 57 42 Q 81 67 ${n} 72`,
                    color: A,
                    strokeWidth: 3,
                    variant: `roundedArrowAccent`,
                    endTangent: {
                      from: { x: n - 12, y: 70 },
                      to: { x: n, y: 72 },
                    },
                  }),
                ],
              }),
            e === `topple` &&
              (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsx)(`path`, {
                    d: `M 48 31 L 61 36 L 56 60 L 44 54 Z`,
                    fill: k,
                    transform: `rotate(18 48 57)`,
                  }),
                  (0, O.jsx)(_, {
                    path: `M 40 27 C 34 43, 39 58, 53 62`,
                    color: A,
                    strokeWidth: 3,
                    variant: `roundedArrowAccent`,
                    endTangent: {
                      from: { x: 45, y: 60 },
                      to: { x: 53, y: 62 },
                    },
                  }),
                ],
              }),
            e === `rotational slide` &&
              (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsx)(`path`, {
                    d: `M 49 42 L 77 36 L 99 67 Q 75 83 55 61 Z`,
                    fill: k,
                  }),
                  (0, O.jsx)(_, {
                    path: `M 48 38 Q 45 88 102 70`,
                    color: M,
                    dashArray: `5 4`,
                    strokeWidth: 2.5,
                    variant: `guideDashed`,
                  }),
                  (0, O.jsx)(_, {
                    path: `M 67 46 C 81 41, 92 49, 89 62`,
                    color: A,
                    strokeWidth: 3,
                    variant: `roundedArrowAccent`,
                    endTangent: {
                      from: { x: 90, y: 55 },
                      to: { x: 89, y: 62 },
                    },
                  }),
                ],
              }),
            e === `translational slide` &&
              (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsx)(`path`, {
                    d: `M 48 36 L 78 48 L 101 67 L 79 65 L 49 45 Z`,
                    fill: k,
                  }),
                  (0, O.jsx)(_, {
                    path: `M 48 45 L 102 69`,
                    color: M,
                    dashArray: `5 4`,
                    strokeWidth: 2.5,
                    variant: `guideDashed`,
                  }),
                  (0, O.jsx)(_, {
                    path: `M 60 43 L 97 67 L ${n} 71`,
                    color: A,
                    strokeWidth: 3,
                    variant: `roundedArrowAccent`,
                    endTangent: {
                      from: { x: n - 12, y: 70 },
                      to: { x: n, y: 71 },
                    },
                  }),
                ],
              }),
            e === `spread` &&
              (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsx)(`path`, {
                    d: `M 77 66 L 151 66 L 154 82 L 76 82 Z`,
                    fill: M,
                  }),
                  (0, O.jsxs)(`g`, {
                    fill: k,
                    stroke: P,
                    strokeWidth: 2,
                    children: [
                      (0, O.jsx)(`path`, {
                        d: `M 74 55 L 96 56 L 93 67 L 71 65 Z`,
                      }),
                      (0, O.jsx)(`path`, {
                        d: `M 100 56 L 120 56 L 118 67 L 97 67 Z`,
                      }),
                      (0, O.jsx)(`path`, {
                        d: `M 125 56 L 150 56 L 153 68 L 122 67 Z`,
                      }),
                    ],
                  }),
                  (0, O.jsx)(y, {
                    anchor: { x: 115, y: 45 },
                    toward: { x: 78, y: 45 },
                    size: 1,
                    minLength: 26,
                    maxLength: 26,
                    strokeWidth: 2.5,
                    color: A,
                  }),
                ],
              }),
            e === `flow` &&
              (0, O.jsx)(`path`, {
                d: `M 50 36 Q 72 46 87 62 Q 102 76 ${n} 67 L ${n - 2} 81 Q 102 84 79 69 Q 61 51 43 44 Z`,
                fill: k,
                stroke: P,
                strokeWidth: 2,
              }),
            (0, O.jsxs)(`g`, {
              transform:
                e === `spread` ? `translate(124 38)` : `translate(128 49)`,
              children: [
                (0, O.jsx)(`path`, {
                  d: `M 0 9 L 12 0 L 24 9 L 22 9 L 22 22 L 2 22 L 2 9 Z`,
                  fill: j,
                }),
                (0, O.jsx)(`path`, {
                  d: `M 6 11 L 11 11 L 11 17 L 6 17 Z`,
                  fill: P,
                }),
              ],
            }),
          ],
        });
      }),
      (U = ({ values: e, presentationMode: t = `standard` }) => {
        let r = i(),
          a = S(e),
          o = z(r, a.movement),
          s = B(r, a.condition),
          c = r.formatMessage(
            a.assetExposed ? I.exposureInPath : I.exposureBeyondPath,
          ),
          l = r.formatMessage(
            {
              id: `learningBlock.landslideRisk.visualAlt`,
              defaultMessage: `{movement}. {condition}. {exposure}. Destabilizing conditions can raise susceptibility but do not predict failure.`,
            },
            { movement: o.description, condition: s.effect, exposure: c },
          );
        if (t === `thumbnail`)
          return (0, O.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
            children: (0, O.jsx)(`svg`, {
              className: `h-full w-full`,
              viewBox: `0 0 160 108`,
              preserveAspectRatio: `xMidYMid meet`,
              role: `img`,
              "aria-label": l,
              children: (0, O.jsx)(H, {
                movement: a.movement,
                endX: a.runoutEndX,
              }),
            }),
          });
        let u = a.condition === `saturated ground`,
          d = a.condition === `undercut or excavated toe`,
          f = a.condition === `strong shaking`,
          p = a.movement === `spread`;
        return (0, O.jsx)(`div`, {
          className: `text-token-text-primary flex min-h-0 w-full items-center justify-center px-6 pb-6`,
          "data-learning-block-wide-width": `40rem`,
          "data-landslide-risk-visualization": !0,
          children: (0, O.jsxs)(`div`, {
            className: `flex min-h-0 w-full max-w-[700px] flex-col justify-between gap-1`,
            "data-landslide-risk-scene": !0,
            children: [
              (0, O.jsxs)(`div`, {
                className: `flex items-start justify-between gap-3 text-xs font-semibold`,
                children: [
                  (0, O.jsx)(`span`, {
                    className: `text-token-text-secondary`,
                    children: o.material,
                  }),
                  (0, O.jsx)(`span`, {
                    className: `text-token-text-secondary text-right`,
                    children: o.mechanism,
                  }),
                ],
              }),
              (0, O.jsxs)(`svg`, {
                className: `min-h-0 w-full grow`,
                viewBox: `28 28 604 206`,
                preserveAspectRatio: `none`,
                role: `img`,
                "aria-label": l,
                children: [
                  (0, O.jsx)(`path`, {
                    d: p
                      ? `M 30 72 L 143 72 L 207 92 L 271 130 L 321 185 L 630 185 L 630 230 L 30 230 Z`
                      : `M 30 72 L 143 72 L 207 92 L 299 143 L 388 202 L 630 202 L 630 230 L 30 230 Z`,
                    fill: N,
                  }),
                  (0, O.jsx)(`path`, {
                    d: p
                      ? `M 30 72 L 143 72 L 207 92 L 271 130 L 321 185 L 630 185`
                      : `M 30 72 L 143 72 L 207 92 L 299 143 L 388 202 L 630 202`,
                    fill: `none`,
                    stroke: F,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                    strokeWidth: 3,
                  }),
                  (0, O.jsxs)(`g`, {
                    fill: `none`,
                    stroke: P,
                    strokeLinecap: `round`,
                    strokeWidth: 3,
                    opacity: 0.9,
                    children: [
                      (0, O.jsx)(`path`, {
                        d: `M 46 118 Q 124 113 191 136 T 322 195 T 516 217`,
                      }),
                      (0, O.jsx)(`path`, {
                        d: `M 46 161 Q 146 153 219 178 T 354 216 T 562 224`,
                      }),
                    ],
                  }),
                  u &&
                    (0, O.jsxs)(O.Fragment, {
                      children: [
                        (0, O.jsx)(`path`, {
                          d: p
                            ? `M 59 164 Q 156 150 224 178 T 320 212 L 613 216`
                            : `M 59 164 Q 158 150 229 177 T 364 216 L 579 222`,
                          fill: `none`,
                          stroke: M,
                          strokeLinecap: `round`,
                          strokeWidth: 10,
                          opacity: 0.42,
                        }),
                        (0, O.jsx)(`g`, {
                          fill: M,
                          opacity: 0.94,
                          children: [105, 145, 185, 225].map((e, t) =>
                            (0, O.jsx)(
                              `path`,
                              {
                                d: `M ${e} ${40 + t * 2} C ${e - 7} ${53 + t * 2}, ${e - 7} ${59 + t * 2}, ${e} ${64 + t * 2} C ${e + 7} ${59 + t * 2}, ${e + 7} ${53 + t * 2}, ${e} ${40 + t * 2} Z`,
                              },
                              e,
                            ),
                          ),
                        }),
                      ],
                    }),
                  d &&
                    (0, O.jsxs)(O.Fragment, {
                      children: [
                        (0, O.jsx)(`path`, {
                          d: p
                            ? `M 290 181 L 352 181 L 333 230 L 277 230 Z`
                            : `M 359 196 L 427 196 L 409 230 L 347 230 Z`,
                          fill: P,
                        }),
                        (0, O.jsx)(`path`, {
                          d: p
                            ? `M 278 229 L 290 181 L 352 181`
                            : `M 348 229 L 359 196 L 427 196`,
                          fill: `none`,
                          stroke: A,
                          strokeDasharray: `7 5`,
                          strokeLinecap: `round`,
                          strokeLinejoin: `round`,
                          strokeWidth: 3,
                        }),
                      ],
                    }),
                  f &&
                    (0, O.jsxs)(`g`, {
                      fill: `none`,
                      stroke: M,
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                      strokeWidth: 3,
                      children: [
                        (0, O.jsx)(`path`, {
                          d: `M 51 42 L 66 35 L 81 42 L 96 35 L 111 42`,
                        }),
                        (0, O.jsx)(`path`, {
                          d: `M 138 41 L 153 34 L 168 41 L 183 34 L 198 41`,
                        }),
                        (0, O.jsx)(`path`, {
                          d: `M 202 78 L 210 91 L 201 103 L 208 116`,
                        }),
                      ],
                    }),
                  (0, O.jsx)(V, { movement: a.movement, endX: a.runoutEndX }),
                  (0, O.jsxs)(`g`, {
                    transform: p ? `translate(549 119)` : `translate(572 169)`,
                    children: [
                      (0, O.jsx)(`path`, {
                        d: `M 0 18 L 22 0 L 44 18 L 40 18 L 40 42 L 4 42 L 4 18 Z`,
                        fill: j,
                      }),
                      (0, O.jsx)(`path`, {
                        d: `M 9 22 L 19 22 L 19 34 L 9 34 Z M 26 22 L 35 22 L 35 30 L 26 30 Z`,
                        fill: P,
                      }),
                    ],
                  }),
                  a.assetExposed &&
                    !p &&
                    (0, O.jsx)(`path`, {
                      d: `M 564 218 L 580 218 L 572 204 Z`,
                      fill: A,
                      stroke: P,
                      strokeWidth: 2,
                    }),
                ],
              }),
              (0, O.jsxs)(`div`, {
                className: `text-token-text-tertiary flex items-end justify-between gap-3 text-xs font-semibold`,
                children: [
                  (0, O.jsx)(`span`, {
                    children: (0, O.jsx)(n, {
                      id: `learningBlock.landslideRisk.source`,
                      defaultMessage: `Source`,
                    }),
                  }),
                  (0, O.jsx)(`span`, {
                    className: `text-right`,
                    children: p
                      ? r.formatMessage(I.exposedGround)
                      : (0, O.jsx)(n, {
                          id: `learningBlock.landslideRisk.runout`,
                          defaultMessage: `Runout · building`,
                        }),
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (W = ({ values: e, setValues: t }) => {
        let n = i(),
          r = S(e),
          a = p(
            T.map((e, t) => {
              let r = n.formatMessage(L[e].label);
              return { value: t, label: r, ariaLabel: r };
            }),
          ),
          s = p(
            D.map((e, t) => {
              let r = n.formatMessage(R[e].label);
              return { value: t, label: r, ariaLabel: r };
            }),
          );
        return (0, O.jsx)(u, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.landslideRisk.controlsHelp`,
            defaultMessage: `Select a movement type and slope condition to compare the source, travel path, and exposed building.`,
          }),
          children: (0, O.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: T.length - 1,
                step: 1,
                value: C(r.movement),
                options: a,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.landslideRisk.movementControl`,
                  defaultMessage: `Movement type`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, initial_movement_type: x(e) }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: D.length - 1,
                step: 1,
                value: w(r.condition),
                options: s,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.landslideRisk.conditionControl`,
                  defaultMessage: `Slope condition`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, slope_condition: b(e) }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (G = ({ values: e }) => {
        let t = i(),
          r = S(e),
          a = z(t, r.movement),
          o = B(t, r.condition),
          s = t.formatMessage(
            r.assetExposed ? I.exposureInPath : I.exposureBeyondPath,
          );
        return (0, O.jsx)(d, {
          reserveLines: 2,
          children: (0, O.jsx)(l, {
            children: (0, O.jsx)(n, {
              id: `learningBlock.landslideRisk.caption`,
              defaultMessage: `{reach}; {condition}. {exposure}`,
              values: { reach: a.reach, condition: o.effect, exposure: s },
            }),
          }),
        });
      }));
  }))();
}
K();
export { G as Caption, W as Controls, U as Visualization };
//# sourceMappingURL=visualization-db17ee9cdf87.js.map
