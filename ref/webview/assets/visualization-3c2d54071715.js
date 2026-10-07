import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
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
import { n as u, t as d } from "./learning-block-katex-c3eca68090f3.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { n as m, r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, n as v, r as y, t as b } from "./model-e044398b5fd7.js";
var x, S;
function C() {
  return (C = e(() => {
    ((x = `_root_13ftv_1`), (S = { root: x }));
  }))();
}
var w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (r(),
      o(),
      f(),
      h(),
      u(),
      _(),
      C(),
      (w = a()),
      (T = [
        `var(--learning-block-color-blue)`,
        `var(--learning-block-color-green)`,
        `var(--learning-block-color-orange)`,
        `var(--learning-block-color-purple)`,
        `var(--learning-block-color-pink)`,
        `var(--learning-block-color-yellow)`,
        `var(--learning-block-color-orange)`,
      ]),
      (E = [
        `var(--red-500)`,
        `var(--orange-500)`,
        `var(--yellow-500)`,
        `var(--green-500)`,
        `var(--blue-500)`,
        `var(--purple-500)`,
      ]),
      (D = {
        radio: t({
          id: `learningBlock.electromagneticSpectrum.radio`,
          defaultMessage: `Radio`,
        }),
        microwave: t({
          id: `learningBlock.electromagneticSpectrum.microwave`,
          defaultMessage: `Microwave`,
        }),
        infrared: t({
          id: `learningBlock.electromagneticSpectrum.infrared`,
          defaultMessage: `Infrared`,
        }),
        visible: t({
          id: `learningBlock.electromagneticSpectrum.visible`,
          defaultMessage: `Visible`,
        }),
        ultraviolet: t({
          id: `learningBlock.electromagneticSpectrum.ultraviolet`,
          defaultMessage: `Ultraviolet`,
        }),
        "x-ray": t({
          id: `learningBlock.electromagneticSpectrum.xray`,
          defaultMessage: `X-ray`,
        }),
        "gamma-ray": t({
          id: `learningBlock.electromagneticSpectrum.gammaRay`,
          defaultMessage: `Gamma ray`,
        }),
      }),
      (O = {
        radio: t({
          id: `learningBlock.electromagneticSpectrum.radioCompact`,
          defaultMessage: `Radio`,
        }),
        microwave: t({
          id: `learningBlock.electromagneticSpectrum.microwaveCompact`,
          defaultMessage: `MW`,
        }),
        infrared: t({
          id: `learningBlock.electromagneticSpectrum.infraredCompact`,
          defaultMessage: `IR`,
        }),
        visible: t({
          id: `learningBlock.electromagneticSpectrum.visibleCompact`,
          defaultMessage: `Vis.`,
        }),
        ultraviolet: t({
          id: `learningBlock.electromagneticSpectrum.uvShort`,
          defaultMessage: `UV`,
        }),
        "x-ray": t({
          id: `learningBlock.electromagneticSpectrum.xrayCompact`,
          defaultMessage: `X-ray`,
        }),
        "gamma-ray": t({
          id: `learningBlock.electromagneticSpectrum.gammaCompact`,
          defaultMessage: `Gamma`,
        }),
      }),
      (k = (e, t, n) =>
        `${e.formatNumber(t, { maximumFractionDigits: 1 })} ${n}`),
      (A = ({ frequency: e = !1 }) => {
        let t = i();
        return (0, w.jsx)(`div`, {
          className: `text-token-text-tertiary flex w-full justify-between gap-1 text-xs`,
          children: (e ? [5, 9, 13, 17, 21] : [3, -1, -5, -9, -13]).map(
            (n, r) =>
              (0, w.jsx)(
                d,
                {
                  className: r % 2 == 1 ? `hidden sm:inline-block` : void 0,
                  latex: `${e ? `${t.formatNumber(3)}\\times` : ``}10^{${t.formatNumber(n, { useGrouping: !1 })}}`,
                },
                n,
              ),
          ),
        });
      }),
      (j = ({ values: e, setValues: t }) => {
        let r = i(),
          a = v(e),
          o = p(
            b.map((e, t) => {
              let n = r.formatMessage(D[e.value]);
              return {
                value: t,
                label:
                  e.value === `infrared` ||
                  e.value === `ultraviolet` ||
                  e.value === `gamma-ray`
                    ? r.formatMessage(O[e.value])
                    : n,
                ariaLabel: n,
              };
            }),
          );
        return (0, w.jsx)(c, {
          screenReaderContent: (0, w.jsx)(n, {
            id: `learningBlock.electromagneticSpectrum.controlsDescription`,
            defaultMessage: `Select an electromagnetic band to compare its wavelength, frequency, and photon-energy direction.`,
          }),
          children: (0, w.jsx)(g, {
            inputs: [
              m(`focus_band`, { min: 0, max: b.length - 1, step: 1 }, e, t, {
                options: o,
                value: a.selectedIndex,
                mapValue: (e) => b[e].value,
                showValueInput: !1,
                variable: r.formatMessage({
                  id: `learningBlock.electromagneticSpectrum.bandSelectorLabel`,
                  defaultMessage: `Band`,
                }),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.electromagneticSpectrum.bandControl`,
                  defaultMessage: `Electromagnetic band`,
                }),
              }),
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let t = i(),
          { selectedBand: n } = v(e);
        return (0, w.jsx)(l, {
          children: (0, w.jsx)(s, {
            children: t.formatMessage(
              {
                id: `learningBlock.electromagneticSpectrum.caption`,
                defaultMessage: `{band}: about {wavelength} · {frequency}`,
              },
              {
                band: t.formatMessage(D[n.value]),
                wavelength: k(t, n.wavelengthValue, n.wavelengthUnit),
                frequency: k(t, n.frequencyValue, n.frequencyUnit),
              },
            ),
          }),
        });
      }),
      (N = ({ values: e, presentationMode: t = `standard` }) => {
        let r = i(),
          a = v(e),
          o = y(b[3]),
          s = (o.start + o.end) / 2,
          c = k(
            r,
            a.selectedBand.wavelengthValue,
            a.selectedBand.wavelengthUnit,
          ),
          l = k(r, a.selectedBand.frequencyValue, a.selectedBand.frequencyUnit),
          u = r.formatMessage(
            {
              id: `learningBlock.electromagneticSpectrum.visualAria`,
              defaultMessage: `Electromagnetic spectrum from radio waves to gamma rays. {band} is selected, with a characteristic wavelength of {wavelength} and frequency of {frequency}. Wavelength decreases to the right; frequency and photon energy increase to the right. Visible light is the narrow interval between infrared and ultraviolet. Band boundaries are approximate, and all bands travel at the same speed in a vacuum.`,
            },
            {
              band: r.formatMessage(D[a.selectedBand.value]),
              wavelength: c,
              frequency: l,
            },
          );
        return t === `thumbnail`
          ? (0, w.jsxs)(`div`, {
              role: `img`,
              "aria-label": u,
              className: `text-token-text-primary flex size-20 flex-col items-center justify-center gap-1 px-1`,
              children: [
                (0, w.jsxs)(`div`, {
                  className: `relative flex h-5 w-full overflow-hidden rounded-full`,
                  children: [
                    b.map((e, t) =>
                      (0, w.jsx)(
                        `span`,
                        {
                          className: `h-full border-e border-[var(--learning-block-visualization-surface,var(--bg-primary))] last:border-e-0`,
                          style: {
                            width: `${y(e).width}%`,
                            backgroundColor: T[t],
                            opacity: t === a.selectedIndex ? 1 : 0.56,
                          },
                        },
                        e.value,
                      ),
                    ),
                    (0, w.jsx)(`span`, {
                      className: `absolute top-1/2 z-10 block h-6 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--learning-block-accent)] ring-1 ring-[var(--learning-block-visualization-surface,var(--bg-primary))]`,
                      style: { left: `${a.marker}%` },
                    }),
                  ],
                }),
                (0, w.jsx)(`span`, {
                  className: `text-token-text-secondary w-full text-right text-xs font-semibold`,
                  children: `f & E →`,
                }),
              ],
            })
          : (0, w.jsxs)(`div`, {
              role: `img`,
              "aria-label": u,
              className: `${S.root} text-token-text-primary mx-auto flex w-full flex-col px-6 pb-6`,
              children: [
                (0, w.jsxs)(`div`, {
                  className: `text-token-text-secondary mb-1 flex items-center justify-between gap-2 text-xs font-semibold`,
                  children: [
                    (0, w.jsx)(`span`, {
                      children: (0, w.jsx)(n, {
                        id: `learningBlock.electromagneticSpectrum.longWavelength`,
                        defaultMessage: `← Longer λ`,
                      }),
                    }),
                    (0, w.jsx)(`span`, {
                      children: (0, w.jsx)(n, {
                        id: `learningBlock.electromagneticSpectrum.wavelengthUnit`,
                        defaultMessage: `Wavelength (m)`,
                      }),
                    }),
                  ],
                }),
                (0, w.jsx)(A, {}),
                (0, w.jsxs)(`div`, {
                  className: `relative mt-8 mb-8`,
                  children: [
                    b.map((e, t) => {
                      let n = y(e),
                        i =
                          t === 0
                            ? n.start
                            : t === b.length - 1
                              ? n.end
                              : (n.start + n.end) / 2,
                        o = t === a.selectedIndex,
                        s = t % 2 == 0;
                      return (0, w.jsxs)(
                        `span`,
                        {
                          className: `absolute z-10 text-xs whitespace-nowrap ${o ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
                          style: {
                            left: `${i}%`,
                            top: s ? -24 : `auto`,
                            bottom: s ? `auto` : -24,
                            transform:
                              t === 0
                                ? `translateX(0)`
                                : t === b.length - 1
                                  ? `translateX(-100%)`
                                  : `translateX(-50%)`,
                          },
                          children: [
                            (0, w.jsx)(`span`, {
                              className: `sm:hidden`,
                              children: r.formatMessage(O[e.value]),
                            }),
                            (0, w.jsx)(`span`, {
                              className: `hidden sm:inline`,
                              children: r.formatMessage(D[e.value]),
                            }),
                          ],
                        },
                        e.value,
                      );
                    }),
                    (0, w.jsx)(`div`, {
                      className: `flex h-10 w-full overflow-hidden rounded-full`,
                      children: b.map((e, t) =>
                        (0, w.jsx)(
                          `span`,
                          {
                            className: `h-full border-e border-[var(--learning-block-visualization-surface,var(--bg-primary))] last:border-e-0`,
                            style: {
                              width: `${y(e).width}%`,
                              backgroundColor: T[t],
                              opacity: t === a.selectedIndex ? 1 : 0.42,
                            },
                          },
                          e.value,
                        ),
                      ),
                    }),
                    (0, w.jsx)(`span`, {
                      className: `absolute top-1/2 z-20 block h-[52px] w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--learning-block-accent)] ring-2 ring-[var(--learning-block-visualization-surface,var(--bg-primary))]`,
                      style: { left: `${a.marker}%` },
                    }),
                  ],
                }),
                (0, w.jsx)(A, { frequency: !0 }),
                (0, w.jsxs)(`div`, {
                  className: `text-token-text-secondary mt-1 flex items-center justify-between gap-2 text-xs font-semibold`,
                  children: [
                    (0, w.jsx)(`span`, {
                      children: (0, w.jsx)(n, {
                        id: `learningBlock.electromagneticSpectrum.frequencyUnit`,
                        defaultMessage: `Frequency (Hz)`,
                      }),
                    }),
                    (0, w.jsx)(`span`, {
                      className: `text-right`,
                      children: (0, w.jsx)(n, {
                        id: `learningBlock.electromagneticSpectrum.higherEnergy`,
                        defaultMessage: `Higher f & photon energy →`,
                      }),
                    }),
                  ],
                }),
                (0, w.jsx)(`div`, {
                  className: `text-token-text-tertiary mt-1 text-right text-xs`,
                  children: (0, w.jsx)(n, {
                    id: `learningBlock.electromagneticSpectrum.approximateBoundaries`,
                    defaultMessage: `Band boundaries are approximate`,
                  }),
                }),
                (0, w.jsxs)(`div`, {
                  className: `relative mx-auto mt-2 w-full max-w-[520px] pt-2`,
                  children: [
                    (0, w.jsx)(`span`, {
                      "aria-hidden": !0,
                      className: `border-token-border-heavy absolute top-0 h-2 -translate-x-1/2 border-l`,
                      style: { left: `${s}%` },
                    }),
                    (0, w.jsxs)(`div`, {
                      className: `text-token-text-secondary mb-1 flex items-end justify-between gap-2 text-xs`,
                      children: [
                        (0, w.jsx)(`span`, {
                          className: `text-token-text-primary font-semibold`,
                          children: (0, w.jsx)(n, {
                            id: `learningBlock.electromagneticSpectrum.visibleZoom`,
                            defaultMessage: `Visible light, magnified`,
                          }),
                        }),
                        (0, w.jsx)(`span`, {
                          children: (0, w.jsx)(n, {
                            id: `learningBlock.electromagneticSpectrum.visibleRange`,
                            defaultMessage: `400–700 nm`,
                          }),
                        }),
                      ],
                    }),
                    (0, w.jsx)(`div`, {
                      className: `flex h-3 overflow-hidden rounded-full`,
                      children: E.map((e) =>
                        (0, w.jsx)(
                          `span`,
                          {
                            className: `h-full flex-1`,
                            style: { backgroundColor: e },
                          },
                          e,
                        ),
                      ),
                    }),
                    (0, w.jsxs)(`div`, {
                      className: `text-token-text-tertiary mt-1 flex justify-between gap-2 text-xs`,
                      children: [
                        (0, w.jsx)(`span`, {
                          children: (0, w.jsx)(n, {
                            id: `learningBlock.electromagneticSpectrum.red`,
                            defaultMessage: `Red · longer`,
                          }),
                        }),
                        (0, w.jsx)(`span`, {
                          className: `text-right`,
                          children: (0, w.jsx)(n, {
                            id: `learningBlock.electromagneticSpectrum.violet`,
                            defaultMessage: `shorter · Violet`,
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }));
  }))();
}
P();
export {
  M as ElectromagneticSpectrumCaption,
  j as ElectromagneticSpectrumControls,
  N as ElectromagneticSpectrumVisualization,
};
//# sourceMappingURL=visualization-3c2d54071715.js.map
