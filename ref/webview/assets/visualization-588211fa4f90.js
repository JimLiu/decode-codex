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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, r as v, t as y } from "./button-a9047f567576.js";
var b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    ((b = [
      0, 1, 0, 2, 0, 1, 0, 3, 0, 1, 0, 2, 0, 1, 0, 2, 0, 1, 0, 3, 0, 1, 0, 2, 0,
      1, 0, 1, 0, 1,
    ]),
      (x = (e, t, n) => Math.min(n, Math.max(t, e))),
      (S = (e) => ({
        effect: e.effect === `founder` ? `founder` : `bottleneck`,
        sampleSize: Number.isFinite(e.sampleSize)
          ? x(Math.round(e.sampleSize / 2) * 2, 2, 12)
          : 6,
        sampleRound: Number.isFinite(e.sampleRound)
          ? Math.max(0, Math.trunc(e.sampleRound))
          : 0,
      })),
      (C = (e) => {
        let t = Array.from({ length: b.length }, (e, t) => t),
          n = (e) => {
            let t = e >>> 0;
            return (
              (t ^= t >>> 16),
              (t = Math.imul(t, 2146121005)),
              (t ^= t >>> 15),
              (t = Math.imul(t, 2221713035)),
              (t ^= t >>> 16),
              t >>> 0
            );
          },
          r = n((e + 2654435769) >>> 0),
          i = () => ((r = (r + 2654435769) >>> 0), n(r));
        for (let e = t.length - 1; e > 0; --e) {
          let n = e + 1,
            r = 4294967296 - (4294967296 % n),
            a = i();
          for (; a >= r; ) a = i();
          let o = a % n;
          [t[e], t[o]] = [t[o], t[e]];
        }
        return t;
      }),
      (w = (e) => [0, 1, 2, 3].map((t) => e.filter((e) => e === t).length)),
      (T = (e, t) => {
        let n = e.flatMap((e, t) => (e > 0 ? [t] : [])),
          r = e.reduce((e, t) => e + t, 0),
          i = Math.min(Math.max(t, n.length), r),
          a = e.map((e) => +(e > 0));
        for (let t = n.length; t < i; t += 1) {
          let t = n[0],
            o = -1 / 0;
          for (let s of n) {
            let n = (e[s] / r) * i - a[s];
            n > o && ((o = n), (t = s));
          }
          a[t] += 1;
        }
        let o = [];
        for (; o.length < i; )
          for (let e of n) a[e] !== 0 && (o.push(e), --a[e]);
        return o;
      }),
      (E = (e) => {
        let t = S(e),
          n = C(t.sampleRound)
            .slice(0, t.sampleSize)
            .map((e) => b[e]),
          r = Math.ceil(b.length / n.length),
          i = Array.from({ length: r }, () => n).flat(),
          a = w(b),
          o = w(n),
          s = w(i),
          c = o.filter((e, t) => e === 0 && a[t] > 0).length;
        return {
          values: t,
          source: b,
          sample: n,
          descendants: i,
          sourceCounts: a,
          sampleCounts: o,
          descendantCounts: s,
          missing: c,
        };
      }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    ((O = `_visualization_1ebn2_1`),
      (k = `_stage_1ebn2_16`),
      (A = `_sampleStage_1ebn2_17`),
      (j = `_stageLabel_1ebn2_25`),
      (M = `_population_1ebn2_34`),
      (N = `_samplePopulation_1ebn2_35`),
      (P = `_token_1ebn2_62`),
      (F = `_frequencyMark_1ebn2_63`),
      (I = `_frequency_1ebn2_63`),
      (L = `_frequencyPart_1ebn2_100`),
      (R = `_route_1ebn2_116`),
      (z = {
        visualization: O,
        stage: k,
        sampleStage: A,
        stageLabel: j,
        population: M,
        samplePopulation: N,
        token: P,
        frequencyMark: F,
        frequency: I,
        frequencyPart: L,
        route: R,
      }));
  }))();
}
var V, H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (o(),
      n(),
      s(),
      v(),
      p(),
      d(),
      h(),
      D(),
      B(),
      (V = i()),
      (H = [
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-secondary)`,
        `var(--learning-block-color-companion)`,
        `var(--learning-block-color-fourth)`,
      ]),
      (U = ({ tokens: e, compact: t }) =>
        (0, V.jsx)(`div`, {
          className: t ? z.samplePopulation : z.population,
          children: e.map((e, t) =>
            (0, V.jsx)(
              `span`,
              {
                className: z.token,
                "data-variant": e,
                style: { "--token-color": H[e] },
              },
              `${t}-${e}`,
            ),
          ),
        })),
      (W = ({ counts: e }) => {
        let t = e.reduce((e, t) => e + t, 0);
        return (0, V.jsx)(`div`, {
          className: z.frequency,
          "aria-hidden": `true`,
          children: e.map((e, n) =>
            e === 0
              ? null
              : (0, V.jsx)(
                  `span`,
                  {
                    className: z.frequencyPart,
                    "data-variant": n,
                    style: { "--part-color": H[n], flexGrow: e / t },
                    children: (0, V.jsx)(`span`, {
                      className: z.frequencyMark,
                      "data-variant": n,
                    }),
                  },
                  n,
                ),
          ),
        });
      }),
      (G = ({ founder: e, growth: t }) =>
        (0, V.jsxs)(`svg`, {
          className: z.route,
          viewBox: `0 0 40 80`,
          "aria-hidden": `true`,
          children: [
            !e && !t
              ? (0, V.jsxs)(V.Fragment, {
                  children: [
                    (0, V.jsx)(g, {
                      from: { x: 3, y: 16 },
                      to: { x: 24, y: 36 },
                      variant: `solidNeutral`,
                      color: `var(--text-secondary)`,
                      strokeWidth: 2,
                    }),
                    (0, V.jsx)(g, {
                      from: { x: 3, y: 64 },
                      to: { x: 24, y: 44 },
                      variant: `solidNeutral`,
                      color: `var(--text-secondary)`,
                      strokeWidth: 2,
                    }),
                  ],
                })
              : null,
            (0, V.jsx)(g, {
              from: { x: !e && !t ? 19 : 3, y: 40 },
              to: { x: 37, y: 40 },
              variant: `roundedArrowAccent`,
              color: t
                ? `var(--learning-block-color-primary)`
                : `var(--text-secondary)`,
              strokeWidth: 2,
            }),
          ],
        })),
      (K = ({ values: e, presentationMode: n }) => {
        let i = r(),
          {
            values: a,
            source: o,
            sample: s,
            descendants: c,
            sourceCounts: l,
            sampleCounts: u,
            descendantCounts: d,
            missing: f,
          } = E(e),
          p = a.effect === `founder`,
          m = n === `thumbnail`,
          h = m ? T(l, 8) : o,
          g = m ? T(u, 6) : s,
          _ = m ? T(u, 8) : c,
          v = i.formatMessage(
            {
              id: `learning-block.founder-effect-and-bottleneck.visual-aria`,
              defaultMessage: `{effect, select, founder {Founder effect} other {Population bottleneck}}. A source population of 30 with four variants contributes {effect, select, founder {{sampleSize, plural, one {# founder} other {# founders}}} other {{sampleSize, plural, one {# survivor} other {# survivors}}}}. The population that grows afterward contains only the sampled variants; {missing, plural, =0 {no variant is missing} one {one variant is missing} other {# variants are missing}}.`,
            },
            { effect: a.effect, sampleSize: a.sampleSize, missing: f },
          );
        return (0, V.jsxs)(`div`, {
          className: `${z.visualization} text-token-text-primary`,
          role: `img`,
          "aria-label": v,
          "data-learning-block-time-loop": ``,
          "data-thumbnail": m || void 0,
          children: [
            (0, V.jsxs)(`div`, {
              className: z.stage,
              children: [
                (0, V.jsx)(`span`, {
                  className: `${z.stageLabel} text-xs font-semibold`,
                  children: (0, V.jsx)(t, {
                    id: `learning-block.founder-effect-and-bottleneck.source`,
                    defaultMessage: `Source`,
                  }),
                }),
                (0, V.jsx)(U, { tokens: h }),
                !m && (0, V.jsx)(W, { counts: l }),
              ],
            }),
            (0, V.jsx)(G, { founder: p }),
            (0, V.jsxs)(`div`, {
              className: z.sampleStage,
              children: [
                (0, V.jsx)(`span`, {
                  className: `${z.stageLabel} text-xs font-semibold`,
                  children: p
                    ? (0, V.jsx)(t, {
                        id: `learning-block.founder-effect-and-bottleneck.founders`,
                        defaultMessage: `Founders`,
                      })
                    : (0, V.jsx)(t, {
                        id: `learning-block.founder-effect-and-bottleneck.survivors`,
                        defaultMessage: `Survivors`,
                      }),
                }),
                (0, V.jsx)(U, { tokens: g, compact: !0 }),
                !m && (0, V.jsx)(W, { counts: u }),
              ],
            }),
            (0, V.jsx)(G, { growth: !0 }),
            (0, V.jsxs)(`div`, {
              className: z.stage,
              children: [
                (0, V.jsx)(`span`, {
                  className: `${z.stageLabel} text-xs font-semibold`,
                  children: p
                    ? (0, V.jsx)(t, {
                        id: `learning-block.founder-effect-and-bottleneck.new-population`,
                        defaultMessage: `New population`,
                      })
                    : (0, V.jsx)(t, {
                        id: `learning-block.founder-effect-and-bottleneck.recovered`,
                        defaultMessage: `Recovered`,
                      }),
                }),
                (0, V.jsx)(U, { tokens: _ }),
                !m && (0, V.jsx)(W, { counts: d }),
              ],
            }),
          ],
        });
      }),
      (q = ({ values: e, setValues: n }) => {
        let i = r(),
          { values: o } = E(e),
          s = o.effect === `founder`,
          c = i.formatMessage({
            id: `learning-block.founder-effect-and-bottleneck.bottleneck-option`,
            defaultMessage: `Bottleneck`,
          }),
          u = i.formatMessage({
            id: `learning-block.founder-effect-and-bottleneck.founder-option`,
            defaultMessage: `Founder effect`,
          }),
          d = i.formatMessage(
            {
              id: `learning-block.founder-effect-and-bottleneck.members-control`,
              defaultMessage: `{effect, select, founder {Founders} other {Survivors}}`,
            },
            { effect: o.effect },
          ),
          p = i.formatMessage(
            {
              id: `learning-block.founder-effect-and-bottleneck.members-aria`,
              defaultMessage: `Number of {effect, select, founder {founders} other {survivors}}`,
            },
            { effect: o.effect },
          );
        return (0, V.jsxs)(l, {
          screenReaderContent: i.formatMessage({
            id: `learning-block.founder-effect-and-bottleneck.instructions`,
            defaultMessage: `Choose a bottleneck or founder event, change the number sampled, or take another chance sample to compare genetic drift outcomes.`,
          }),
          children: [
            (0, V.jsx)(m, {
              inputs: [
                {
                  min: 0,
                  max: 1,
                  step: 1,
                  value: +!!s,
                  options: f([
                    { value: 0, label: c },
                    { value: 1, label: u },
                  ]),
                  optionLabelFormat: `text`,
                  ariaLabel: i.formatMessage({
                    id: `learning-block.founder-effect-and-bottleneck.event-control`,
                    defaultMessage: `Chance-sampling event`,
                  }),
                  onChange: (e) =>
                    n(
                      (t) => ({
                        ...S(t),
                        effect: e === 1 ? `founder` : `bottleneck`,
                      }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
                {
                  min: 2,
                  max: 12,
                  step: 2,
                  value: o.sampleSize,
                  variable: d,
                  variableFormat: `text`,
                  ariaLabel: p,
                  ariaValueText: i.formatMessage(
                    {
                      id: `learning-block.founder-effect-and-bottleneck.members-value`,
                      defaultMessage: `{count} {effect, select, founder {founders} other {survivors}}`,
                    },
                    { count: o.sampleSize, effect: o.effect },
                  ),
                  formatValueForInput: (e) =>
                    i.formatNumber(Math.round(e), { maximumFractionDigits: 0 }),
                  onChange: (e) =>
                    n(
                      (t) => ({ ...S(t), sampleSize: e }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, V.jsx)(_, {
              children: (0, V.jsx)(y, {
                onClick: () =>
                  n((e) => {
                    let t = S(e);
                    return { ...t, sampleRound: t.sampleRound + 1 };
                  }, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
                children: (0, V.jsx)(t, {
                  id: `learning-block.founder-effect-and-bottleneck.resample`,
                  defaultMessage: `Take another chance sample`,
                }),
              }),
            }),
          ],
        });
      }),
      (J = ({ values: e }) => {
        let { values: n, missing: r } = E(e);
        return (0, V.jsx)(u, {
          reserveLines: 2,
          children: (0, V.jsx)(c, {
            children: (0, V.jsx)(t, {
              id: `learning-block.founder-effect-and-bottleneck.caption`,
              defaultMessage: `{effect, select, founder {{sampleSize, plural, one {# founder} other {# founders}}} other {{sampleSize, plural, one {# survivor} other {# survivors}}}} sampled by chance; {missing, plural, =0 {all four variants remain} one {one variant is absent after growth} other {# variants are absent after growth}}`,
              values: {
                sampleSize: n.sampleSize,
                effect: n.effect,
                missing: r,
              },
            }),
          }),
        });
      }));
  }))();
}
Y();
export { J as Caption, q as Controls, K as Visualization };
//# sourceMappingURL=visualization-588211fa4f90.js.map
