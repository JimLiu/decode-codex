import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { n as c, t as l } from "./learning-block-katex-c3eca68090f3.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
var _, v, y, b, x;
function S() {
  return (S = e(() => {
    ((_ = [
      {
        upperLevel: 3,
        wavelengthNm: 656,
        photonEnergyEv: 1.89,
        colorKey: `red`,
        colorToken: `var(--red-400)`,
      },
      {
        upperLevel: 4,
        wavelengthNm: 486,
        photonEnergyEv: 2.55,
        colorKey: `blue-green`,
        colorToken: `var(--blue-200)`,
      },
      {
        upperLevel: 5,
        wavelengthNm: 434,
        photonEnergyEv: 2.86,
        colorKey: `blue`,
        colorToken: `var(--blue-400)`,
      },
      {
        upperLevel: 6,
        wavelengthNm: 410,
        photonEnergyEv: 3.02,
        colorKey: `violet`,
        colorToken: `var(--purple-400)`,
      },
    ]),
      (v = (e) =>
        Number.isFinite(e)
          ? Math.min(_.length - 1, Math.max(0, Math.round(e)))
          : 0),
      (y = (e) => _[v(e)] ?? _[0]),
      (b = (e) => ((e - 400) / 300) * 100),
      (x = (e) => ((-13.6 / 36 - -13.6 / e ** 2) / 3.022222222222222) * 100));
  }))();
}
var C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (t(),
      i(),
      u(),
      p(),
      c(),
      h(),
      S(),
      (C = r()),
      (w = d([
        { value: 0, label: `3 \\to 2` },
        { value: 1, label: `4 \\to 2` },
        { value: 2, label: `5 \\to 2` },
        { value: 3, label: `6 \\to 2` },
      ])),
      (T = [6, 5, 4, 3, 2]),
      (E = 400),
      (D = 700),
      (O = (e, t) => {
        switch (t) {
          case `red`:
            return e.formatMessage({
              id: `learningBlock.emissionSpectrum.colorRed`,
              defaultMessage: `red`,
            });
          case `blue-green`:
            return e.formatMessage({
              id: `learningBlock.emissionSpectrum.colorBlueGreen`,
              defaultMessage: `blue-green`,
            });
          case `blue`:
            return e.formatMessage({
              id: `learningBlock.emissionSpectrum.colorBlue`,
              defaultMessage: `blue`,
            });
          case `violet`:
            return e.formatMessage({
              id: `learningBlock.emissionSpectrum.colorViolet`,
              defaultMessage: `violet`,
            });
        }
      }),
      (k = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = v(e.transition),
          a = y(e.transition),
          o = O(r, a.colorKey),
          s = t === `thumbnail`,
          c = s ? 80 : 500,
          u = s ? 80 : 172,
          d = s ? 0 : 36,
          f = s ? 8 : 4,
          p = s ? 47 : 124,
          m = p - f,
          h = s ? 6 : 0,
          S = (s ? 74 : 400) - h,
          w = s ? 74 : 374,
          k = s ? 59 : 142,
          A = s ? 12 : 20,
          j = T.map((e, t) => {
            let n = f + (x(e) / 100) * m;
            return { level: e, y: n, labelY: s ? n : Math.max(n, f + t * 16) };
          }),
          M = r.formatMessage(
            {
              id: `learningBlock.emissionSpectrum.visualAria`,
              defaultMessage: `Hydrogen emission spectrum. The selected transition from level {upper} down to level 2 emits {color} light at about {wavelength, plural, one {# nanometer} other {# nanometers}}. All four visible Balmer lines remain fixed.`,
            },
            { upper: a.upperLevel, wavelength: a.wavelengthNm, color: o },
          );
        return (0, C.jsx)(`div`, {
          role: `img`,
          "aria-label": M,
          "data-learning-block-wide-width": `full`,
          className: s
            ? `text-token-text-primary relative mx-auto size-20`
            : `text-token-text-primary relative mx-auto w-full max-w-[720px] px-6 pb-6`,
          style: s ? void 0 : { height: 286 },
          children: (0, C.jsxs)(`div`, {
            className: `relative h-full w-full`,
            children: [
              s
                ? null
                : (0, C.jsx)(`div`, {
                    className: `text-token-text-secondary absolute inset-x-0 top-0 text-center text-xs leading-4 font-semibold`,
                    children: r.formatMessage({
                      id: `learningBlock.emissionSpectrum.diagramHeading`,
                      defaultMessage: `Hydrogen · visible Balmer lines`,
                    }),
                  }),
              (0, C.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `absolute inset-x-0 w-full`,
                style: { top: d, height: u },
                viewBox: `0 0 ${c} ${u}`,
                preserveAspectRatio: `none`,
                children: [
                  j.map(({ level: e, y: t, labelY: n }) => {
                    let r = e === 2 || e === a.upperLevel;
                    return (0, C.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, C.jsx)(g, {
                            from: { x: h, y: t },
                            to: { x: w, y: t },
                            variant: `solidNeutral`,
                            color: r
                              ? `var(--text-secondary)`
                              : `var(--text-tertiary)`,
                            strokeWidth: r ? 1.5 : 1.15,
                          }),
                          s
                            ? null
                            : (0, C.jsx)(g, {
                                from: { x: w, y: t },
                                to: { x: 416, y: n },
                                variant: `solidNeutral`,
                                color: r
                                  ? `var(--text-secondary)`
                                  : `var(--text-tertiary)`,
                                strokeWidth: r ? 1.4 : 1,
                              }),
                        ],
                      },
                      e,
                    );
                  }),
                  _.map((e, t) => {
                    let n = h + (b(e.wavelengthNm) / 100) * S,
                      r = f + (x(e.upperLevel) / 100) * m + (s ? 2 : 3),
                      a = p - (s ? 2 : 3),
                      o = t === i;
                    return (0, C.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, C.jsx)(g, {
                            from: { x: n, y: r },
                            to: { x: n, y: a },
                            variant: `roundedArrowAccent`,
                            color: o ? e.colorToken : `var(--text-tertiary)`,
                            strokeWidth: o ? (s ? 1.8 : 2.5) : 1.4,
                            opacity: o ? 1 : 0.72,
                            arrowHeadLength: s ? 2.5 : 4,
                            arrowHeadHalfWidth: s ? 2.5 : 4,
                          }),
                          (0, C.jsx)(g, {
                            from: { x: n, y: p + (s ? 2 : 4) },
                            to: { x: n, y: k - 2 },
                            variant: `guideDashed`,
                            color: o ? e.colorToken : `var(--text-tertiary)`,
                            opacity: o ? 0.9 : 0.45,
                            dashArray: s ? `2 2` : `4 4`,
                          }),
                        ],
                      },
                      e.upperLevel,
                    );
                  }),
                  (0, C.jsx)(`rect`, {
                    x: h,
                    y: k,
                    width: S,
                    height: A,
                    rx: s ? 2 : 5,
                    fill: `var(--gray-1000)`,
                    stroke: `var(--border-heavy)`,
                  }),
                  _.map((e, t) => {
                    let n = h + (b(e.wavelengthNm) / 100) * S,
                      r = t === i,
                      a = s ? 2 : 4;
                    return (0, C.jsxs)(
                      `g`,
                      {
                        children: [
                          r
                            ? (0, C.jsx)(`rect`, {
                                x: n - (s ? 3 : 5),
                                y: k - (s ? 1 : 2),
                                width: s ? 6 : 10,
                                height: A + (s ? 2 : 4),
                                rx: s ? 1.5 : 3,
                                fill: `none`,
                                stroke: e.colorToken,
                                strokeWidth: s ? 1 : 1.5,
                              })
                            : null,
                          (0, C.jsx)(`rect`, {
                            x: n - a / 2,
                            y: k + (s ? 1.5 : 3),
                            width: a,
                            height: A - (s ? 3 : 6),
                            rx: 1,
                            fill: e.colorToken,
                          }),
                        ],
                      },
                      e.wavelengthNm,
                    );
                  }),
                ],
              }),
              s
                ? null
                : j.map(({ level: e, labelY: t }) => {
                    let n = e === 2 || e === a.upperLevel;
                    return (0, C.jsx)(
                      `span`,
                      {
                        className: `absolute inline-flex h-4 w-10 items-center justify-start text-xs font-semibold whitespace-nowrap`,
                        style: {
                          insetInlineStart: `calc(${(416 / c) * 100}% + 8px)`,
                          top: d + t - 8,
                          color: n
                            ? `var(--text-primary)`
                            : `var(--text-tertiary)`,
                        },
                        children: (0, C.jsx)(l, {
                          className: `whitespace-nowrap`,
                          latex: `n=${e}`,
                        }),
                      },
                      e,
                    );
                  }),
              s
                ? null
                : (0, C.jsxs)(`div`, {
                    className: `text-token-text-secondary absolute start-0 bottom-0 flex items-center justify-between text-xs`,
                    "aria-hidden": `true`,
                    style: { width: `${(S / c) * 100}%` },
                    children: [
                      (0, C.jsx)(`span`, { children: E }),
                      (0, C.jsx)(`span`, {
                        className: `font-semibold`,
                        children: r.formatMessage({
                          id: `learningBlock.emissionSpectrum.wavelengthAxis`,
                          defaultMessage: `Wavelength (nm)`,
                        }),
                      }),
                      (0, C.jsx)(`span`, { children: D }),
                    ],
                  }),
            ],
          }),
        });
      }),
      (A = ({ values: e, setValues: t }) => {
        let r = n(),
          i = v(e.transition),
          a = y(e.transition),
          s = w.map((e, t) => ({
            ...e,
            ariaLabel: r.formatMessage(
              {
                id: `learningBlock.emissionSpectrum.transitionOption`,
                defaultMessage: `Level {upper} to level 2`,
              },
              { upper: _[t].upperLevel },
            ),
          }));
        return (0, C.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.emissionSpectrum.controlHelp`,
            defaultMessage: `Select a downward transition to connect its energy drop to the matching visible emission line.`,
          }),
          children: (0, C.jsx)(m, {
            inputs: [
              f(`transition`, { min: 0, max: 3, step: 1, variable: `` }, e, t, {
                value: i,
                options: s,
                optionLabelFormat: `katex`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.emissionSpectrum.transitionSelector`,
                  defaultMessage: `Select a hydrogen transition`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.emissionSpectrum.transitionValue`,
                    defaultMessage: `{upper} to 2, about {wavelength, plural, one {# nanometer} other {# nanometers}}`,
                  },
                  { upper: a.upperLevel, wavelength: a.wavelengthNm },
                ),
              }),
            ],
          }),
        });
      }),
      (j = ({ values: e }) => {
        let t = n(),
          r = y(e.transition),
          i = O(t, r.colorKey),
          o =
            r.upperLevel === 3
              ? t.formatMessage({
                  id: `learningBlock.emissionSpectrum.smallestDrop`,
                  defaultMessage: `smallest energy drop, lower frequency`,
                })
              : r.upperLevel === 6
                ? t.formatMessage({
                    id: `learningBlock.emissionSpectrum.largestDrop`,
                    defaultMessage: `largest energy drop, higher frequency`,
                  })
                : t.formatMessage({
                    id: `learningBlock.emissionSpectrum.intermediateDrop`,
                    defaultMessage: `intermediate energy drop and frequency`,
                  });
        return (0, C.jsx)(s, {
          reserveLines: 2,
          children: (0, C.jsx)(a, {
            content: t.formatMessage(
              {
                id: `learningBlock.emissionSpectrum.caption`,
                defaultMessage: `{upper} → 2 emits {color} light: {wavelength} nm ({energy} eV), {relativeEnergy}`,
              },
              {
                upper: r.upperLevel,
                color: i,
                wavelength: r.wavelengthNm,
                energy: t.formatNumber(r.photonEnergyEv, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }),
                relativeEnergy: o,
              },
            ),
          }),
        });
      }));
  }))();
}
M();
export { j as Caption, A as Controls, k as Visualization };
//# sourceMappingURL=visualization-1ae8e327657e.js.map
