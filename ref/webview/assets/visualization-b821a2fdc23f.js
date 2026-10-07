import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import { a as h, n as ee } from "./adaptive-slider-field-38d0711e14bf.js";
import {
  a as te,
  i as ne,
  n as g,
  o as re,
  r as _,
  s as v,
} from "./model-a41a580621d5.js";
var y,
  b,
  x,
  S,
  C,
  ie,
  ae,
  oe,
  se,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  ce,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  le,
  X,
  ue,
  de,
  Z,
  fe,
  pe,
  me,
  Q,
  he,
  ge;
function $() {
  return ($ = e(() => {
    (o(),
      (y = r()),
      t(),
      ee(),
      s(),
      d(),
      p(),
      re(),
      (b = i()),
      (x = 384),
      (S = 304),
      (C = 240),
      (ie = 32),
      (ae = 144),
      (oe = 32),
      (se = 208),
      (w = 68),
      (T = 104),
      (E = 4),
      (D = 16),
      (O = 7),
      (k = 4),
      (A = 24),
      (j = 24),
      (M = 40),
      (N = 240),
      (P = 40),
      (F = `var(--learning-block-color-primary)`),
      (I = `var(--learning-block-color-companion)`),
      (L = g),
      (R = _),
      (z = { baseMin: g.min, baseMax: g.max, step: g.step }),
      (B = { baseMin: _.min, baseMax: _.max, step: _.step }),
      (ce = [-1.5, -0.5, 0.5, 1.5]),
      (V = [1, -1, -1, 1]),
      (H = [-5, -2, 2, 5]),
      (U = [2, 4, 6]),
      (W = [0.42, -0.4, 0.42]),
      (G = (e) => e.toFixed(0).replace(`-0`, `0`)),
      (K = (e, t) => {
        switch (t) {
          case `saturated`:
            return e.formatMessage({
              id: `learningBlock.fattyAcidSaturation.saturation.saturated`,
              defaultMessage: `Saturated`,
            });
          case `monounsaturated`:
            return e.formatMessage({
              id: `learningBlock.fattyAcidSaturation.saturation.monounsaturated`,
              defaultMessage: `Monounsaturated`,
            });
          case `polyunsaturated`:
            return e.formatMessage({
              id: `learningBlock.fattyAcidSaturation.saturation.polyunsaturated`,
              defaultMessage: `Polyunsaturated`,
            });
        }
      }),
      (q = (e, t) => {
        switch (t) {
          case `solidLike`:
            return e.formatMessage({
              id: `learningBlock.fattyAcidSaturation.state.solidLike`,
              defaultMessage: `Solid-like`,
            });
          case `softening`:
            return e.formatMessage({
              id: `learningBlock.fattyAcidSaturation.state.softening`,
              defaultMessage: `Near transition`,
            });
          case `liquidLike`:
            return e.formatMessage({
              id: `learningBlock.fattyAcidSaturation.state.liquidLike`,
              defaultMessage: `Liquid-like`,
            });
        }
      }),
      (J = (e, t) =>
        t === `tight`
          ? e.formatMessage({
              id: `learningBlock.fattyAcidSaturation.packingPhrase.tight`,
              defaultMessage: `tightly packed`,
            })
          : e.formatMessage({
              id: `learningBlock.fattyAcidSaturation.packingPhrase.loose`,
              defaultMessage: `loosely packed`,
            })),
      (Y = (e, t) => {
        switch (t) {
          case `solidLike`:
            return e.formatMessage({
              id: `learningBlock.fattyAcidSaturation.statePhrase.solidLike`,
              defaultMessage: `solid-like`,
            });
          case `softening`:
            return e.formatMessage({
              id: `learningBlock.fattyAcidSaturation.statePhrase.softening`,
              defaultMessage: `near transition`,
            });
          case `liquidLike`:
            return e.formatMessage({
              id: `learningBlock.fattyAcidSaturation.statePhrase.liquidLike`,
              defaultMessage: `liquid-like`,
            });
        }
      }),
      (le = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.fattyAcidSaturation.doubleBondCount`,
            defaultMessage: `{doubleBonds, plural, =0 {No cis double bonds} one {# cis double bond} other {# cis double bonds}}`,
          },
          { doubleBonds: t },
        )),
      (X = ({
        x: e,
        y: t,
        width: n,
        height: r,
        label: i,
        locale: a,
        layoutRole: o,
      }) =>
        (0, b.jsx)(`foreignObject`, {
          "data-layout-role": o,
          x: e,
          y: t,
          width: n,
          height: r,
          children: (0, b.jsx)(`div`, {
            lang: a,
            dir: `auto`,
            className: `text-token-text-primary text-xs font-semibold`,
            style: {
              alignItems: `center`,
              display: `flex`,
              height: `100%`,
              hyphens: `auto`,
              justifyContent: `center`,
              lineHeight: 1.15,
              overflowWrap: `anywhere`,
              paddingInline: 2,
              textAlign: `center`,
              unicodeBidi: `plaintext`,
              width: `100%`,
            },
            children: i,
          }),
        })),
      (ue = (e, t) => {
        switch (t) {
          case `saturated`:
            return e.formatMessage({
              id: `learningBlock.fattyAcidSaturation.saturationPhrase.saturated`,
              defaultMessage: `saturated`,
            });
          case `monounsaturated`:
            return e.formatMessage({
              id: `learningBlock.fattyAcidSaturation.saturationPhrase.monounsaturated`,
              defaultMessage: `monounsaturated`,
            });
          case `polyunsaturated`:
            return e.formatMessage({
              id: `learningBlock.fattyAcidSaturation.saturationPhrase.polyunsaturated`,
              defaultMessage: `polyunsaturated`,
            });
        }
      }),
      (de = (e, t) => {
        let n = ne(e),
          r = t ? ue(t, n.saturationClass) : n.saturationClass,
          i = t
            ? J(t, n.packingState)
            : n.packingState === `tight`
              ? `tightly packed`
              : `loosely packed`,
          a = t
            ? Y(t, n.materialState)
            : n.materialState === `solidLike`
              ? `solid-like`
              : n.materialState === `softening`
                ? `near transition`
                : `liquid-like`;
        if (!t) {
          let e =
            n.safeValues.doubleBonds === 0
              ? `no cis double bonds`
              : n.safeValues.doubleBonds === 1
                ? `one cis double bond`
                : `${n.safeValues.doubleBonds} cis double bonds`;
          return `At ${G(n.safeValues.temperatureCelsius)} °C, the sample is ${r} with ${e}; its tails are ${i}, so it is ${a}.`;
        }
        return t.formatMessage(
          {
            id: `learningBlock.fattyAcidSaturation.caption`,
            defaultMessage: `At {temperatureCelsius} °C, the sample is {saturation} with {doubleBonds, plural, =0 {no cis double bonds} one {one cis double bond} other {# cis double bonds}}; its tails are {packing}, so it is {state}.`,
          },
          {
            temperatureCelsius: G(n.safeValues.temperatureCelsius),
            saturation: r,
            doubleBonds: n.safeValues.doubleBonds,
            packing: i,
            state: a,
          },
        );
      }),
      (Z = ({ values: e }) => {
        "use forget";
        let t = n();
        return (0, b.jsx)(u, {
          children: (0, b.jsx)(c, { children: de(e, t) }),
        });
      }),
      (fe = (e) => {
        let t = [{ x: 0, y: 0 }],
          n = U.slice(0, e),
          r = 0;
        for (let e = 0; e < O; e += 1) {
          let i = n.indexOf(e);
          i >= 0 && (r = W[i]);
          let a = t[t.length - 1],
            o = r === 0 ? (e % 2 == 0 ? -1.4 : 1.4) : 0;
          t.push({ x: a.x + Math.sin(r) * D + o, y: a.y + Math.cos(r) * D });
        }
        return { points: t, doubleBondSegments: n };
      }),
      (pe = ({ start: e, end: t, index: n }) => {
        let r = t.x - e.x,
          i = t.y - e.y,
          a = Math.hypot(r, i) || 1,
          o = r / a,
          s = i / a,
          c = (-i / a) * 3.2,
          l = (r / a) * 3.2,
          u = 2.4;
        return (0, b.jsx)(m, {
          "data-double-bond": n + 1,
          from: { x: e.x + c + o * u, y: e.y + l + s * u },
          to: { x: t.x + c - o * u, y: t.y + l - s * u },
          color: I,
          strokeWidth: 1.8,
          variant: `solidAccent`,
        });
      }),
      (me = ({
        x: e,
        y: t,
        doubleBonds: n,
        index: r,
        mirrored: i = !1,
        rotation: a = 0,
      }) => {
        let o = fe(n);
        return (0, b.jsxs)(`g`, {
          transform: `translate(${e} ${t}) rotate(${a}) scale(${i ? -1 : 1} 1)`,
          "data-fatty-acid-molecule": r + 1,
          "data-double-bond-count": n,
          children: [
            (0, b.jsx)(m, {
              "data-layout-role": `head-connector`,
              from: { x: 0, y: -10 },
              to: { x: 0, y: 0 },
              strokeWidth: 2.4,
              variant: `solidNeutral`,
            }),
            (0, b.jsx)(`circle`, { cx: 0, cy: -16, r: 6, fill: F }),
            o.points.slice(0, -1).map((e, t) =>
              (0, b.jsx)(
                m,
                {
                  "data-layout-role": `tail-segment`,
                  from: e,
                  to: o.points[t + 1],
                  strokeWidth: 3,
                  variant: `solidNeutral`,
                },
                t,
              ),
            ),
            o.doubleBondSegments.map((e, t) =>
              (0, b.jsx)(
                pe,
                { start: o.points[e], end: o.points[e + 1], index: t },
                e,
              ),
            ),
          ],
        });
      }),
      (Q = ({
        x: e,
        title: t,
        metrics: n,
        intl: r,
        isSample: i = !1,
        thumbnail: a,
      }) => {
        let o = n.safeValues.doubleBonds,
          s =
            n.materialState === `liquidLike`
              ? 1
              : n.materialState === `softening`
                ? 0.5
                : 0.12,
          c = 22 + (1 - n.packingScore) * 8,
          l = e + ae / 2 - (3 * c) / 2,
          u = q(r, n.materialState),
          d = e + (i ? k : A),
          f = d + 58;
        return (0, b.jsxs)(`g`, {
          "data-packing-panel": i ? `sample` : `reference`,
          "data-material-state": n.materialState,
          "data-packing-state": n.packingState,
          children: [
            (0, b.jsx)(X, {
              x: d,
              y: j,
              width: 116,
              height: M,
              label: t,
              locale: r.locale,
              layoutRole: `title`,
            }),
            i
              ? (0, b.jsx)(m, {
                  "data-layout-role": `interaction-cue`,
                  from: { x: f - 24, y: w },
                  to: { x: f + 24, y: w },
                  strokeWidth: 3,
                  variant: `solidAccent`,
                })
              : null,
            Array.from({ length: E }, (e, t) => {
              let n = ce[t] * s * 2,
                r = V[t] * s * 4;
              return (0, b.jsx)(
                me,
                {
                  x: l + c * t + n,
                  y: T + r,
                  doubleBonds: o,
                  index: t,
                  mirrored: o > 0 && t < E / 2,
                  rotation: H[t] * s,
                },
                t,
              );
            }),
            a
              ? null
              : (0, b.jsx)(X, {
                  x: e + k,
                  y: N,
                  width: 136,
                  height: P,
                  label: u,
                  locale: r.locale,
                  layoutRole: `state-label`,
                }),
          ],
        });
      }),
      (he = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let i = n(),
          { inputSelectorProps: o, safeValue: s } = h({
            allowed: L,
            control: z,
            onChange: (e) =>
              (0, y.startTransition)(() => {
                r(
                  (t) => v({ ...t, doubleBonds: e }),
                  a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              }),
            value: e.doubleBonds,
            valuesVersion: t,
          }),
          { inputSelectorProps: c, safeValue: u } = h({
            allowed: R,
            control: B,
            onChange: (e) =>
              (0, y.startTransition)(() => {
                r(
                  (t) => v({ ...t, temperatureCelsius: e }),
                  a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              }),
            value: e.temperatureCelsius,
            valuesVersion: t,
          }),
          d = { doubleBonds: s, temperatureCelsius: u },
          p = i.formatMessage({
            id: `learningBlock.fattyAcidSaturation.control.doubleBondsAriaLabel`,
            defaultMessage: `Number of cis double bonds`,
          }),
          m = i.formatMessage({
            id: `learningBlock.fattyAcidSaturation.control.temperatureAriaLabel`,
            defaultMessage: `Temperature`,
          });
        return (0, b.jsx)(l, {
          children: (0, b.jsx)(f, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.fattyAcidSaturation.control.doubleBonds`,
                  defaultMessage: `Cis double bonds`,
                }),
                ...o,
                sliderStyle: `stepped`,
                ariaLabel: p,
                ariaValueText: le(i, d.doubleBonds),
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.fattyAcidSaturation.control.temperature`,
                  defaultMessage: `Temperature`,
                }),
                unit: `°C`,
                ...c,
                ariaLabel: m,
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.fattyAcidSaturation.control.temperatureValue`,
                    defaultMessage: `{temperatureCelsiusCount, plural, one {{temperatureCelsius} degree Celsius} other {{temperatureCelsius} degrees Celsius}}`,
                  },
                  {
                    temperatureCelsiusCount: Number(
                      d.temperatureCelsius.toFixed(0),
                    ),
                    temperatureCelsius: i.formatNumber(
                      Number(G(d.temperatureCelsius)),
                    ),
                  },
                ),
              },
            ],
          }),
        });
      }),
      (ge = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = (0, y.useDeferredValue)(e),
          a = ne(i),
          o = te(a.safeValues.temperatureCelsius),
          s = t === `thumbnail`,
          c = r.formatMessage({
            id: `learningBlock.fattyAcidSaturation.referenceTitle`,
            defaultMessage: `Saturated`,
          }),
          l = r.formatMessage({
            id: `learningBlock.fattyAcidSaturation.sampleTitle`,
            defaultMessage: `Your sample`,
          }),
          u = K(r, a.saturationClass),
          d = Y(r, a.materialState),
          f = J(r, a.packingState),
          p = Y(r, o.materialState),
          h = r.formatMessage(
            {
              id: `learningBlock.fattyAcidSaturation.visualizationAriaLabel`,
              defaultMessage: `Packing comparison for collections of fatty acids at {temperatureCelsiusCount, plural, one {{temperatureCelsius} degree Celsius} other {{temperatureCelsius} degrees Celsius}}. Circles mark the fatty acid head groups, and lines show the tails. Saturated reference: straight tails; state: {referenceState}. {sampleSaturation} sample: {doubleBonds, plural, =0 {no cis double bonds} one {one cis double bond} other {# cis double bonds}}; packing: {samplePacking}; state: {sampleState}.`,
            },
            {
              temperatureCelsiusCount: Number(
                a.safeValues.temperatureCelsius.toFixed(0),
              ),
              temperatureCelsius: r.formatNumber(
                Number(G(a.safeValues.temperatureCelsius)),
              ),
              referenceState: p,
              sampleSaturation: u,
              doubleBonds: a.safeValues.doubleBonds,
              samplePacking: f,
              sampleState: d,
            },
          );
        return (0, b.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${s ? `` : `learning-block-wide-safe-bottom`}`,
          children: (0, b.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${x} ${s ? C : S}`,
            role: `img`,
            "aria-label": h,
            className: `h-full w-full max-w-[384px]`,
            "data-fatty-acid-saturation-visualization": s
              ? `thumbnail`
              : `standard`,
            "data-sample-double-bonds": a.safeValues.doubleBonds,
            "data-temperature": a.safeValues.temperatureCelsius,
            children: [
              (0, b.jsx)(m, {
                "data-layout-role": `column-guide`,
                from: { x: x / 2, y: ie },
                to: { x: x / 2, y: (s ? C : S) - 24 },
                variant: `guideDashed`,
              }),
              (0, b.jsx)(Q, {
                x: oe,
                title: c,
                metrics: o,
                intl: r,
                thumbnail: s,
              }),
              (0, b.jsx)(Q, {
                x: se,
                title: l,
                metrics: a,
                intl: r,
                isSample: !0,
                thumbnail: s,
              }),
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  Z as FattyAcidSaturationCaption,
  he as FattyAcidSaturationControls,
  ge as FattyAcidSaturationVisualization,
};
//# sourceMappingURL=visualization-b821a2fdc23f.js.map
