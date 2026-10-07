import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { n as c, t as l } from "./learning-block-katex-c3eca68090f3.js";
import { i as u, o as d } from "./format-number-input-b026fe0339b2.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import { n as y, t as b } from "./type-6bf72910493c.js";
var x, S, C, w, T;
function E() {
  return (E = e(() => {
    (b(),
      (x = y.parameters.fundamental_frequency_hz),
      (S = (e) => {
        let t = Number.isFinite(e.fundamental_frequency_hz)
            ? e.fundamental_frequency_hz
            : x.defaultValue,
          n = Math.min(x.max, Math.max(x.min, t)),
          r = Math.min(8, Math.max(1, Math.round(e.selectedPartial || 1)));
        return {
          fundamentalFrequencyHz: n,
          frequencyHz: r * n,
          overtone: r - 1,
          selectedPartial: r,
        };
      }),
      (C = (e) => (e === 1 ? `f_1` : `${e}f_1`)),
      (w = (e) => (e === 1 ? [1, 2] : [1, e])),
      (T = (e, t, n = 400, r = 28) => {
        let i = r / 2,
          a = r * 0.42,
          o = e * 16;
        return Array.from({ length: o + 1 }, (r, s) => {
          let c = (n * s) / o,
            l = i - t * a * Math.sin((e * Math.PI * s) / o);
          return `${s === 0 ? `M` : `L`} ${c.toFixed(2)} ${l.toFixed(2)}`;
        }).join(` `);
      }));
  }))();
}
var D, O, k, A, j;
function M() {
  return (M = e(() => {
    (u(),
      t(),
      c(),
      i(),
      p(),
      _(),
      h(),
      E(),
      (D = r()),
      (O = [1, 2, 3, 4, 5, 6, 7, 8]),
      (k = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          { selectedPartial: i, frequencyHz: a, overtone: o } = S(e),
          s = t === `thumbnail`,
          c = s ? w(i) : O,
          u = r.formatMessage(
            {
              id: `learningBlock.musicalHarmonicSeries.visualAria`,
              defaultMessage: `Standing-wave harmonic series for one fixed string. Partial {partial} has {partial, plural, one {# equal vibrating section} other {# equal vibrating sections}}, is harmonic {partial}, {overtoneLabel}, and sounds at {frequencyCount, plural, one {{frequency} hertz} other {{frequency} hertz}}.`,
            },
            {
              frequencyCount: d(a, { maximumFractionDigits: 2 }),
              partial: i,
              overtoneLabel:
                o === 0
                  ? r.formatMessage({
                      id: `learningBlock.musicalHarmonicSeries.fundamentalAria`,
                      defaultMessage: `is the fundamental with no overtone number`,
                    })
                  : r.formatMessage(
                      {
                        id: `learningBlock.musicalHarmonicSeries.overtoneAria`,
                        defaultMessage: `is overtone {overtone}`,
                      },
                      { overtone: o },
                    ),
              frequency: r.formatNumber(a, { maximumFractionDigits: 2 }),
            },
          );
        return (0, D.jsx)(`div`, {
          "aria-label": u,
          "data-learning-block-wide-width": `40rem`,
          className: `text-token-text-primary mx-auto w-full max-w-2xl ${s ? `flex h-full items-center px-2 pb-1` : `px-6 pb-6`}`,
          role: `img`,
          children: (0, D.jsxs)(`div`, {
            className: `grid w-full items-center ${s ? `gap-x-1 gap-y-1` : `gap-x-2`}`,
            style: {
              gridTemplateColumns: s
                ? `0.75rem minmax(0, 1fr)`
                : `2.75rem minmax(0, 1fr) 3.5rem`,
            },
            children: [
              s
                ? null
                : (0, D.jsxs)(D.Fragment, {
                    children: [
                      (0, D.jsx)(`span`, {
                        className: `text-token-text-tertiary text-xs`,
                        children: r.formatMessage({
                          id: `learningBlock.musicalHarmonicSeries.partialHeading`,
                          defaultMessage: `Partial`,
                        }),
                      }),
                      (0, D.jsxs)(`div`, {
                        className: `relative h-5 w-full`,
                        children: [
                          (0, D.jsx)(`svg`, {
                            "aria-hidden": !0,
                            className: `block h-full w-full overflow-visible`,
                            preserveAspectRatio: `none`,
                            viewBox: `0 0 400 20`,
                            children: (0, D.jsx)(g, {
                              from: { x: 2, y: 10 },
                              to: { x: 398, y: 10 },
                              variant: `cappedNeutral`,
                            }),
                          }),
                          (0, D.jsx)(`span`, {
                            className: `text-token-text-secondary absolute inset-y-0 left-1/2 flex -translate-x-1/2 items-center px-2 text-xs`,
                            style: {
                              background: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                            },
                            children: (0, D.jsx)(l, { latex: `L` }),
                          }),
                        ],
                      }),
                      (0, D.jsx)(`span`, {
                        className: `text-token-text-tertiary text-right text-xs`,
                        children: r.formatMessage({
                          id: `learningBlock.musicalHarmonicSeries.frequencyHeading`,
                          defaultMessage: `Freq.`,
                        }),
                      }),
                    ],
                  }),
              c.map((e) => {
                let t = e === i,
                  n = t
                    ? `var(--learning-block-accent)`
                    : `var(--learning-block-color-primary)`;
                return (0, D.jsxs)(
                  `div`,
                  {
                    className: `contents`,
                    children: [
                      (0, D.jsx)(`span`, {
                        className: `text-xs ${t ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
                        children: e,
                      }),
                      (0, D.jsxs)(`svg`, {
                        "aria-hidden": !0,
                        className: `block w-full overflow-visible ${s ? `h-5` : `h-7`}`,
                        preserveAspectRatio: `none`,
                        viewBox: `0 0 400 28`,
                        children: [
                          (0, D.jsx)(g, {
                            color: `var(--text-tertiary)`,
                            from: { x: 0, y: 14 },
                            opacity: 0.28,
                            strokeWidth: 1,
                            to: { x: 400, y: 14 },
                            variant: `solidNeutral`,
                          }),
                          (0, D.jsx)(v, {
                            color: n,
                            opacity: t ? 1 : 0.56,
                            path: T(e, 1),
                            strokeWidth: t ? 2.5 : 1.6,
                            variant: `solidAccent`,
                          }),
                          (0, D.jsx)(v, {
                            color: n,
                            opacity: t ? 0.82 : 0.26,
                            path: T(e, -1),
                            strokeWidth: t ? 2 : 1.35,
                            variant: `solidAccent`,
                          }),
                          Array.from({ length: e + 1 }, (n, r) =>
                            (0, D.jsx)(
                              `circle`,
                              {
                                cx: (400 * r) / e,
                                cy: 14,
                                fill: t
                                  ? `var(--learning-block-accent)`
                                  : `var(--text-tertiary)`,
                                r: t ? 2.1 : 1.7,
                              },
                              r,
                            ),
                          ),
                        ],
                      }),
                      s
                        ? null
                        : (0, D.jsx)(`span`, {
                            className: `text-right text-xs ${t ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
                            children: (0, D.jsx)(l, { latex: C(e) }),
                          }),
                    ],
                  },
                  e,
                );
              }),
            ],
          }),
        });
      }),
      (A = ({ values: e, setValues: t }) => {
        let r = n(),
          { selectedPartial: i, overtone: a } = S(e);
        return (0, D.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.musicalHarmonicSeries.controlHelp`,
            defaultMessage: `Choose a partial to emphasize its equal standing-wave sections and frequency multiple.`,
          }),
          children: (0, D.jsx)(m, {
            inputs: [
              f(`selectedPartial`, { min: 1, max: 8, step: 1 }, e, t, {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.musicalHarmonicSeries.partialSelector`,
                  defaultMessage: `Selected partial`,
                }),
                ariaValueText:
                  a === 0
                    ? r.formatMessage({
                        id: `learningBlock.musicalHarmonicSeries.partialOneValue`,
                        defaultMessage: `Partial 1, fundamental`,
                      })
                    : r.formatMessage(
                        {
                          id: `learningBlock.musicalHarmonicSeries.partialValue`,
                          defaultMessage: `Partial {partial}, harmonic {partial}, overtone {overtone}`,
                        },
                        { overtone: a, partial: i },
                      ),
                sliderStyle: `stepped`,
                showValueInput: !1,
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (j = ({ values: e }) => {
        let t = n(),
          { selectedPartial: r, frequencyHz: i, overtone: o } = S(e),
          c = t.formatNumber(i, { maximumFractionDigits: 2 }),
          l =
            r === 1
              ? `f_1=${c}\\,\\text{Hz}`
              : `f_${r}=${C(r)}=${c}\\,\\text{Hz}`,
          u =
            r === 1
              ? t.formatMessage({
                  id: `learningBlock.musicalHarmonicSeries.fundamentalCaption`,
                  defaultMessage: `1 section · fundamental (harmonic 1)`,
                })
              : r === 2
                ? t.formatMessage({
                    id: `learningBlock.musicalHarmonicSeries.octaveCaption`,
                    defaultMessage: `2 sections · harmonic 2, overtone 1 · octave (2:1)`,
                  })
                : r === 3
                  ? t.formatMessage({
                      id: `learningBlock.musicalHarmonicSeries.fifthCaption`,
                      defaultMessage: `3 sections · harmonic 3, overtone 2 · perfect fifth above partial 2 (3:2)`,
                    })
                  : t.formatMessage(
                      {
                        id: `learningBlock.musicalHarmonicSeries.partialCaption`,
                        defaultMessage: `{partial} sections · harmonic {partial}, overtone {overtone}`,
                      },
                      { overtone: o, partial: r },
                    );
        return (0, D.jsxs)(s, {
          reserveLines: 3,
          children: [
            (0, D.jsx)(a, {
              content: `\\lambda_{${r}}=\\frac{2L}{${r}},\\quad ${l}`,
              format: `katex`,
            }),
            (0, D.jsx)(a, { content: u }),
          ],
        });
      }));
  }))();
}
M();
export { j as Caption, A as Controls, k as Visualization };
//# sourceMappingURL=visualization-3324ae9a440f.js.map
