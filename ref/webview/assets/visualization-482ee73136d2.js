import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as ee,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import {
  o as te,
  u as _,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as v, t as ne } from "./type-b4bcce60d760.js";
var y;
function re() {
  return (re = e(() => {
    y = `` + new URL(`plant-e0fc52fb6d50.webp?as=url`, import.meta.url).href;
  }))();
}
var b, x, S, ie, ae, C, oe, w, T, E, se, D;
function ce() {
  return (ce = e(() => {
    (ne(),
      (b = [0, 1, 2]),
      (x = v.parameters.lightIntensity.allowedValues),
      v.parameters.lightIntensity.defaultValue,
      (S = [0.35, 0.7, 1]),
      (ie = [`lightIntensity`, `carbonDioxide`, `water`]),
      (ae = (e, t) =>
        typeof t == `string` && v.parameters[e].allowedValues.includes(t)),
      (C = (e) => x.indexOf(e)),
      (oe = (e) => x[e]),
      (w = (e, t) => (ae(e, t) ? t : v.parameters[e].defaultValue)),
      (T = (e) => ({
        lightIntensity: w(`lightIntensity`, e.lightIntensity),
        carbonDioxide: w(`carbonDioxide`, e.carbonDioxide),
        water: w(`water`, e.water),
      })),
      (E = (e) => {
        let t = T(e),
          n = {
            lightIntensity: C(t.lightIntensity),
            carbonDioxide: C(t.carbonDioxide),
            water: C(t.water),
          },
          r = S[n.lightIntensity],
          i = S[n.carbonDioxide],
          a = S[n.water];
        return { safeValues: t, levels: n, rate: Math.min(r, i, a) };
      }),
      (se = (e) => {
        let { levels: t } = E(e),
          n = Math.min(...ie.map((e) => t[e]));
        return ie.filter((e) => t[e] === n);
      }),
      (D = (e) => (e < 0.45 ? `low` : e < 0.85 ? `medium` : `high`)));
  }))();
}
var O,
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
  V,
  le,
  H,
  ue,
  U,
  de,
  W,
  G,
  fe,
  pe,
  K,
  me,
  he,
  q,
  ge,
  J,
  _e,
  ve,
  Y,
  ye,
  be,
  xe,
  Se,
  Ce,
  X,
  Z,
  we,
  Q,
  Te,
  $,
  Ee;
function De() {
  return (De = e(() => {
    (l(),
      (O = i()),
      n(),
      u(),
      p(),
      _(),
      o(),
      h(),
      re(),
      ce(),
      (k = a()),
      (A = 384),
      (j = 320),
      (M = `var(--learning-block-visualization-surface)`),
      (N = `var(--yellow-400)`),
      (P = `var(--red-400)`),
      (F = `var(--text-tertiary)`),
      (I = `var(--blue-400)`),
      (L = `var(--green-200)`),
      (R = `var(--text-primary)`),
      (z = `var(--learning-block-color-primary)`),
      (B = `CO₂`),
      (V = 87),
      (le = 71),
      (H = 210),
      (ue = 136),
      (U = { x: 105, y: 150 }),
      (de = 1.5),
      (W = [0.3, 0.65, 1]),
      (G = [2, 3, 4]),
      (fe = 3),
      (pe = 0.08),
      (K = { low: 0.5, medium: 0.78, high: 1 }),
      (me = { low: 0.45, medium: 0.72, high: 1 }),
      (he = { low: 0, medium: 1, high: 2 }),
      (q = {
        sunlight: {
          from: { x: 107.703, y: 99.974 },
          to: { x: 130.51, y: 119.622 },
          resting: { x: 122, y: 111 },
        },
        carbonDioxide: {
          from: { x: 90.424, y: 174.972 },
          to: { x: 122.424, y: 175.088 },
          resting: { x: 110, y: 175 },
        },
        water: {
          from: { x: 93.713, y: 263.073 },
          to: { x: 116.745, y: 243.669 },
          resting: { x: 105, y: 254 },
        },
        oxygen: {
          from: { x: 264.68, y: 145.344 },
          to: { x: 287.713, y: 125.94 },
          resting: { x: 275.5, y: 136 },
        },
      }),
      (ge = [
        `M11.001 3.6V0.9C11.001 0.402944 11.4487 0 12.001 0C12.5533 0 13.001 0.402944 13.001 0.9V3.6C13.001 4.09706 12.5533 4.5 12.001 4.5C11.4487 4.5 11.001 4.09706 11.001 3.6Z`,
        `M11.001 23.1V20.4C11.001 19.9029 11.4487 19.5 12.001 19.5C12.5533 19.5 13.001 19.9029 13.001 20.4V23.1C13.001 23.5971 12.5533 24 12.001 24C11.4487 24 11.001 23.5971 11.001 23.1Z`,
        `M20.4 10.9995H23.1C23.5971 10.9995 24 11.4472 24 11.9995C24 12.5518 23.5971 12.9995 23.1 12.9995H20.4C19.9029 12.9995 19.5 12.5518 19.5 11.9995C19.5 11.4472 19.9029 10.9995 20.4 10.9995Z`,
        `M0.9 10.9995H3.6C4.09706 10.9995 4.5 11.4472 4.5 11.9995C4.5 12.5518 4.09706 12.9995 3.6 12.9995H0.9C0.402944 12.9995 0 12.5518 0 11.9995C0 11.4472 0.402944 10.9995 0.9 10.9995Z`,
        `M18.5268 17.2202L20.485 19.1783C20.8455 19.5388 20.8455 20.1233 20.485 20.4838C20.1245 20.8443 19.54 20.8443 19.1796 20.4838L17.2214 18.5256C16.8609 18.1651 16.8609 17.5807 17.2214 17.2202C17.5819 16.8597 18.1664 16.8597 18.5268 17.2202Z`,
        `M4.82176 3.51219L6.7799 5.47033C7.14039 5.83082 7.14039 6.41528 6.7799 6.77576C6.41942 7.13624 5.83496 7.13624 5.47448 6.77576L3.51633 4.81762C3.15585 4.45713 3.15585 3.87267 3.51633 3.51219C3.87682 3.15171 4.46128 3.15171 4.82176 3.51219Z`,
        `M6.7798 18.5239L4.82166 20.4821C4.46118 20.8425 3.87672 20.8425 3.51623 20.4821C3.15575 20.1216 3.15575 19.5371 3.51623 19.1766L5.47437 17.2185C5.83486 16.858 6.41932 16.858 6.7798 17.2185C7.14029 17.579 7.14029 18.1634 6.7798 18.5239Z`,
        `M20.4849 4.81883L18.5267 6.77697C18.1663 7.13746 17.5818 7.13746 17.2213 6.77697C16.8608 6.41649 16.8608 5.83203 17.2213 5.47155L19.1795 3.5134C19.5399 3.15292 20.1244 3.15292 20.4849 3.5134C20.8454 3.87389 20.8454 4.45835 20.4849 4.81883Z`,
      ]),
      (J = (e, t) => {
        switch (t) {
          case `lightIntensity`:
            return e.formatMessage({
              id: `learningBlock.photosynthesis.factor.light`,
              defaultMessage: `Light`,
            });
          case `carbonDioxide`:
            return B;
          case `water`:
            return e.formatMessage({
              id: `learningBlock.photosynthesis.factor.water`,
              defaultMessage: `Water`,
            });
        }
      }),
      (_e = (e) => {
        switch (e) {
          case `lightIntensity`:
            return `Light`;
          case `carbonDioxide`:
            return B;
          case `water`:
            return `Water`;
        }
      }),
      (ve = (e, t) => {
        switch (t) {
          case `low`:
            return e.formatMessage({
              id: `learningBlock.photosynthesis.sentenceRateLevel.low`,
              defaultMessage: `low`,
            });
          case `medium`:
            return e.formatMessage({
              id: `learningBlock.photosynthesis.sentenceRateLevel.medium`,
              defaultMessage: `medium`,
            });
          case `high`:
            return e.formatMessage({
              id: `learningBlock.photosynthesis.sentenceRateLevel.high`,
              defaultMessage: `high`,
            });
        }
      }),
      (Y = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.photosynthesis.genericLevel.low`,
              defaultMessage: `Low`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.photosynthesis.genericLevel.medium`,
              defaultMessage: `Medium`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.photosynthesis.genericLevel.high`,
              defaultMessage: `High`,
            });
        }
      }),
      (ye = (e, t) => {
        switch (t) {
          case `low`:
            return e.formatMessage({
              id: `learningBlock.photosynthesis.rateLevel.low`,
              defaultMessage: `Low`,
            });
          case `medium`:
            return e.formatMessage({
              id: `learningBlock.photosynthesis.rateLevel.medium`,
              defaultMessage: `Medium`,
            });
          case `high`:
            return e.formatMessage({
              id: `learningBlock.photosynthesis.rateLevel.high`,
              defaultMessage: `High`,
            });
        }
      }),
      (be = (e, t) => {
        let n = D(E(e).rate),
          r = se(e);
        if (!t) {
          if (r.length === 3)
            return `All inputs are ${n}, so the photosynthesis rate is ${n}`;
          let e = r.map(_e);
          return `${e.length === 2 ? `${e[0]} and ${e[1]}` : e[0]} ${e.length === 1 ? `is` : `are`} limiting, so the photosynthesis rate is ${n}`;
        }
        let i = ve(t, n);
        if (r.length === 3)
          return t.formatMessage(
            {
              id: `learningBlock.photosynthesis.canonical.allInputs`,
              defaultMessage: `All inputs are {rateLevel}, so the photosynthesis rate is {rateLevel}`,
            },
            { rateLevel: i },
          );
        let a = r.map((e) => J(t, e));
        return a.length === 1
          ? t.formatMessage(
              {
                id: `learningBlock.photosynthesis.canonical.singleLimitingFactor`,
                defaultMessage: `{factor} is limiting, so the photosynthesis rate is {rateLevel}`,
              },
              { factor: a[0], rateLevel: i },
            )
          : t.formatMessage(
              {
                id: `learningBlock.photosynthesis.canonical.multipleLimitingFactors`,
                defaultMessage: `{factors} are limiting, so the photosynthesis rate is {rateLevel}`,
              },
              { factors: t.formatList(a), rateLevel: i },
            );
      }),
      (xe = ({ values: e }) => {
        let t = r();
        return (0, k.jsx)(f, {
          reserveLines: 2,
          children: (0, k.jsx)(d, { content: be(e, t) }),
        });
      }),
      (Se = ({ values: e, setValues: n }) => {
        "use forget";
        let i = E(e),
          a = r(),
          o = J(a, `lightIntensity`),
          s = B,
          l = J(a, `water`),
          u = a.formatMessage({
            id: `learningBlock.photosynthesis.factor.lightIntensity`,
            defaultMessage: `Light intensity`,
          }),
          d = a.formatMessage(
            {
              id: `learningBlock.photosynthesis.factor.carbonDioxideConcentration`,
              defaultMessage: `{carbonDioxide} concentration`,
            },
            { carbonDioxide: B },
          ),
          f = a.formatMessage({
            id: `learningBlock.photosynthesis.factor.waterAvailability`,
            defaultMessage: `Water availability`,
          }),
          p = (e) => oe(b.includes(e) ? e : 1),
          h = () => b.map((e) => ({ value: e, label: Y(a, e) }));
        return (0, k.jsx)(ee, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.photosynthesis.controlsDescriptionWithWater`,
            defaultMessage: `Choose low, medium, or high for light intensity, carbon dioxide concentration, and water availability to see how the inputs affect the photosynthesis rate.`,
          }),
          children: (0, k.jsx)(`div`, {
            className: `sm:[&>[data-input-selector-group]]:grid-cols-3 sm:[&>[data-input-selector-group]]:gap-x-3`,
            children: (0, k.jsx)(m, {
              inputs: [
                {
                  variable: o,
                  ariaLabel: a.formatMessage(
                    {
                      id: `learningBlock.photosynthesis.controlAriaLabel`,
                      defaultMessage: `{label} value`,
                    },
                    { label: u },
                  ),
                  variableFormat: `text`,
                  min: b[0],
                  max: b[b.length - 1],
                  step: 1,
                  value: i.levels.lightIntensity,
                  options: h(),
                  onChange: (e) => {
                    (0, O.startTransition)(() => {
                      n(
                        (t) => T({ ...t, lightIntensity: p(e) }),
                        c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    });
                  },
                },
                {
                  variable: s,
                  ariaLabel: a.formatMessage(
                    {
                      id: `learningBlock.photosynthesis.controlAriaLabel`,
                      defaultMessage: `{label} value`,
                    },
                    { label: d },
                  ),
                  variableFormat: `text`,
                  min: b[0],
                  max: b[b.length - 1],
                  step: 1,
                  value: i.levels.carbonDioxide,
                  options: h(),
                  onChange: (e) => {
                    (0, O.startTransition)(() => {
                      n(
                        (t) => T({ ...t, carbonDioxide: p(e) }),
                        c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    });
                  },
                },
                {
                  variable: l,
                  ariaLabel: a.formatMessage(
                    {
                      id: `learningBlock.photosynthesis.controlAriaLabel`,
                      defaultMessage: `{label} value`,
                    },
                    { label: f },
                  ),
                  variableFormat: `text`,
                  min: b[0],
                  max: b[b.length - 1],
                  step: 1,
                  value: i.levels.water,
                  options: h(),
                  onChange: (e) => {
                    (0, O.startTransition)(() => {
                      n(
                        (t) => T({ ...t, water: p(e) }),
                        c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    });
                  },
                },
              ],
            }),
          }),
        });
      }),
      (Ce = (e, t) => {
        if (t === 0) return e.resting;
        let n = t === 1 ? 0.38 : 0.68;
        return {
          x: e.from.x + (e.to.x - e.from.x) * n,
          y: e.from.y + (e.to.y - e.from.y) * n,
        };
      }),
      (X = ({ color: e, geometry: t, level: n, name: r, progress: i }) => {
        let a = n + 1;
        return (0, k.jsx)(k.Fragment, {
          children: Array.from({ length: a }, (n, o) => {
            let s = (i + o / a) % 1,
              c =
                i >= 1
                  ? Ce(t, o)
                  : {
                      x: t.from.x + (t.to.x - t.from.x) * s,
                      y: t.from.y + (t.to.y - t.from.y) * s,
                    };
            return (0, k.jsx)(
              `circle`,
              {
                "data-photosynthesis-element":
                  o === 0 ? `${r}-particle` : void 0,
                cx: c.x,
                cy: c.y,
                r: 3,
                fill: e,
                stroke: M,
                strokeWidth: 2,
              },
              `${r}-${o}`,
            );
          }),
        });
      }),
      (Z = ({ geometry: e, isLimiting: t, level: n, name: r }) =>
        (0, k.jsx)(g, {
          "data-photosynthesis-element": `${r}-arrow`,
          from: e.from,
          to: e.to,
          variant: `roundedArrowAccent`,
          color: t ? z : R,
          opacity: W[n],
          strokeWidth: t ? 4 : G[n],
        })),
      (we = ({ progress: e, rateLevel: t }) => {
        let n = (Math.sin(e * Math.PI * 2 - Math.PI / 2) * de).toFixed(3),
          r = `${U.x} ${U.y}`;
        return (0, k.jsxs)(`g`, {
          "data-photosynthesis-element": `plant`,
          opacity: K[t],
          children: [
            (0, k.jsx)(`svg`, {
              x: V,
              y: le,
              width: H,
              height: U.y + 1,
              viewBox: `0 0 ${H} ${U.y + 1}`,
              overflow: `hidden`,
              children: (0, k.jsx)(`image`, {
                "data-photosynthesis-element": `plant-sway-layer`,
                href: y,
                x: 0,
                y: 0,
                width: H,
                height: H,
                preserveAspectRatio: `xMidYMid meet`,
                transform: `rotate(${n} ${r})`,
              }),
            }),
            (0, k.jsx)(`svg`, {
              x: V,
              y: 207,
              width: H,
              height: 74,
              viewBox: `0 ${ue} ${H} 74`,
              overflow: `hidden`,
              children: (0, k.jsx)(`image`, {
                "data-photosynthesis-element": `plant-soil-layer`,
                href: y,
                x: 0,
                y: 0,
                width: H,
                height: H,
                preserveAspectRatio: `xMidYMid meet`,
              }),
            }),
          ],
        });
      }),
      (Q = ({ cx: e, cy: t, isLimiting: n }) =>
        n
          ? (0, k.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: 17,
              fill: `none`,
              stroke: z,
              strokeWidth: 4,
            })
          : null),
      (Te = ({
        limitingFactors: e,
        metrics: t,
        outputLevel: n,
        rateLevel: r,
      }) => {
        let i = e.length < 3,
          a = (t) => i && e.includes(t),
          o = me[r];
        return (0, k.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 200 200`,
          role: `presentation`,
          "aria-hidden": `true`,
          className: `h-full w-full`,
          "data-photosynthesis-visualization": `thumbnail`,
          children: [
            (0, k.jsx)(g, {
              from: { x: 55, y: 40 },
              to: { x: 73, y: 72 },
              variant: `roundedArrowAccent`,
              color: a(`lightIntensity`) ? z : R,
              opacity: W[t.levels.lightIntensity],
              strokeWidth: a(`lightIntensity`) ? 4 : 3,
            }),
            (0, k.jsx)(g, {
              from: { x: 55, y: 100 },
              to: { x: 69, y: 100 },
              variant: `roundedArrowAccent`,
              color: a(`carbonDioxide`) ? z : R,
              opacity: W[t.levels.carbonDioxide],
              strokeWidth: a(`carbonDioxide`) ? 4 : 3,
            }),
            (0, k.jsx)(g, {
              from: { x: 55, y: 158 },
              to: { x: 73, y: 128 },
              variant: `roundedArrowAccent`,
              color: a(`water`) ? z : R,
              opacity: W[t.levels.water],
              strokeWidth: a(`water`) ? 4 : 3,
            }),
            (0, k.jsx)(g, {
              from: { x: 127, y: 84 },
              to: { x: 150, y: 64 },
              variant: `roundedArrowAccent`,
              color: R,
              opacity: W[n],
              strokeWidth: G[n],
            }),
            (0, k.jsx)(g, {
              from: { x: 127, y: 118 },
              to: { x: 150, y: 137 },
              variant: `roundedArrowAccent`,
              color: R,
              opacity: W[n],
              strokeWidth: G[n],
            }),
            (0, k.jsx)(Q, { cx: 40, cy: 38, isLimiting: a(`lightIntensity`) }),
            (0, k.jsxs)(`g`, {
              transform: `translate(28 26)`,
              fill: N,
              children: [
                (0, k.jsx)(`circle`, { cx: 12, cy: 12, r: 4 }),
                ge.map((e, t) => (0, k.jsx)(`path`, { d: e }, t)),
              ],
            }),
            (0, k.jsx)(Q, { cx: 40, cy: 100, isLimiting: a(`carbonDioxide`) }),
            (0, k.jsx)(`g`, {
              children: [P, F, P].map((e, t) =>
                (0, k.jsx)(
                  `circle`,
                  {
                    cx: 30 + t * 10,
                    cy: 100,
                    r: 4,
                    fill: e,
                    stroke: M,
                    strokeWidth: 2,
                  },
                  t,
                ),
              ),
            }),
            (0, k.jsx)(Q, { cx: 40, cy: 158, isLimiting: a(`water`) }),
            (0, k.jsx)(`path`, {
              d: `M7 0C7 0 14 9.3 14 14C14 17.866 10.866 21 7 21C3.134 21 0 17.866 0 14C0 9.3 7 0 7 0Z`,
              transform: `translate(33 147.5)`,
              fill: I,
              stroke: M,
              strokeWidth: 2,
              strokeLinejoin: `round`,
            }),
            (0, k.jsx)(`image`, {
              href: y,
              x: 52,
              y: 42,
              width: 96,
              height: 116,
              opacity: K[r],
              preserveAspectRatio: `xMidYMid meet`,
            }),
            (0, k.jsxs)(`g`, {
              opacity: o,
              children: [
                [160, 170].map((e) =>
                  (0, k.jsx)(
                    `circle`,
                    { cx: e, cy: 58, r: 5, fill: P, stroke: M, strokeWidth: 2 },
                    e,
                  ),
                ),
                (0, k.jsx)(`path`, {
                  d: `M9 0L18 5V15L9 20L0 15V5L9 0Z`,
                  transform: `translate(156 132)`,
                  fill: L,
                  stroke: M,
                  strokeWidth: 2,
                  strokeLinejoin: `round`,
                }),
              ],
            }),
          ],
        });
      }),
      ($ = ({ isLimiting: e = !1, label: t, left: n, top: r }) =>
        (0, k.jsx)(te, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute max-w-[28%] -translate-x-1/2 -translate-y-1/2 text-center text-xs leading-tight whitespace-normal ${e ? `font-semibold` : `text-token-text-secondary`}`,
          fill: `transparent`,
          pointerHeight: 0,
          pointerSide: `bottom`,
          style: { color: e ? z : void 0, left: n, top: r },
          children: t,
        })),
      (Ee = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = E(e),
          a = D(i.rate),
          o = ye(n, a),
          c = he[a],
          l = se(e),
          u = l.length < 3,
          d = l.map((e) => J(n, e)),
          ee = u
            ? d.length === 1
              ? n.formatMessage(
                  {
                    id: `learningBlock.photosynthesis.aria.singleLimitingFactor`,
                    defaultMessage: `The limiting input is {factor}`,
                  },
                  { factor: d[0] },
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.photosynthesis.aria.multipleLimitingFactors`,
                    defaultMessage: `The limiting inputs are {factors}`,
                  },
                  { factors: n.formatList(d) },
                )
            : n.formatMessage(
                {
                  id: `learningBlock.photosynthesis.aria.balancedInputs`,
                  defaultMessage: `All inputs are balanced at {rateLevel}`,
                },
                { rateLevel: o },
              ),
          f = n.formatMessage({
            id: `learningBlock.photosynthesis.visualization.oxygen`,
            defaultMessage: `Oxygen`,
          }),
          p = n.formatMessage({
            id: `learningBlock.photosynthesis.visualization.glucose`,
            defaultMessage: `Glucose`,
          }),
          m = n.formatMessage(
            {
              id: `learningBlock.photosynthesis.visualizationAriaLabelWithWater`,
              defaultMessage: `Simple photosynthesis diagram. Light is {light}, carbon dioxide is {co2}, water is {water}, and the rate is {rateLevel}. Inputs flow into the plant, which releases {oxygen} and makes {glucose}. {limitingSummary}.`,
            },
            {
              light: Y(n, i.levels.lightIntensity),
              co2: Y(n, i.levels.carbonDioxide),
              water: Y(n, i.levels.water),
              rateLevel: o,
              oxygen: f,
              glucose: p,
              limitingSummary: ee,
            },
          ),
          h = n.formatMessage({
            id: `learningBlock.photosynthesis.visualization.sunlight`,
            defaultMessage: `Sunlight`,
          }),
          g = B,
          te = J(n, `water`),
          _ = me[a];
        if (t === `thumbnail`)
          return (0, k.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center`,
            role: `img`,
            "aria-label": m,
            children: (0, k.jsx)(Te, {
              limitingFactors: l,
              metrics: i,
              outputLevel: c,
              rateLevel: a,
            }),
          });
        let v = n.formatMessage({
          id: `learningBlock.photosynthesis.flowAnimationControls`,
          defaultMessage: `Photosynthesis flow animation controls`,
        });
        return (0, k.jsx)(`div`, {
          className: `learning-block-wide-safe-bottom w-full`,
          children: (0, k.jsx)(s, {
            durationSeconds: fe,
            timeStepSeconds: pe,
            ariaLabel: v,
            children: ({ progress: e }) =>
              (0, k.jsx)(`div`, {
                className: `flex w-full items-center justify-center`,
                children: (0, k.jsxs)(`div`, {
                  className: `text-token-text-primary relative w-full max-w-[320px] sm:max-w-[360px]`,
                  style: { aspectRatio: `${A} / ${j}` },
                  role: `img`,
                  "aria-label": m,
                  children: [
                    (0, k.jsxs)(`svg`, {
                      width: `100%`,
                      height: `100%`,
                      viewBox: `0 0 ${A} ${j}`,
                      "aria-hidden": `true`,
                      className: `h-full w-full`,
                      "data-photosynthesis-visualization": t,
                      children: [
                        (0, k.jsx)(Z, {
                          geometry: q.sunlight,
                          isLimiting: u && l.includes(`lightIntensity`),
                          level: i.levels.lightIntensity,
                          name: `sunlight`,
                        }),
                        (0, k.jsx)(Z, {
                          geometry: q.carbonDioxide,
                          isLimiting: u && l.includes(`carbonDioxide`),
                          level: i.levels.carbonDioxide,
                          name: `carbon-dioxide`,
                        }),
                        (0, k.jsx)(Z, {
                          geometry: q.water,
                          isLimiting: u && l.includes(`water`),
                          level: i.levels.water,
                          name: `water`,
                        }),
                        (0, k.jsx)(Z, {
                          geometry: q.oxygen,
                          isLimiting: !1,
                          level: c,
                          name: `oxygen`,
                        }),
                        (0, k.jsx)(X, {
                          color: N,
                          geometry: q.sunlight,
                          level: i.levels.lightIntensity,
                          name: `sunlight`,
                          progress: e,
                        }),
                        (0, k.jsx)(X, {
                          color: P,
                          geometry: q.carbonDioxide,
                          level: i.levels.carbonDioxide,
                          name: `carbon-dioxide`,
                          progress: e,
                        }),
                        (0, k.jsx)(X, {
                          color: I,
                          geometry: q.water,
                          level: i.levels.water,
                          name: `water`,
                          progress: e,
                        }),
                        (0, k.jsx)(X, {
                          color: P,
                          geometry: q.oxygen,
                          level: c,
                          name: `oxygen`,
                          progress: e,
                        }),
                        (0, k.jsx)(we, { progress: e, rateLevel: a }),
                        (0, k.jsx)(`path`, {
                          "data-photosynthesis-element": `sugar-made-connector`,
                          d: `M 237 205 C 244 205 249 208 254 211`,
                          fill: `none`,
                          stroke: L,
                          strokeLinecap: `round`,
                          strokeWidth: 2,
                          opacity: _,
                        }),
                        (0, k.jsxs)(`g`, {
                          "data-photosynthesis-element": `sunlight-icon`,
                          transform: `translate(53 60)`,
                          fill: N,
                          children: [
                            (0, k.jsx)(`circle`, { cx: 12, cy: 12, r: 4 }),
                            ge.map((e, t) => (0, k.jsx)(`path`, { d: e }, t)),
                          ],
                        }),
                        (0, k.jsx)(`g`, {
                          "data-photosynthesis-element": `carbon-dioxide-icon`,
                          children: [P, F, P].map((e, t) =>
                            (0, k.jsx)(
                              `circle`,
                              {
                                cx: 55 + t * 10,
                                cy: 168,
                                r: 4,
                                fill: e,
                                stroke: M,
                                strokeWidth: 2,
                              },
                              t,
                            ),
                          ),
                        }),
                        (0, k.jsx)(`path`, {
                          "data-photosynthesis-element": `water-icon`,
                          d: `M7 0C7 0 14 9.3 14 14C14 17.866 10.866 21 7 21C3.134 21 0 17.866 0 14C0 9.3 7 0 7 0Z`,
                          transform: `translate(58 253.5)`,
                          fill: I,
                          stroke: M,
                          strokeWidth: 2,
                          strokeLinejoin: `round`,
                        }),
                        (0, k.jsx)(`g`, {
                          "data-photosynthesis-element": `oxygen-icon`,
                          opacity: _,
                          children: [314, 324].map((e) =>
                            (0, k.jsx)(
                              `circle`,
                              {
                                cx: e,
                                cy: 100,
                                r: 4,
                                fill: P,
                                stroke: M,
                                strokeWidth: 2,
                              },
                              e,
                            ),
                          ),
                        }),
                        (0, k.jsx)(`path`, {
                          "data-photosynthesis-element": `sugar-icon`,
                          d: `M9 0L18 5V15L9 20L0 15V5L9 0Z`,
                          transform: `translate(254 202)`,
                          fill: L,
                          stroke: M,
                          strokeWidth: 2,
                          strokeLinejoin: `round`,
                          opacity: _,
                        }),
                      ],
                    }),
                    (0, k.jsx)($, {
                      isLimiting: u && l.includes(`lightIntensity`),
                      label: h,
                      left: `16.93%`,
                      top: `32.5%`,
                    }),
                    (0, k.jsx)($, {
                      isLimiting: u && l.includes(`carbonDioxide`),
                      label: g,
                      left: `16.93%`,
                      top: `60%`,
                    }),
                    (0, k.jsx)($, {
                      isLimiting: u && l.includes(`water`),
                      label: te,
                      left: `16.93%`,
                      top: `87%`,
                    }),
                    (0, k.jsx)($, { label: f, left: `83.07%`, top: `38.75%` }),
                    (0, k.jsx)($, { label: p, left: `74%`, top: `72%` }),
                  ],
                }),
              }),
          }),
        });
      }));
  }))();
}
De();
export {
  xe as PhotosynthesisCaption,
  Se as PhotosynthesisControls,
  Ee as PhotosynthesisVisualization,
};
//# sourceMappingURL=visualization-482ee73136d2.js.map
