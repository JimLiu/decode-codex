import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Ein as n,
  Nin as r,
  Oin as i,
  Rin as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as _,
  c as v,
  u as ee,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as te, t as ne } from "./learning-block-path-6cee608f096f.js";
import { n as re, t as ie } from "./learning-block-image-icon-22e99e57012f.js";
import { n as ae, t as oe } from "./type-11d77b78e3d4.js";
var se;
function ce() {
  return (ce = e(() => {
    se =
      `` +
      new URL(
        `image-icon-adult-butterfly-v1@3x-e174fa87fe31.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var le;
function ue() {
  return (ue = e(() => {
    le =
      `` +
      new URL(
        `image-icon-adult-chicken-v1@3x-53e0bd4e6f6c.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var de;
function fe() {
  return (fe = e(() => {
    de =
      `` +
      new URL(
        `image-icon-adult-dog-v1@3x-3a3caebbdfca.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var pe;
function me() {
  return (me = e(() => {
    pe =
      `` +
      new URL(
        `image-icon-adult-frog-v1@3x-440833f3a957.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var he;
function ge() {
  return (ge = e(() => {
    he =
      `` +
      new URL(
        `image-icon-butterfly-egg-leaf-v1@3x-b03feb3b5918.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var _e;
function ve() {
  return (ve = e(() => {
    _e =
      `` +
      new URL(
        `image-icon-caterpillar-v1@3x-8271757d305b.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `image-icon-chick-v1@3x-fa8d4c160adf.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(
        `image-icon-chicken-egg-v1@3x-2f6aa3ce6b39.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(
        `image-icon-chrysalis-v1@3x-4f52949f577d.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(
        `image-icon-frog-eggs-v1@3x-6a0c78bffa09.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(
        `image-icon-froglet-v1@3x-a20f2483f289.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var k;
function A() {
  return (A = e(() => {
    k =
      `` +
      new URL(
        `image-icon-puppy-v1@3x-bc629501f146.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var j;
function M() {
  return (M = e(() => {
    j =
      `` +
      new URL(
        `image-icon-tadpole-v1@3x-df901b9653fe.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var N;
function P() {
  return (P = e(() => {
    N =
      `` +
      new URL(
        `image-icon-young-dog-v1@3x-d55869aed31b.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var F;
function I() {
  return (I = e(() => {
    (ce(),
      ue(),
      fe(),
      me(),
      ge(),
      ve(),
      b(),
      S(),
      w(),
      E(),
      O(),
      A(),
      M(),
      P(),
      (F = {
        butterfly: { colorMode: `semantic`, source: se },
        butterflyEgg: { colorMode: `semantic`, source: he },
        caterpillar: { colorMode: `semantic`, source: _e },
        chick: { colorMode: `semantic`, source: y },
        chicken: { colorMode: `semantic`, source: le },
        chickenEgg: { colorMode: `semantic`, source: x },
        chrysalis: { colorMode: `semantic`, source: C },
        dog: { colorMode: `semantic`, source: de },
        frog: { colorMode: `semantic`, source: pe },
        frogEggs: { colorMode: `semantic`, source: T },
        froglet: { colorMode: `semantic`, source: D },
        puppy: { colorMode: `semantic`, source: k },
        tadpole: { colorMode: `semantic`, source: j },
        youngDog: { colorMode: `semantic`, source: N },
      }));
  }))();
}
var L, ye, R, z, be;
function xe() {
  return (xe = e(() => {
    (oe(),
      (L = ae.parameters.animal.allowedValues),
      (ye = {
        butterfly: [`butterflyEgg`, `caterpillar`, `chrysalis`, `butterfly`],
        frog: [`frogEggs`, `tadpole`, `froglet`, `frog`],
        chicken: [`chickenEgg`, `chick`, `chicken`],
        mammal: [`puppy`, `youngDog`, `dog`],
      }),
      (R = (e) => ye[e]),
      (z = (e) => {
        let t = L.includes(e.animal)
            ? e.animal
            : ae.parameters.animal.defaultValue,
          n = R(t).length;
        return {
          animal: t,
          stageIndex: Number.isFinite(e.stageIndex)
            ? Math.min(n, Math.max(0, Math.round(e.stageIndex ?? 0)))
            : 0,
        };
      }),
      (be = (e, t, n) => {
        let r = R(e).length,
          i = R(t).length;
        return n >= r ? i : n === r - 1 ? i - 1 : Math.min(n, i - 2);
      }));
  }))();
}
var B, V, H, U, W, G, K, q, J, Y, X, Se, Z, Q, Ce, $, we, Te, Ee, De, Oe, ke;
function Ae() {
  return (Ae = e(() => {
    (c(),
      i(),
      l(),
      p(),
      h(),
      ee(),
      re(),
      te(),
      I(),
      xe(),
      (B = o()),
      (V = `var(--learning-block-accent)`),
      (H = `var(--learning-block-accent-surface)`),
      (U = `var(--learning-block-color-primary)`),
      (W = `var(--learning-block-color-secondary)`),
      (G = `var(--learning-block-color-companion)`),
      (K = `var(--learning-block-color-third)`),
      (q = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (J = `var(--text-primary)`),
      (Y = `var(--text-secondary)`),
      (X = (e, t) => {
        switch (t) {
          case `butterfly`:
            return e.formatMessage({
              id: `learningBlock.animalLifeCycle.animal.butterfly`,
              defaultMessage: `Butterfly`,
            });
          case `frog`:
            return e.formatMessage({
              id: `learningBlock.animalLifeCycle.animal.frog`,
              defaultMessage: `Frog`,
            });
          case `chicken`:
            return e.formatMessage({
              id: `learningBlock.animalLifeCycle.animal.chicken`,
              defaultMessage: `Chicken`,
            });
          case `mammal`:
            return e.formatMessage({
              id: `learningBlock.animalLifeCycle.animal.mammal`,
              defaultMessage: `Mammal`,
            });
        }
      }),
      (Se = (e, t) => {
        let r = {
          butterflyEgg: n({
            id: `learningBlock.animalLifeCycle.stage.butterflyEgg`,
            defaultMessage: `Egg`,
          }),
          caterpillar: n({
            id: `learningBlock.animalLifeCycle.stage.caterpillar`,
            defaultMessage: `Caterpillar (larva)`,
          }),
          chrysalis: n({
            id: `learningBlock.animalLifeCycle.stage.chrysalis`,
            defaultMessage: `Chrysalis (pupa)`,
          }),
          butterfly: n({
            id: `learningBlock.animalLifeCycle.stage.butterfly`,
            defaultMessage: `Adult butterfly`,
          }),
          frogEggs: n({
            id: `learningBlock.animalLifeCycle.stage.frogEggs`,
            defaultMessage: `Eggs`,
          }),
          tadpole: n({
            id: `learningBlock.animalLifeCycle.stage.tadpole`,
            defaultMessage: `Tadpole`,
          }),
          froglet: n({
            id: `learningBlock.animalLifeCycle.stage.froglet`,
            defaultMessage: `Froglet`,
          }),
          frog: n({
            id: `learningBlock.animalLifeCycle.stage.frog`,
            defaultMessage: `Adult frog`,
          }),
          chickenEgg: n({
            id: `learningBlock.animalLifeCycle.stage.chickenEgg`,
            defaultMessage: `Egg`,
          }),
          chick: n({
            id: `learningBlock.animalLifeCycle.stage.chick`,
            defaultMessage: `Chick`,
          }),
          chicken: n({
            id: `learningBlock.animalLifeCycle.stage.chicken`,
            defaultMessage: `Adult chicken`,
          }),
          puppy: n({
            id: `learningBlock.animalLifeCycle.stage.puppy`,
            defaultMessage: `Baby (puppy)`,
          }),
          youngDog: n({
            id: `learningBlock.animalLifeCycle.stage.youngDog`,
            defaultMessage: `Young dog`,
          }),
          dog: n({
            id: `learningBlock.animalLifeCycle.stage.dog`,
            defaultMessage: `Adult dog`,
          }),
        };
        return e.formatMessage({
          ...r[t],
          description: `A named stage in the animal life-cycle diagram.`,
        });
      }),
      (Z = (e, t) => R(t).map((t) => ({ art: t, label: Se(e, t) }))),
      (Q = (e, t) =>
        t === `mammal`
          ? e.formatMessage({
              id: `learningBlock.animalLifeCycle.nextGeneration.young`,
              defaultMessage: `New baby`,
            })
          : e.formatMessage({
              id: `learningBlock.animalLifeCycle.nextGeneration.eggs`,
              defaultMessage: `New eggs`,
            })),
      (Ce = (e, t) =>
        t
          ? e.formatMessage({
              id: `learningBlock.animalLifeCycle.change.form`,
              defaultMessage: `Changes form`,
            })
          : e.formatMessage({
              id: `learningBlock.animalLifeCycle.change.gradual`,
              defaultMessage: `Grows gradually`,
            })),
      ($ = ({ art: e, image: t = !1 }) => {
        if (t) {
          let t =
            e === `chrysalis`
              ? { width: 47, height: 58 }
              : e === `chickenEgg`
                ? { width: 48, height: 56 }
                : { width: 64, height: 56 };
          return (0, B.jsx)(ie, {
            asset: F[e],
            height: t.height,
            width: t.width,
            x: -t.width / 2,
            y: -t.height / 2,
          });
        }
        switch (e) {
          case `butterflyEgg`:
            return (0, B.jsxs)(`g`, {
              children: [
                (0, B.jsx)(`path`, {
                  d: `M-25 10 Q-2-14 25 8 Q2 23-25 10Z`,
                  fill: W,
                }),
                (0, B.jsx)(`path`, {
                  d: `M-20 10 Q0 7 20 9`,
                  fill: `none`,
                  stroke: q,
                  strokeWidth: 1.5,
                }),
                [-9, 0, 9].map((e) =>
                  (0, B.jsx)(
                    `ellipse`,
                    {
                      cx: e,
                      cy: 2,
                      rx: 4,
                      ry: 5.5,
                      fill: q,
                      stroke: U,
                      strokeWidth: 1.4,
                    },
                    e,
                  ),
                ),
              ],
            });
          case `caterpillar`:
            return (0, B.jsxs)(`g`, {
              children: [
                (0, B.jsx)(`path`, {
                  d: `M-26 17 Q1 9 27 17`,
                  fill: `none`,
                  stroke: W,
                  strokeWidth: 3,
                  strokeLinecap: `round`,
                }),
                [-17, -8, 1, 10, 19].map((e, t) =>
                  (0, B.jsx)(
                    `circle`,
                    {
                      cx: e,
                      cy: t % 2 ? 4 : 2,
                      r: 8,
                      fill: t === 4 ? G : W,
                      stroke: q,
                      strokeWidth: 1.2,
                    },
                    e,
                  ),
                ),
                (0, B.jsx)(`circle`, { cx: 21, cy: 0, r: 1.4, fill: J }),
                (0, B.jsx)(`path`, {
                  d: `M19-6l-3-7M23-6l3-7`,
                  stroke: Y,
                  strokeWidth: 1.4,
                  strokeLinecap: `round`,
                }),
              ],
            });
          case `chrysalis`:
            return (0, B.jsxs)(`g`, {
              children: [
                (0, B.jsx)(`path`, {
                  d: `M-27-16H26`,
                  stroke: W,
                  strokeWidth: 3,
                  strokeLinecap: `round`,
                }),
                (0, B.jsx)(`path`, { d: `M0-15v6`, stroke: Y, strokeWidth: 2 }),
                (0, B.jsx)(`path`, {
                  d: `M0-9 C16-7 17 11 0 23 C-16 11-16-7 0-9Z`,
                  fill: G,
                  stroke: U,
                  strokeWidth: 1.5,
                }),
                (0, B.jsx)(`path`, {
                  d: `M-10 7Q0 12 10 7M-11 1Q0 6 11 1`,
                  fill: `none`,
                  stroke: q,
                  strokeWidth: 1.5,
                }),
              ],
            });
          case `butterfly`:
            return (0, B.jsxs)(`g`, {
              children: [
                (0, B.jsx)(`path`, {
                  d: `M-3 0 C-31-31-33 3-7 6 C-27 15-19 28-3 10Z`,
                  fill: G,
                  stroke: U,
                  strokeWidth: 1.4,
                }),
                (0, B.jsx)(`path`, {
                  d: `M3 0 C31-31 33 3 7 6 C27 15 19 28 3 10Z`,
                  fill: G,
                  stroke: U,
                  strokeWidth: 1.4,
                }),
                (0, B.jsx)(`ellipse`, {
                  cx: 0,
                  cy: 4,
                  rx: 3.5,
                  ry: 13,
                  fill: U,
                }),
                (0, B.jsx)(`path`, {
                  d: `M-1-7Q-9-18-13-16M1-7Q9-18 13-16`,
                  fill: `none`,
                  stroke: U,
                  strokeWidth: 1.5,
                  strokeLinecap: `round`,
                }),
                (0, B.jsx)(`circle`, { cx: -17, cy: 0, r: 3, fill: q }),
                (0, B.jsx)(`circle`, { cx: 17, cy: 0, r: 3, fill: q }),
              ],
            });
          case `frogEggs`:
            return (0, B.jsx)(`g`, {
              children: [
                [-14, -4],
                [-3, -10],
                [9, -7],
                [17, 3],
                [6, 11],
                [-7, 9],
                [-19, 7],
              ].map(([e, t]) =>
                (0, B.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, B.jsx)(`circle`, {
                        cx: e,
                        cy: t,
                        r: 8,
                        fill: H,
                        stroke: G,
                        strokeWidth: 1.3,
                      }),
                      (0, B.jsx)(`circle`, { cx: e, cy: t, r: 2.7, fill: U }),
                    ],
                  },
                  `${e}-${t}`,
                ),
              ),
            });
          case `tadpole`:
            return (0, B.jsxs)(`g`, {
              children: [
                (0, B.jsx)(`path`, {
                  d: `M8 2 Q26-19 30 7 Q20-1 8 10`,
                  fill: G,
                  stroke: U,
                  strokeWidth: 1.3,
                }),
                (0, B.jsx)(`ellipse`, {
                  cx: -4,
                  cy: 5,
                  rx: 17,
                  ry: 12,
                  fill: U,
                }),
                (0, B.jsx)(`circle`, { cx: -10, cy: 2, r: 1.5, fill: q }),
              ],
            });
          case `froglet`:
          case `frog`: {
            let t = e === `frog`;
            return (0, B.jsxs)(`g`, {
              transform: t ? `scale(1.08)` : `scale(.88)`,
              children: [
                t
                  ? null
                  : (0, B.jsx)(`path`, {
                      d: `M17 10Q33 13 29 26Q23 17 13 18`,
                      fill: G,
                      stroke: U,
                      strokeWidth: 1.2,
                    }),
                (0, B.jsx)(`ellipse`, {
                  cx: 0,
                  cy: 7,
                  rx: 22,
                  ry: 15,
                  fill: W,
                  stroke: U,
                  strokeWidth: 1.4,
                }),
                (0, B.jsx)(`circle`, {
                  cx: -11,
                  cy: -5,
                  r: 7,
                  fill: W,
                  stroke: U,
                  strokeWidth: 1.4,
                }),
                (0, B.jsx)(`circle`, {
                  cx: 11,
                  cy: -5,
                  r: 7,
                  fill: W,
                  stroke: U,
                  strokeWidth: 1.4,
                }),
                (0, B.jsx)(`circle`, { cx: -11, cy: -6, r: 1.6, fill: J }),
                (0, B.jsx)(`circle`, { cx: 11, cy: -6, r: 1.6, fill: J }),
                (0, B.jsx)(`path`, {
                  d: `M-14 14l-13 11 12-2M14 14l13 11-12-2M-7 17l-6 9M7 17l6 9`,
                  fill: `none`,
                  stroke: U,
                  strokeWidth: 2.2,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                }),
              ],
            });
          }
          case `chickenEgg`:
            return (0, B.jsx)(`path`, {
              d: `M0-23 C23 0 18 24 0 24 C-18 24-23 0 0-23Z`,
              fill: H,
              stroke: U,
              strokeWidth: 1.8,
            });
          case `chick`:
            return (0, B.jsxs)(`g`, {
              children: [
                (0, B.jsx)(`ellipse`, {
                  cx: 2,
                  cy: 7,
                  rx: 22,
                  ry: 17,
                  fill: K,
                  stroke: U,
                  strokeWidth: 1.4,
                }),
                (0, B.jsx)(`circle`, {
                  cx: -10,
                  cy: -7,
                  r: 13,
                  fill: K,
                  stroke: U,
                  strokeWidth: 1.4,
                }),
                (0, B.jsx)(`path`, { d: `M-20-5l-11 4 11 4Z`, fill: G }),
                (0, B.jsx)(`circle`, { cx: -14, cy: -9, r: 1.4, fill: J }),
                (0, B.jsx)(`path`, {
                  d: `M-2 22v7m0 0-5 3m5-3 5 3M12 22v7m0 0-5 3m5-3 5 3`,
                  stroke: U,
                  strokeWidth: 1.5,
                  strokeLinecap: `round`,
                }),
              ],
            });
          case `chicken`:
            return (0, B.jsxs)(`g`, {
              children: [
                (0, B.jsx)(`path`, {
                  d: `M5-1 Q36-15 31 16 Q16 29-10 20 Q-20 8-11-1Z`,
                  fill: G,
                  stroke: U,
                  strokeWidth: 1.5,
                }),
                (0, B.jsx)(`circle`, {
                  cx: -13,
                  cy: -9,
                  r: 13,
                  fill: G,
                  stroke: U,
                  strokeWidth: 1.5,
                }),
                (0, B.jsx)(`path`, {
                  d: `M-11-21q3-9 7-3q5-6 7 2q7-1 4 6`,
                  fill: K,
                }),
                (0, B.jsx)(`path`, { d: `M-25-8l-12 4 12 4Z`, fill: K }),
                (0, B.jsx)(`circle`, { cx: -17, cy: -12, r: 1.5, fill: J }),
                (0, B.jsx)(`path`, {
                  d: `M-3 19v10m0 0-6 4m6-4 6 4M13 20v9m0 0-6 4m6-4 6 4`,
                  stroke: U,
                  strokeWidth: 1.6,
                  strokeLinecap: `round`,
                }),
              ],
            });
          case `puppy`:
          case `youngDog`:
          case `dog`:
            return (0, B.jsxs)(`g`, {
              transform: `scale(${e === `puppy` ? 0.74 : e === `youngDog` ? 0.9 : 1.05})`,
              children: [
                (0, B.jsx)(`ellipse`, {
                  cx: 4,
                  cy: 9,
                  rx: 27,
                  ry: 15,
                  fill: G,
                  stroke: U,
                  strokeWidth: 1.5,
                }),
                (0, B.jsx)(`circle`, {
                  cx: -20,
                  cy: 0,
                  r: 15,
                  fill: G,
                  stroke: U,
                  strokeWidth: 1.5,
                }),
                (0, B.jsx)(`path`, { d: `M-27-10q2-15 12-5l-3 15Z`, fill: U }),
                (0, B.jsx)(`path`, { d: `M-34 0l-8 6 11 3Z`, fill: U }),
                (0, B.jsx)(`circle`, { cx: -24, cy: -3, r: 1.5, fill: J }),
                (0, B.jsx)(`path`, {
                  d: `M-9 21v12M8 23v10M20 19v14M29 4Q44-8 42-18`,
                  fill: `none`,
                  stroke: U,
                  strokeWidth: 3,
                  strokeLinecap: `round`,
                }),
              ],
            });
        }
      }),
      (we = ({ x: e, y: t, text: n, active: r }) =>
        (0, B.jsx)(v, {
          x: e - 68,
          y: t,
          width: 136,
          height: 36,
          ..._,
          fill: `transparent`,
          children: (0, B.jsx)(`foreignObject`, {
            x: 0,
            y: 0,
            width: 136,
            height: 36,
            overflow: `visible`,
            children: (0, B.jsx)(`div`, {
              className: `flex h-full w-full items-start justify-center text-center ${r ? `text-token-text-primary text-xs font-semibold` : `text-token-text-secondary text-xs`}`,
              children: n,
            }),
          }),
        })),
      (Te = t({
        butterflyEgg: {
          id: `learningBlock.animalLifeCycle.caption.butterflyEgg`,
          defaultMessage: `A caterpillar hatches.`,
        },
        caterpillar: {
          id: `learningBlock.animalLifeCycle.caption.caterpillar`,
          defaultMessage: `It grows and forms a chrysalis.`,
        },
        chrysalis: {
          id: `learningBlock.animalLifeCycle.caption.chrysalis`,
          defaultMessage: `An adult butterfly emerges.`,
        },
        butterfly: {
          id: `learningBlock.animalLifeCycle.caption.butterfly`,
          defaultMessage: `The adult lays new eggs.`,
        },
        frogEggs: {
          id: `learningBlock.animalLifeCycle.caption.frogEggs`,
          defaultMessage: `Tadpoles hatch from the eggs.`,
        },
        tadpole: {
          id: `learningBlock.animalLifeCycle.caption.tadpole`,
          defaultMessage: `Legs grow as the tail shortens.`,
        },
        froglet: {
          id: `learningBlock.animalLifeCycle.caption.froglet`,
          defaultMessage: `The tail disappears as it grows.`,
        },
        frog: {
          id: `learningBlock.animalLifeCycle.caption.frog`,
          defaultMessage: `The adult lays new eggs.`,
        },
        chickenEgg: {
          id: `learningBlock.animalLifeCycle.caption.chickenEgg`,
          defaultMessage: `A chick hatches from the egg.`,
        },
        chick: {
          id: `learningBlock.animalLifeCycle.caption.chick`,
          defaultMessage: `The chick grows into an adult.`,
        },
        chicken: {
          id: `learningBlock.animalLifeCycle.caption.chicken`,
          defaultMessage: `The adult produces new eggs.`,
        },
        puppy: {
          id: `learningBlock.animalLifeCycle.caption.puppy`,
          defaultMessage: `The puppy grows into a young dog.`,
        },
        youngDog: {
          id: `learningBlock.animalLifeCycle.caption.youngDog`,
          defaultMessage: `The young dog grows into an adult.`,
        },
        dog: {
          id: `learningBlock.animalLifeCycle.caption.dog`,
          defaultMessage: `The adult can have a new puppy.`,
        },
      })),
      (Ee = (e, t, n, r) => {
        if (n === r.length)
          return {
            title: e.formatMessage({
              id: `learningBlock.animalLifeCycle.caption.newGeneration.title`,
              defaultMessage: `Next generation`,
            }),
            body:
              t === `mammal`
                ? e.formatMessage({
                    id: `learningBlock.animalLifeCycle.caption.newGeneration.mammal`,
                    defaultMessage: `A new baby begins the cycle.`,
                  })
                : e.formatMessage({
                    id: `learningBlock.animalLifeCycle.caption.newGeneration.eggs`,
                    defaultMessage: `New eggs begin the cycle again.`,
                  }),
          };
        let i = r[n] ?? r[0];
        return { title: i.label, body: e.formatMessage(Te[i.art]) };
      }),
      (De = ({ values: e }) => {
        let t = a(),
          n = z(e),
          r = Z(t, n.animal),
          i = Ee(t, n.animal, n.stageIndex, r);
        return (0, B.jsxs)(f, {
          reserveLines: 3,
          children: [
            (0, B.jsx)(u, { variant: `title`, children: i.title }),
            (0, B.jsx)(u, { children: i.body }),
          ],
        });
      }),
      (Oe = ({ values: e, setValues: t }) => {
        let n = a(),
          i = z(e),
          o = Z(n, i.animal),
          c = m(L.map((e, t) => ({ value: t, label: X(n, e) }))),
          l =
            i.stageIndex === o.length
              ? Q(n, i.animal)
              : (o[i.stageIndex]?.label ?? o[0].label);
        return (0, B.jsx)(d, {
          screenReaderContent: (0, B.jsx)(r, {
            id: `learningBlock.animalLifeCycle.controls.description`,
            defaultMessage: `Choose an animal, then move through its stages to follow the life cycle into the next generation.`,
          }),
          children: (0, B.jsx)(g, {
            inputs: [
              {
                min: 0,
                max: L.length - 1,
                step: 1,
                value: L.indexOf(i.animal),
                options: c,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.animalLifeCycle.controls.animal`,
                  defaultMessage: `Animal`,
                }),
                onChange: (e) => {
                  let n =
                    L[Math.min(L.length - 1, Math.max(0, Math.round(e)))] ??
                    L[0];
                  t(
                    z({ animal: n, stageIndex: be(i.animal, n, i.stageIndex) }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                min: 0,
                max: o.length,
                step: 1,
                value: i.stageIndex,
                sliderStyle: `stepped`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.animalLifeCycle.controls.stage`,
                  defaultMessage: `Life-cycle stage`,
                }),
                ariaValueText: l,
                onChange: (e) =>
                  t(
                    z({ ...i, stageIndex: e }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (ke = ({ values: e, presentationMode: t = `standard` }) => {
        let n = a(),
          r = z(e),
          i = Z(n, r.animal),
          o = t === `thumbnail`,
          s = i.length,
          c = { x: 180, y: s === 4 ? 126 : 142 },
          l = s === 4 ? 100 : 106,
          u = s === 4 ? 76 : 92,
          d = i.map((e, t) => {
            let n = -Math.PI / 2 + (t * Math.PI * 2) / s;
            return { x: c.x + Math.cos(n) * l, y: c.y + Math.sin(n) * u };
          }),
          f = r.stageIndex === s ? 0 : r.stageIndex,
          p = r.stageIndex === s ? s - 1 : r.stageIndex,
          m = r.animal === `butterfly` || r.animal === `frog`,
          h = n.formatMessage(
            {
              id: `learningBlock.animalLifeCycle.visualization.aria`,
              defaultMessage: `{animal} life cycle: {sequence}. The highlighted step is {current}. {change} {reproduction}`,
            },
            {
              animal: X(n, r.animal),
              sequence: n.formatList(
                i.map((e) => e.label),
                { style: `long`, type: `conjunction` },
              ),
              current:
                r.stageIndex === s
                  ? Q(n, r.animal)
                  : (i[r.stageIndex]?.label ?? i[0].label),
              change: m
                ? n.formatMessage({
                    id: `learningBlock.animalLifeCycle.visualization.change.form`,
                    defaultMessage: `The young and adult have very different body forms.`,
                  })
                : n.formatMessage({
                    id: `learningBlock.animalLifeCycle.visualization.change.gradual`,
                    defaultMessage: `The young grows gradually and resembles the adult.`,
                  }),
              reproduction:
                r.animal === `mammal`
                  ? n.formatMessage({
                      id: `learningBlock.animalLifeCycle.visualization.reproduction.young`,
                      defaultMessage: `The adult can have a new baby, beginning a new generation.`,
                    })
                  : n.formatMessage({
                      id: `learningBlock.animalLifeCycle.visualization.reproduction.eggs`,
                      defaultMessage: `The adult produces new eggs, beginning a new generation.`,
                    }),
            },
          );
        if (o) {
          let e = { x: 60, y: 60 },
            t = i.map((t, n) => {
              let r = -Math.PI / 2 + (n * Math.PI * 2) / s;
              return { x: e.x + Math.cos(r) * 39, y: e.y + Math.sin(r) * 37 };
            });
          return (0, B.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-center justify-center`,
            children: (0, B.jsxs)(`svg`, {
              role: `img`,
              "aria-label": h,
              viewBox: `0 0 120 120`,
              className: `h-full w-full`,
              children: [
                t.map((e, n) => {
                  let r = t[(n + 1) % s],
                    i = r.x - e.x,
                    a = r.y - e.y,
                    o = Math.hypot(i, a),
                    c = { x: e.x + (i / o) * 19, y: e.y + (a / o) * 17 },
                    l = { x: r.x - (i / o) * 19, y: r.y - (a / o) * 17 },
                    u = { x: (c.x + l.x) / 2, y: (c.y + l.y) / 2 },
                    d = n === p;
                  return (0, B.jsx)(
                    ne,
                    {
                      path: `M${c.x} ${c.y} Q${u.x} ${u.y} ${l.x} ${l.y}`,
                      endTangent: { from: u, to: l },
                      variant: `roundedArrowAccent`,
                      color: d ? V : U,
                      strokeWidth: d ? 2.8 : 1.8,
                      opacity: d ? 1 : 0.65,
                    },
                    `${n}-thumbnail-arrow`,
                  );
                }),
                t.map((e, t) => {
                  let n = t === f;
                  return (0, B.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, B.jsx)(`ellipse`, {
                          cx: e.x,
                          cy: e.y,
                          rx: 19,
                          ry: 17,
                          fill: n ? H : q,
                          stroke: n ? V : `var(--border-light)`,
                          strokeWidth: n ? 1.8 : 0.9,
                        }),
                        (0, B.jsx)(`g`, {
                          transform: `translate(${e.x} ${e.y - 1}) scale(.42)`,
                          children: (0, B.jsx)($, { art: i[t].art }),
                        }),
                      ],
                    },
                    `${i[t].art}-thumbnail`,
                  );
                }),
              ],
            }),
          });
        }
        return (0, B.jsx)(`div`, {
          className: `text-token-text-primary flex max-h-[380px] w-full items-center justify-center px-6 pb-6`,
          style: { height: `284px` },
          children: (0, B.jsxs)(`svg`, {
            role: `img`,
            "aria-label": h,
            viewBox: `0 0 360 282`,
            className: `h-full w-full max-w-[540px]`,
            children: [
              d.map((e, t) => {
                let n = d[(t + 1) % s],
                  r = n.x - e.x,
                  i = n.y - e.y,
                  a = Math.hypot(r, i),
                  o = { x: r / a, y: i / a },
                  l = 1 / Math.sqrt((o.x / 42) ** 2 + (o.y / 34) ** 2),
                  u = { x: e.x + o.x * (l + 4), y: e.y + o.y * (l + 4) },
                  f = { x: n.x - o.x * (l + 4), y: n.y - o.y * (l + 4) },
                  m = { x: (u.x + f.x) / 2, y: (u.y + f.y) / 2 },
                  h = { x: m.x - c.x, y: m.y - c.y },
                  g = Math.hypot(h.x, h.y),
                  _ = { x: m.x - (h.x / g) * 26, y: m.y - (h.y / g) * 26 },
                  v = t === p;
                return (0, B.jsx)(
                  ne,
                  {
                    path: `M${u.x} ${u.y} Q${_.x} ${_.y} ${f.x} ${f.y}`,
                    endTangent: { from: _, to: f },
                    variant: `roundedArrowAccent`,
                    color: v ? V : U,
                    strokeWidth: v ? 4 : 2.5,
                    opacity: v ? 1 : 0.45,
                  },
                  `${t}-arrow`,
                );
              }),
              d.map((e, t) => {
                let n = t === f,
                  r = e.y + 36;
                return (0, B.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, B.jsx)(`ellipse`, {
                        cx: e.x,
                        cy: e.y + 2,
                        rx: 42,
                        ry: 34,
                        fill: n ? H : q,
                        stroke: n ? V : `var(--border-light)`,
                        strokeWidth: n ? 2.5 : 1.2,
                      }),
                      (0, B.jsx)(`g`, {
                        transform: `translate(${e.x} ${e.y})`,
                        children: (0, B.jsx)($, { art: i[t].art, image: !0 }),
                      }),
                      (0, B.jsx)(we, {
                        x: e.x,
                        y: r,
                        text: i[t].label,
                        active: n,
                      }),
                    ],
                  },
                  i[t]?.art ?? t,
                );
              }),
              (0, B.jsx)(`foreignObject`, {
                x: 118,
                y: c.y - 18,
                width: 124,
                height: 36,
                overflow: `visible`,
                children: (0, B.jsx)(`div`, {
                  className: `flex h-full w-full items-center justify-center text-center`,
                  children: (0, B.jsx)(`span`, {
                    className: `text-token-text-secondary text-xs font-semibold`,
                    children: Ce(n, m),
                  }),
                }),
              }),
            ],
          }),
        });
      }));
  }))();
}
Ae();
export {
  De as AnimalLifeCycleCaption,
  Oe as AnimalLifeCycleControls,
  ke as AnimalLifeCycleVisualization,
};
//# sourceMappingURL=visualization-eff83693e4ff.js.map
