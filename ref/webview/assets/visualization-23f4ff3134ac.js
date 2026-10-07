import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  cfn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import {
  n as g,
  r as ee,
  t as te,
} from "./input-selector-group-55b516b8b3e2.js";
import { n as ne, t as re } from "./use-learning-block-drag-fe2770a378b9.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    ((_ = `_scene_lsn77_1`),
      (v = `_headings_lsn77_8`),
      (y = `_sampleResults_lsn77_9`),
      (b = `_heading_lsn77_8`),
      (x = `_vessels_lsn77_20`),
      (S = `_vessel_lsn77_20`),
      (C = `_particles_lsn77_41`),
      (w = `_particle_lsn77_41`),
      (T = `_componentA_lsn77_60`),
      (E = `_componentB_lsn77_64`),
      (D = `_phase_lsn77_70`),
      (O = `_sampleBand_lsn77_78`),
      (k = `_sampleHandle_lsn77_89`),
      (A = `_sampleResult_lsn77_9`),
      (j = `_chips_lsn77_119`),
      (M = `_chip_lsn77_119`),
      (N = `_chipB_lsn77_132`),
      (P = `_thumbnail_lsn77_137`),
      (F = {
        scene: _,
        headings: v,
        sampleResults: y,
        heading: b,
        vessels: x,
        vessel: S,
        particles: C,
        particle: w,
        componentA: T,
        componentB: E,
        phase: D,
        sampleBand: O,
        sampleHandle: k,
        sampleResult: A,
        chips: j,
        chip: M,
        chipB: N,
        thumbnail: P,
      }));
  }))();
}
var L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (a(),
      (L = o()),
      r(),
      l(),
      u(),
      ee(),
      m(),
      re(),
      I(),
      (R = s()),
      (z = t({
        homogeneous: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.homogeneous`,
          defaultMessage: `Homogeneous`,
        },
        heterogeneous: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.heterogeneous`,
          defaultMessage: `Heterogeneous`,
        },
        saltWater: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.salt_water`,
          defaultMessage: `Salt water`,
        },
        sandWater: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.sand_water`,
          defaultMessage: `Sand in water`,
        },
        sportsDrink: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.sports_drink`,
          defaultMessage: `Sports drink`,
        },
        oilVinegar: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.oil_vinegar`,
          defaultMessage: `Oil + vinegar`,
        },
        air: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.air`,
          defaultMessage: `Air`,
        },
        granite: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.granite`,
          defaultMessage: `Granite`,
        },
        exampleChoice: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.example_choice`,
          defaultMessage: `Mixture examples`,
        },
        optionSalt: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.option_salt`,
          defaultMessage: `Salt`,
        },
        optionSports: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.option_sports`,
          defaultMessage: `Drink`,
        },
        optionAir: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.option_air`,
          defaultMessage: `Air`,
        },
        optionSaltAria: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.option_salt_aria`,
          defaultMessage: `Salt water and sand in water`,
        },
        optionSportsAria: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.option_sports_aria`,
          defaultMessage: `Sports drink and oil and vinegar`,
        },
        optionAirAria: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.option_air_aria`,
          defaultMessage: `Air and granite`,
        },
        samplePosition: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.sample_position`,
          defaultMessage: `Sample position`,
        },
        sampleTop: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.sample_top`,
          defaultMessage: `top`,
        },
        sampleUpper: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.sample_upper`,
          defaultMessage: `upper-middle`,
        },
        sampleMiddle: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.sample_middle`,
          defaultMessage: `middle`,
        },
        sampleLower: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.sample_lower`,
          defaultMessage: `lower-middle`,
        },
        sampleBottom: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.sample_bottom`,
          defaultMessage: `bottom`,
        },
        water: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.water`,
          defaultMessage: `water`,
        },
        salt: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.salt`,
          defaultMessage: `salt`,
        },
        sand: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.sand`,
          defaultMessage: `sand`,
        },
        solutes: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.solutes`,
          defaultMessage: `solutes`,
        },
        oil: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.oil`,
          defaultMessage: `oil`,
        },
        vinegar: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.vinegar`,
          defaultMessage: `vinegar`,
        },
        nitrogen: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.nitrogen`,
          defaultMessage: `nitrogen`,
        },
        oxygen: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.oxygen`,
          defaultMessage: `oxygen`,
        },
        lightMinerals: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.light_minerals`,
          defaultMessage: `light minerals`,
        },
        darkMinerals: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.dark_minerals`,
          defaultMessage: `dark minerals`,
        },
        caption: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.caption`,
          defaultMessage: `{region}: {homogeneousA}/{homogeneousB} {homogeneousCountA}:{homogeneousCountB} throughout; {heterogeneousA}/{heterogeneousB} {heterogeneousCountA}:{heterogeneousCountB} here`,
        },
        aria: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.aria`,
          defaultMessage: `Particle diagrams comparing homogeneous {homogeneousExample} and heterogeneous {heterogeneousExample}. The linked sample is at the {region}. The homogeneous sample contains {homogeneousCountA} {homogeneousA} and {homogeneousCountB} {homogeneousB}, and stays consistent across locations. The heterogeneous sample contains {heterogeneousCountA} {heterogeneousA} and {heterogeneousCountB} {heterogeneousB} here, and changes across locations.`,
        },
        keyboardHelp: {
          id: `learning_blocks.homogeneous_vs_heterogeneous_mixture.keyboard_help`,
          defaultMessage: `Use the sample-position slider to move the linked sampling windows through both containers.`,
        },
      })),
      (B = [
        `salt water vs sand in water`,
        `sports drink vs oil and vinegar`,
        `air vs granite`,
      ]),
      (V = (e) =>
        Number.isFinite(e) ? Math.min(4, Math.max(0, Math.round(e))) : 2),
      (H = (e) => (B.includes(e) ? e : B[0])),
      (U = (e, t) =>
        t === `sports drink vs oil and vinegar`
          ? {
              homogeneous: e.formatMessage(z.sportsDrink),
              heterogeneous: e.formatMessage(z.oilVinegar),
            }
          : t === `air vs granite`
            ? {
                homogeneous: e.formatMessage(z.air),
                heterogeneous: e.formatMessage(z.granite),
              }
            : {
                homogeneous: e.formatMessage(z.saltWater),
                heterogeneous: e.formatMessage(z.sandWater),
              }),
      (W = (e, t) =>
        t === `sports drink vs oil and vinegar`
          ? {
              homogeneousA: e.formatMessage(z.water),
              homogeneousB: e.formatMessage(z.solutes),
              heterogeneousA: e.formatMessage(z.oil),
              heterogeneousB: e.formatMessage(z.vinegar),
            }
          : t === `air vs granite`
            ? {
                homogeneousA: e.formatMessage(z.nitrogen),
                homogeneousB: e.formatMessage(z.oxygen),
                heterogeneousA: e.formatMessage(z.lightMinerals),
                heterogeneousB: e.formatMessage(z.darkMinerals),
              }
            : {
                homogeneousA: e.formatMessage(z.water),
                homogeneousB: e.formatMessage(z.salt),
                heterogeneousA: e.formatMessage(z.water),
                heterogeneousB: e.formatMessage(z.sand),
              }),
      (G = (e, t) =>
        e.formatMessage(
          [
            z.sampleTop,
            z.sampleUpper,
            z.sampleMiddle,
            z.sampleLower,
            z.sampleBottom,
          ][t],
        )),
      (K = {
        "salt water vs sand in water": [6, 6, 4, 1, 0],
        "sports drink vs oil and vinegar": [0, 0, 2, 6, 6],
        "air vs granite": [5, 2, 4, 1, 0],
      }),
      (q = [1, 4, 0, 3, 5]),
      (J = ({ componentA: e, componentB: t }) =>
        (0, R.jsxs)(`span`, {
          "aria-hidden": !0,
          className: F.chips,
          children: [
            Array.from({ length: e }, (e, t) =>
              (0, R.jsx)(
                `span`,
                { className: n(F.chip, F.componentA) },
                `a-${t}`,
              ),
            ),
            Array.from({ length: t }, (e, t) =>
              (0, R.jsx)(
                `span`,
                { className: n(F.chip, F.chipB, F.componentB) },
                `b-${t}`,
              ),
            ),
          ],
        })),
      (Y = ({ example: e, heterogeneous: t = !1, thumbnail: r = !1 }) => {
        let i = r ? 3 : 6;
        return (0, R.jsx)(`div`, {
          "aria-hidden": !0,
          className: F.particles,
          children: Array.from({ length: i * 5 }, (a, o) => {
            let s = Math.floor(o / i),
              c = o % i,
              l = Math.round((K[e][s] / 6) * i),
              u = r ? Math.floor(q[s] / 2) : q[s],
              d = t ? c < l : c !== u;
            return (0, R.jsx)(
              `span`,
              { className: n(F.particle, d ? F.componentA : F.componentB) },
              o,
            );
          }),
        });
      }),
      (X = ({ values: e, setValues: t, presentationMode: r = `standard` }) => {
        let a = i(),
          o = (0, L.useRef)(null),
          s = H(e.initial_example),
          l = V(e.samplePosition),
          u = U(a, s),
          d = W(a, s),
          f = K[s][l],
          p = 6 - f,
          m = r === `thumbnail`,
          h = `${l * 20}%`,
          g = ne({
            elementRef: o,
            disabled: m,
            onDrag: ({ bounds: e, clientY: n }) => {
              let r = Math.min(
                4,
                Math.max(0, Math.floor(((n - e.top) / e.height) * 5)),
              );
              t(
                (e) =>
                  V(e.samplePosition) === r ? e : { ...e, samplePosition: r },
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
          });
        return (0, R.jsxs)(`div`, {
          "aria-label": a.formatMessage(z.aria, {
            homogeneousExample: u.homogeneous,
            heterogeneousExample: u.heterogeneous,
            region: G(a, l),
            ...d,
            homogeneousCountA: 5,
            homogeneousCountB: 1,
            heterogeneousCountA: f,
            heterogeneousCountB: p,
          }),
          "data-learning-block-wide-width": `40rem`,
          className: n(F.scene, `text-token-text-primary`, m && F.thumbnail),
          role: `img`,
          children: [
            m
              ? null
              : (0, R.jsxs)(`div`, {
                  className: F.headings,
                  children: [
                    (0, R.jsxs)(`div`, {
                      className: F.heading,
                      children: [
                        (0, R.jsx)(`div`, {
                          className: `text-token-text-secondary text-xs`,
                          children: a.formatMessage(z.homogeneous),
                        }),
                        (0, R.jsx)(`div`, {
                          className: `text-xs font-semibold`,
                          children: u.homogeneous,
                        }),
                      ],
                    }),
                    (0, R.jsxs)(`div`, {
                      className: F.heading,
                      children: [
                        (0, R.jsx)(`div`, {
                          className: `text-token-text-secondary text-xs`,
                          children: a.formatMessage(z.heterogeneous),
                        }),
                        (0, R.jsx)(`div`, {
                          className: `text-xs font-semibold`,
                          children: u.heterogeneous,
                        }),
                      ],
                    }),
                  ],
                }),
            (0, R.jsxs)(`div`, {
              "aria-hidden": !0,
              className: F.vessels,
              onPointerCancel: g.handlePointerEnd,
              onPointerDown: (e) => g.startDrag(`sample`, e),
              onPointerMove: g.handlePointerMove,
              onPointerUp: g.handlePointerEnd,
              ref: o,
              children: [
                (0, R.jsxs)(`div`, {
                  className: F.vessel,
                  children: [
                    (0, R.jsx)(Y, { example: s, thumbnail: m }),
                    (0, R.jsx)(`div`, {
                      className: F.sampleBand,
                      style: { top: h },
                    }),
                  ],
                }),
                (0, R.jsxs)(`div`, {
                  className: F.vessel,
                  children: [
                    s === `air vs granite`
                      ? null
                      : (0, R.jsx)(`div`, { className: F.phase }),
                    (0, R.jsx)(Y, {
                      example: s,
                      heterogeneous: !0,
                      thumbnail: m,
                    }),
                    (0, R.jsx)(`div`, {
                      className: F.sampleBand,
                      style: { top: h },
                    }),
                  ],
                }),
                m
                  ? null
                  : (0, R.jsx)(`div`, {
                      className: n(F.sampleHandle, `text-xs font-semibold`),
                      style: { top: `calc(${h} + 10%)` },
                      children: `↕`,
                    }),
              ],
            }),
            m
              ? null
              : (0, R.jsxs)(`div`, {
                  className: F.sampleResults,
                  children: [
                    (0, R.jsx)(`div`, {
                      className: F.sampleResult,
                      children: (0, R.jsx)(J, { componentA: 5, componentB: 1 }),
                    }),
                    (0, R.jsx)(`div`, {
                      className: F.sampleResult,
                      children: (0, R.jsx)(J, { componentA: f, componentB: p }),
                    }),
                  ],
                }),
          ],
        });
      }),
      (Z = ({ values: e, setValues: t }) => {
        let n = i(),
          r = H(e.initial_example),
          a = V(e.samplePosition),
          o = h([
            {
              value: 0,
              label: n.formatMessage(z.optionSalt),
              ariaLabel: n.formatMessage(z.optionSaltAria),
            },
            {
              value: 1,
              label: n.formatMessage(z.optionSports),
              ariaLabel: n.formatMessage(z.optionSportsAria),
            },
            {
              value: 2,
              label: n.formatMessage(z.optionAir),
              ariaLabel: n.formatMessage(z.optionAirAria),
            },
          ]);
        return (0, R.jsx)(f, {
          screenReaderContent: n.formatMessage(z.keyboardHelp),
          children: (0, R.jsx)(te, {
            inputs: [
              g(`initial_example`, { min: 0, max: 2, step: 1 }, e, t, {
                ariaLabel: n.formatMessage(z.exampleChoice),
                mapValue: (e) => B[e] ?? B[0],
                options: o,
                value: B.indexOf(r),
                variable: ``,
              }),
              g(`samplePosition`, { min: 0, max: 4, step: 1 }, e, t, {
                ariaLabel: n.formatMessage(z.samplePosition),
                ariaValueText: G(n, a),
                showValueInput: !1,
                sliderStyle: `stepped`,
                value: a,
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        let t = i(),
          n = H(e.initial_example),
          r = V(e.samplePosition),
          a = W(t, n),
          o = K[n][r];
        return (0, R.jsx)(p, {
          reserveLines: 2,
          children: (0, R.jsx)(d, {
            children: t.formatMessage(z.caption, {
              region: G(t, r),
              ...a,
              homogeneousCountA: 5,
              homogeneousCountB: 1,
              heterogeneousCountA: o,
              heterogeneousCountB: 6 - o,
            }),
          }),
        });
      }));
  }))();
}
$();
export { Q as Caption, Z as Controls, X as Visualization };
//# sourceMappingURL=visualization-23f4ff3134ac.js.map
