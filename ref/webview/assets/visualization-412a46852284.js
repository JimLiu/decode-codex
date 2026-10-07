import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { i as f, r as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { a as y, n as b } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as x, t as ee } from "./type-389cfab21292.js";
var S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (ee(),
      (S = 4135667696e-24),
      (C = 0x5af3107a4000),
      (w = {
        frequencyTimes10To14Hertz: x.parameters.frequencyTimes10To14Hertz,
        intensityPercent: x.parameters.intensityPercent,
        workFunctionElectronVolts: x.parameters.workFunctionElectronVolts,
      }),
      (T = {
        frequencyTimes10To14Hertz: { baseMin: 3, baseMax: 15, step: 0.1 },
        intensityPercent: { baseMin: 10, baseMax: 100, step: 10 },
        workFunctionElectronVolts: { baseMin: 1.5, baseMax: 6, step: 0.1 },
      }),
      (E = Math.max(
        S * w.frequencyTimes10To14Hertz.max * C,
        w.workFunctionElectronVolts.max,
      )),
      (D =
        S * w.frequencyTimes10To14Hertz.max * C -
        w.workFunctionElectronVolts.min),
      w.frequencyTimes10To14Hertz.defaultValue,
      w.intensityPercent.defaultValue,
      w.workFunctionElectronVolts.defaultValue,
      (O = (e, t, n) => Math.min(Math.max(e, t), n)),
      (k = (e, t) =>
        Number.isFinite(e) ? O(e, t.min, t.max) : t.defaultValue),
      (A = (e) => ({
        frequencyTimes10To14Hertz: k(
          e.frequencyTimes10To14Hertz,
          w.frequencyTimes10To14Hertz,
        ),
        intensityPercent: k(e.intensityPercent, w.intensityPercent),
        workFunctionElectronVolts: k(
          e.workFunctionElectronVolts,
          w.workFunctionElectronVolts,
        ),
      })),
      (j = (e) => {
        let t = A(e),
          n = S * t.frequencyTimes10To14Hertz * C,
          r = t.workFunctionElectronVolts / (S * C),
          i = n - t.workFunctionElectronVolts,
          a = Math.abs(i) < 1e-9,
          o = i >= -1e-9;
        return {
          ...t,
          photonEnergy: n,
          thresholdFrequency: r,
          isAtThreshold: a,
          isEmitting: o,
          maxKineticEnergy: o ? Math.max(0, i) : 0,
          energyShortfall: o ? 0 : -i,
        };
      }),
      (M = (e) => {
        let t = j(e),
          n = Math.round(t.intensityPercent / w.intensityPercent.min);
        return { photonCount: n, electronCount: t.isEmitting ? n : 0 };
      }));
  }))();
}
var P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $, te, ne;
function re() {
  return (re = e(() => {
    (s(),
      (P = i()),
      n(),
      b(),
      c(),
      h(),
      _(),
      N(),
      f(),
      (F = a()),
      (I = { width: 384, height: 288 }),
      (L = {
        centerX: 192,
        statusTop: 0,
        apparatusCenterY: 96,
        apparatusLabelTop: 136,
        footerY: 264,
      }),
      (R = { centerX: 56, left: 24, right: 88, top: 64, bottom: 128 }),
      (z = { x: 264, y: 56, width: 24, height: 80 }),
      (B = { x: 32, y: 216, width: 320, height: 24 }),
      (V = [
        { x: 168, y: 96 },
        { x: 136, y: 88 },
        { x: 200, y: 104 },
        { x: 104, y: 104 },
        { x: 232, y: 88 },
        { x: 120, y: 112 },
        { x: 216, y: 80 },
        { x: 152, y: 80 },
        { x: 184, y: 112 },
        { x: 248, y: 96 },
      ]),
      (H = [-4, 4, -12, 12, -20, 20, -28, 28, -36, 36]),
      (U = `Eγ`),
      (W = `φ`),
      (G = `Kₘₐₓ`),
      (K = (e, t, n) => Math.min(Math.max(e, t), n)),
      (q = (e, t, n) => (n === t ? 0 : K((e - t) / (n - t), 0, 1))),
      (J = (e, t, n = 2) =>
        m(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (Y = [
        { frequencyTimes10To14Hertz: 4, hue: 5 },
        { frequencyTimes10To14Hertz: 4.8, hue: 25 },
        { frequencyTimes10To14Hertz: 5.2, hue: 50 },
        { frequencyTimes10To14Hertz: 5.7, hue: 120 },
        { frequencyTimes10To14Hertz: 6.1, hue: 185 },
        { frequencyTimes10To14Hertz: 6.5, hue: 220 },
        { frequencyTimes10To14Hertz: 7, hue: 255 },
        { frequencyTimes10To14Hertz: 7.5, hue: 275 },
      ]),
      (X = (e) => {
        let t = K(
            e,
            Y[0].frequencyTimes10To14Hertz,
            Y[Y.length - 1].frequencyTimes10To14Hertz,
          ),
          n = Y.findIndex((e) => e.frequencyTimes10To14Hertz >= t),
          r = Y[Math.max(n, 0)],
          i = Y[Math.max(0, Math.max(n, 0) - 1)],
          a = q(t, i.frequencyTimes10To14Hertz, r.frequencyTimes10To14Hertz);
        return `hsl(${(i.hue + (r.hue - i.hue) * a).toFixed(0)} 82% 58%)`;
      }),
      (Z = (e) => {
        let t = z.x,
          n = L.apparatusCenterY,
          r = e * 0.5,
          i = [];
        for (let e = 80; e <= t; e += 3) {
          let a = (e - 80) / (t - 80),
            o = n + Math.sin(a * r * Math.PI * 2) * 8;
          i.push({ x: e, y: o });
        }
        return i;
      }),
      (Q = ({
        className: e,
        height: t,
        lang: n,
        text: r,
        width: i,
        x: a,
        y: o,
      }) =>
        (0, F.jsx)(`foreignObject`, {
          x: a,
          y: o,
          width: i,
          height: t,
          children: (0, F.jsx)(`div`, {
            className: e,
            lang: n,
            dir: `auto`,
            style: {
              alignItems: `center`,
              display: `flex`,
              height: `100%`,
              hyphens: `auto`,
              justifyContent: `center`,
              overflowWrap: `anywhere`,
              textAlign: `center`,
              width: `100%`,
            },
            children: r,
          }),
        })),
      ($ = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = j(e),
          a = J(n, i.photonEnergy),
          o = J(n, i.workFunctionElectronVolts);
        return (0, F.jsx)(d, {
          children: (0, F.jsx)(l, {
            children: i.isAtThreshold
              ? (0, F.jsx)(t, {
                  id: `learningBlock.photoelectricEnergyBalance.thresholdCaption`,
                  defaultMessage: `{photonEnergy} eV photons exactly meet the {workFunctionElectronVolts} eV work function, so electrons emerge with zero kinetic energy.`,
                  values: { photonEnergy: a, workFunctionElectronVolts: o },
                })
              : i.isEmitting
                ? (0, F.jsx)(t, {
                    id: `learningBlock.photoelectricEnergyBalance.emittingCaption`,
                    defaultMessage: `{photonEnergy} eV photons clear the {workFunctionElectronVolts} eV work function, so electrons emerge with up to {kineticEnergy} eV of kinetic energy.`,
                    values: {
                      photonEnergy: a,
                      workFunctionElectronVolts: o,
                      kineticEnergy: J(n, i.maxKineticEnergy),
                    },
                  })
                : (0, F.jsx)(t, {
                    id: `learningBlock.photoelectricEnergyBalance.belowThresholdCaption`,
                    defaultMessage: `{photonEnergy} eV photons fall {energyShortfall} eV short of the {workFunctionElectronVolts} eV work function, so no electrons are emitted.`,
                    values: {
                      photonEnergy: a,
                      energyShortfall: J(n, i.energyShortfall),
                      workFunctionElectronVolts: o,
                    },
                  }),
          }),
        });
      }),
      (te = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = p(a),
          { inputSelectorProps: c } = y({
            allowed: w.frequencyTimes10To14Hertz,
            control: T.frequencyTimes10To14Hertz,
            onChange: (e) =>
              i(
                (t) => ({ ...t, frequencyTimes10To14Hertz: e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.frequencyTimes10To14Hertz,
            valuesVersion: n,
          }),
          { inputSelectorProps: l } = y({
            allowed: w.intensityPercent,
            control: T.intensityPercent,
            onChange: (e) =>
              i(
                (t) => ({ ...t, intensityPercent: e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.intensityPercent,
            valuesVersion: n,
          }),
          { inputSelectorProps: d } = y({
            allowed: w.workFunctionElectronVolts,
            control: T.workFunctionElectronVolts,
            onChange: (e) =>
              i(
                (t) => ({ ...t, workFunctionElectronVolts: e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.workFunctionElectronVolts,
            valuesVersion: n,
          });
        return (0, F.jsx)(u, {
          screenReaderContent: (0, F.jsx)(t, {
            id: `learningBlock.photoelectricEnergyBalance.controlsDescription`,
            defaultMessage: `Use the sliders to change light frequency, light intensity, and metal work function.`,
          }),
          children: (0, F.jsx)(g, {
            inputs: [
              {
                variable: `f`,
                unit: `× 10¹⁴ Hz`,
                ariaLabel: a.formatMessage({
                  id: `learningBlock.photoelectricEnergyBalance.lightFrequency`,
                  defaultMessage: `Light frequency`,
                }),
                ...c,
                ...s,
              },
              {
                variable: `I`,
                unit: `%`,
                ariaLabel: a.formatMessage({
                  id: `learningBlock.photoelectricEnergyBalance.lightIntensity`,
                  defaultMessage: `Light intensity`,
                }),
                ...l,
                ...s,
              },
              {
                variable: `\\phi`,
                variableFormat: `katex`,
                unit: `eV`,
                ariaLabel: a.formatMessage({
                  id: `learningBlock.photoelectricEnergyBalance.metalWorkFunction`,
                  defaultMessage: `Metal work function`,
                }),
                ...d,
                ...s,
              },
            ],
          }),
        });
      }),
      (ne = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, P.useId)().replace(/:/g, ``),
          a = j(e),
          o = M(a),
          s = t === `thumbnail`,
          c = X(a.frequencyTimes10To14Hertz),
          l = Z(a.frequencyTimes10To14Hertz),
          u = a.intensityPercent / w.intensityPercent.max,
          d = K((a.photonEnergy / E) * B.width, 0, B.width),
          f = K((a.workFunctionElectronVolts / E) * B.width, 0, B.width),
          p = Math.max(0, d - f),
          m = (a.maxKineticEnergy / D) * 64,
          h = V.slice(0, o.photonCount),
          g = Array.from({ length: o.electronCount }, (e, t) => {
            let n = H[t],
              r = z.x + z.width,
              i = L.apparatusCenterY + n,
              a = n * 0.01,
              o = Math.cos(a),
              s = Math.sin(a),
              c = r + m * o,
              l = i + m * s,
              u = Math.max(0, m - 7);
            return {
              startX: r,
              startY: i,
              endX: c,
              endY: l,
              lineEndX: r + u * o,
              lineEndY: i + u * s,
            };
          }),
          _ = a.isAtThreshold
            ? n.formatMessage({
                id: `learningBlock.photoelectricEnergyBalance.atThreshold`,
                defaultMessage: `At emission threshold`,
              })
            : a.isEmitting
              ? n.formatMessage({
                  id: `learningBlock.photoelectricEnergyBalance.electronsEmitted`,
                  defaultMessage: `Photoelectrons emitted`,
                })
              : n.formatMessage({
                  id: `learningBlock.photoelectricEnergyBalance.noElectrons`,
                  defaultMessage: `Below emission threshold`,
                }),
          y = n.formatMessage({
            id: `learningBlock.photoelectricEnergyBalance.lightSource`,
            defaultMessage: `Light source`,
          }),
          b = n.formatMessage({
            id: `learningBlock.photoelectricEnergyBalance.metal`,
            defaultMessage: `Metal surface`,
          }),
          x = n.formatMessage(
            {
              id: `learningBlock.photoelectricEnergyBalance.visualizationDescription`,
              defaultMessage: `Photoelectric effect energy balance. Light frequency is {frequencyTimes10To14Hertz} times ten to the fourteenth hertz, photon energy is {photonEnergy} electron volts, light intensity is {intensityPercent} percent, and metal work function is {workFunctionElectronVolts} electron volts. {status}.`,
            },
            {
              frequencyTimes10To14Hertz: J(n, a.frequencyTimes10To14Hertz, 1),
              photonEnergy: J(n, a.photonEnergy),
              workFunctionElectronVolts: J(n, a.workFunctionElectronVolts),
              status: _,
              intensityPercent: J(n, a.intensityPercent, 0),
            },
          );
        return (0, F.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${I.width} ${I.height}`,
          role: `img`,
          "aria-label": x,
          className: `mx-auto block h-full max-h-[330px] w-full max-w-[520px] p-6`,
          children: [
            (0, F.jsxs)(`defs`, {
              children: [
                (0, F.jsxs)(`linearGradient`, {
                  id: `${i}-metal`,
                  x1: `0%`,
                  y1: `0%`,
                  x2: `100%`,
                  y2: `0%`,
                  children: [
                    (0, F.jsx)(`stop`, {
                      offset: `0%`,
                      stopColor: `var(--text-secondary)`,
                    }),
                    (0, F.jsx)(`stop`, {
                      offset: `50%`,
                      stopColor: `var(--bg-primary)`,
                    }),
                    (0, F.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `var(--text-secondary)`,
                    }),
                  ],
                }),
                (0, F.jsx)(`clipPath`, {
                  id: `${i}-energy-bar-inner`,
                  children: (0, F.jsx)(`rect`, {
                    x: B.x + 2,
                    y: B.y + 2,
                    width: Math.max(0, d - 4),
                    height: B.height - 4,
                    rx: `6`,
                  }),
                }),
              ],
            }),
            (0, F.jsxs)(`g`, {
              "aria-hidden": `true`,
              children: [
                (0, F.jsx)(`path`, {
                  d: `M 24 128 L 32 120 L 32 88 C 32 72 40 64 56 64 C 72 64 80 72 80 88 L 80 120 L 88 128 Z`,
                  fill: `var(--text-primary)`,
                }),
                (0, F.jsx)(`path`, {
                  d: `M 27 125 L 34 118 L 34 88 C 34 73 41 66 56 66 C 71 66 78 73 78 88 L 78 118 L 85 125 Z`,
                  fill: `var(--bg-primary)`,
                }),
                (0, F.jsx)(`circle`, {
                  cx: R.centerX,
                  cy: L.apparatusCenterY - 8,
                  r: `12`,
                  fill: c,
                  opacity: `0.9`,
                }),
                (0, F.jsx)(`path`, {
                  d: `M ${R.right - 8} 80 L ${z.x} 64 L ${z.x} 128 L ${R.right - 8} 112 Z`,
                  fill: c,
                  opacity: u * 0.2,
                }),
                l.slice(1).map((e, t) =>
                  (0, F.jsx)(
                    v,
                    {
                      from: l[t],
                      to: e,
                      variant: `solidNeutral`,
                      color: c,
                      strokeWidth: 2,
                    },
                    `wave-${t}`,
                  ),
                ),
                h.map((e, t) =>
                  (0, F.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, F.jsx)(`circle`, {
                          cx: e.x,
                          cy: e.y,
                          r: `5.5`,
                          fill: `var(--bg-primary)`,
                        }),
                        (0, F.jsx)(`circle`, {
                          "data-photon-index": t,
                          cx: e.x,
                          cy: e.y,
                          r: `4`,
                          fill: c,
                        }),
                      ],
                    },
                    `photon-${t}`,
                  ),
                ),
                (0, F.jsx)(`rect`, {
                  x: z.x,
                  y: z.y,
                  width: z.width,
                  height: z.height,
                  rx: `4`,
                  fill: `var(--text-primary)`,
                }),
                (0, F.jsx)(`rect`, {
                  x: z.x + 1.5,
                  y: z.y + 1.5,
                  width: z.width - 3,
                  height: z.height - 3,
                  rx: `2.5`,
                  fill: `url(#${i}-metal)`,
                }),
                a.isEmitting &&
                  g.map((e, t) =>
                    (0, F.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, F.jsx)(v, {
                            from: { x: e.startX, y: e.startY },
                            to: { x: e.lineEndX, y: e.lineEndY },
                            variant: `roundedArrowAccent`,
                            color: `var(--text-secondary)`,
                            strokeWidth: 1.4,
                            arrowHeadLength: 4,
                            arrowHeadHalfWidth: 2.5,
                          }),
                          (0, F.jsx)(`circle`, {
                            "data-electron-index": t,
                            cx: a.isAtThreshold ? z.x + z.width + 5 : e.endX,
                            cy: a.isAtThreshold ? e.startY : e.endY,
                            r: `6.5`,
                            fill: `var(--bg-primary)`,
                          }),
                          (0, F.jsx)(`circle`, {
                            cx: a.isAtThreshold ? z.x + z.width + 5 : e.endX,
                            cy: a.isAtThreshold ? e.startY : e.endY,
                            r: `5`,
                            fill: `var(--learning-block-accent)`,
                          }),
                          (0, F.jsx)(v, {
                            from: {
                              x:
                                (a.isAtThreshold ? z.x + z.width + 5 : e.endX) -
                                2,
                              y: a.isAtThreshold ? e.startY : e.endY,
                            },
                            to: {
                              x:
                                (a.isAtThreshold ? z.x + z.width + 5 : e.endX) +
                                2,
                              y: a.isAtThreshold ? e.startY : e.endY,
                            },
                            variant: `solidNeutral`,
                            color: `var(--text-inverted-static)`,
                            strokeWidth: 1.2,
                          }),
                        ],
                      },
                      `electron-${t}`,
                    ),
                  ),
                !a.isEmitting &&
                  (0, F.jsxs)(`g`, {
                    children: [
                      (0, F.jsx)(v, {
                        from: { x: 308, y: 84 },
                        to: { x: 332, y: 108 },
                        variant: `solidNeutral`,
                        color: `var(--text-secondary)`,
                        strokeWidth: 2.5,
                      }),
                      (0, F.jsx)(v, {
                        from: { x: 332, y: 84 },
                        to: { x: 308, y: 108 },
                        variant: `solidNeutral`,
                        color: `var(--text-secondary)`,
                        strokeWidth: 2.5,
                      }),
                    ],
                  }),
              ],
            }),
            !s &&
              (0, F.jsxs)(F.Fragment, {
                children: [
                  (0, F.jsx)(Q, {
                    x: 8,
                    y: L.apparatusLabelTop,
                    width: 96,
                    height: 40,
                    text: y,
                    lang: n.locale,
                    className: `text-xs`,
                  }),
                  (0, F.jsx)(Q, {
                    x: 228,
                    y: L.apparatusLabelTop,
                    width: 96,
                    height: 40,
                    text: b,
                    lang: n.locale,
                    className: `text-xs`,
                  }),
                  (0, F.jsx)(Q, {
                    x: 80,
                    y: L.statusTop,
                    width: 224,
                    height: 40,
                    text: _,
                    lang: n.locale,
                    className: `text-xs font-semibold`,
                  }),
                ],
              }),
            a.isEmitting
              ? (0, F.jsxs)(F.Fragment, {
                  children: [
                    (0, F.jsx)(`rect`, {
                      x: B.x,
                      y: B.y,
                      width: d,
                      height: B.height,
                      rx: `8`,
                      fill: c,
                    }),
                    (0, F.jsxs)(`g`, {
                      clipPath: `url(#${i}-energy-bar-inner)`,
                      children: [
                        (0, F.jsx)(`rect`, {
                          x: B.x + 2,
                          y: B.y + 2,
                          width: Math.max(0, d - 4),
                          height: B.height - 4,
                          rx: `6`,
                          fill: `var(--bg-primary)`,
                        }),
                        (0, F.jsx)(`rect`, {
                          x: B.x + 2,
                          y: B.y + 2,
                          width: Math.max(0, Math.min(f - 2, d - 4)),
                          height: B.height - 4,
                          fill: `var(--text-primary)`,
                          opacity: `0.22`,
                        }),
                        p > 0 &&
                          (0, F.jsx)(`rect`, {
                            x: B.x + f,
                            y: B.y + 2,
                            width: p,
                            height: B.height - 4,
                            fill: `var(--learning-block-accent)`,
                            opacity: `0.78`,
                          }),
                      ],
                    }),
                  ],
                })
              : (0, F.jsx)(`rect`, {
                  x: B.x,
                  y: B.y,
                  width: d,
                  height: B.height,
                  rx: `8`,
                  fill: c,
                  opacity: `0.72`,
                }),
            !a.isEmitting &&
              f > d &&
              (0, F.jsx)(v, {
                from: { x: B.x + d, y: B.y + B.height / 2 },
                to: { x: B.x + f, y: B.y + B.height / 2 },
                variant: `guideDashed`,
                color: `var(--text-secondary)`,
                strokeWidth: 1.5,
                opacity: 1,
                dashArray: `3 3`,
              }),
            (0, F.jsx)(v, {
              from: { x: B.x + f, y: B.y - 5 },
              to: { x: B.x + f, y: B.y + B.height + 5 },
              variant: a.isEmitting ? `solidNeutral` : `guideDashed`,
              color: `var(--text-primary)`,
              strokeWidth: 1.5,
              opacity: 1,
              dashArray: a.isEmitting ? void 0 : `3 2`,
            }),
            a.isEmitting
              ? f > 64 &&
                (0, F.jsx)(`text`, {
                  className: `text-xs font-semibold`,
                  x: B.x + f / 2,
                  y: B.y + 16,
                  textAnchor: `middle`,
                  fill: `var(--text-primary)`,
                  children: W,
                })
              : (0, F.jsx)(`text`, {
                  className: `text-xs font-semibold`,
                  x: K(B.x + f, 72, I.width - 72),
                  y: B.y - 12,
                  textAnchor: `middle`,
                  fill: `var(--text-primary)`,
                  children: W,
                }),
            a.isEmitting &&
              p > 48 &&
              (0, F.jsx)(`text`, {
                className: `text-xs font-semibold`,
                x: B.x + f + p / 2,
                y: B.y + 16,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                children: G,
              }),
            (0, F.jsx)(`text`, {
              className: `text-xs`,
              x: B.x + d / 2,
              y: L.footerY,
              textAnchor: `middle`,
              fill: `var(--text-secondary)`,
              children: U,
            }),
          ],
        });
      }));
  }))();
}
re();
export {
  $ as PhotoelectricEnergyBalanceCaption,
  te as PhotoelectricEnergyBalanceControls,
  ne as PhotoelectricEnergyBalanceVisualization,
};
//# sourceMappingURL=visualization-412a46852284.js.map
