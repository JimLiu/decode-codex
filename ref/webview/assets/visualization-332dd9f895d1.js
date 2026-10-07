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
import { i as f, o as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as ee } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as te,
  c as ne,
  d as h,
  f as g,
  i as _,
  l as re,
  m as v,
  n as y,
  o as ie,
  p as b,
  r as x,
  s as ae,
  t as S,
  u as oe,
} from "./model-72ba9b7b6395.js";
var C,
  w,
  se,
  ce,
  le,
  T,
  ue,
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
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  de,
  Y,
  X,
  Z,
  fe,
  Q,
  pe,
  me,
  he;
function $() {
  return ($ = e(() => {
    (f(),
      s(),
      (C = i()),
      n(),
      c(),
      m(),
      oe(),
      (w = a()),
      (se = 384),
      (ce = 300),
      (le = 224),
      (T = 192),
      (ue = 72),
      (E = 128),
      (D = 184),
      (O = 8),
      (k = 80),
      (A = 304),
      (j = 86),
      (M = 15),
      (N = 7),
      (P = { x: 16, y: 14, width: 352, height: 48 }),
      (F = 228),
      (I = 48),
      (L = { x: 26, y: 218, width: 332, height: 8 }),
      (R = 4),
      (z = `km²`),
      (B = 3),
      (V = `var(--learning-block-color-primary)`),
      (H = `color-mix(in srgb, var(--learning-block-color-secondary) 9%, var(--bg-primary))`),
      (U = `color-mix(in srgb, var(--learning-block-color-secondary) 16%, var(--bg-primary))`),
      (W = `var(--text-primary)`),
      (G = ({
        children: e,
        height: t,
        width: n,
        x: r,
        y: i,
        emphasized: a = !1,
        lang: o,
        dataAttribute: s,
      }) =>
        (0, w.jsx)(`foreignObject`, {
          x: r,
          y: i,
          width: n,
          height: t,
          style: { overflow: `visible` },
          "data-population-density-text-region": s,
          children: (0, w.jsx)(`div`, {
            lang: o,
            className: `flex h-full w-full items-center justify-center text-center`,
            style: {
              boxSizing: `border-box`,
              hyphens: `auto`,
              overflowWrap: `anywhere`,
              paddingInline: 2,
            },
            children: (0, w.jsx)(`div`, {
              className: a ? `text-xs font-semibold` : `text-xs`,
              children: e,
            }),
          }),
        })),
      (K = Array.from({ length: 49 }, (e, t) => {
        let n = Math.floor(t / 7),
          r = t % 7;
        return { row: n, column: r, order: (n * 29 + r * 17 + n * r * 7) % 53 };
      })),
      (q = K.filter((e) => e.row <= e.column)
        .map((e) =>
          e.row === e.column
            ? [e]
            : [e, K.find((t) => t.row === e.column && t.column === e.row)],
        )
        .sort((e, t) => {
          let n = e[0],
            r = t[0];
          return (
            Math.abs(n.row - 3) +
              Math.abs(n.column - 3) -
              (Math.abs(r.row - 3) + Math.abs(r.column - 3)) ||
            n.order - r.order
          );
        })),
      (J = (e, t, n) => Math.min(Math.max(e, t), n)),
      (de = (e) => {
        let t = J(e, 0, 1) * K.length,
          n = 0,
          r = [];
        for (let e of q) {
          let i = t - n;
          if (i <= 0) break;
          let a = J(i / e.length, 0, 1);
          (r.push(...e.map((e) => ({ ...e, visualWeight: a }))),
            (n += e.length));
        }
        return r.sort(
          (e, t) =>
            e.row + e.column - (t.row + t.column) || e.column - t.column,
        );
      }),
      (Y = (e, t, n) => t + (e - t) * n),
      (X = (e) => {
        let t = Number.parseFloat(e);
        return t > 0 ? Math.log10(t) : NaN;
      }),
      (Z = (e) => {
        let t = e >= _.min && e <= _.max ? g(e) : e;
        return Math.round(t).toString();
      }),
      (fe = (e) =>
        (e >= y.min && e <= y.max ? h(e) : e).toFixed(B).replace(/\.?0+$/, ``)),
      (Q = (e, t) => {
        switch (t) {
          case `sparseRural`:
            return e.formatMessage({
              id: `learningBlock.populationDensity.band.sparseRural`,
              defaultMessage: `Rural area`,
            });
          case `village`:
            return e.formatMessage({
              id: `learningBlock.populationDensity.band.village`,
              defaultMessage: `Village`,
            });
          case `town`:
            return e.formatMessage({
              id: `learningBlock.populationDensity.band.town`,
              defaultMessage: `Town`,
            });
          case `city`:
            return e.formatMessage({
              id: `learningBlock.populationDensity.band.city`,
              defaultMessage: `City`,
            });
          case `urbanCore`:
            return e.formatMessage({
              id: `learningBlock.populationDensity.band.urbanCore`,
              defaultMessage: `Urban core`,
            });
        }
      }),
      (pe = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = b(e),
          a = te(i),
          o = (e) => n.formatNumber(e, { maximumFractionDigits: +(e < 10) });
        return (0, w.jsx)(d, {
          children: (0, w.jsx)(l, {
            children: (0, w.jsx)(t, {
              id: `learningBlock.populationDensity.caption`,
              defaultMessage: `{population} ÷ {area} km² = {densityCount, plural, one {{density} person/km²} other {{density} people/km²}}.`,
              values: {
                densityCount: p(a, { maximumFractionDigits: +(a < 10) }),
                population: o(i.population),
                area: n.formatNumber(i.landAreaSquareKilometers, {
                  maximumFractionDigits: B,
                }),
                density: o(a),
              },
            }),
          }),
        });
      }),
      (me = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = b(e),
          a = n.formatNumber(i.population, { maximumFractionDigits: 0 }),
          s = n.formatNumber(i.landAreaSquareKilometers, {
            maximumFractionDigits: B,
          }),
          c = (e) => {
            t(
              (t) => b({ ...t, ...e }),
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, w.jsx)(u, {
          children: (0, w.jsx)(ee, {
            inputs: [
              {
                variable: n.formatMessage({
                  id: `learningBlock.populationDensity.control.population`,
                  defaultMessage: `Pop.`,
                }),
                variableFormat: `text`,
                unit: n.formatMessage({
                  id: `learningBlock.populationDensity.unit.people`,
                  defaultMessage: `people`,
                }),
                min: _.min,
                max: _.max,
                step: _.step,
                value: J(v(i.population), _.min, _.max),
                displayValue: i.population,
                formatValueForInput: Z,
                parseInputValue: X,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.populationDensity.control.populationAriaLabel`,
                  defaultMessage: `Population`,
                }),
                ariaValueText: n.formatMessage(
                  {
                    id: `learningBlock.populationDensity.control.populationAriaValue`,
                    defaultMessage: `{populationCount, plural, one {{population} person} other {{population} people}}`,
                  },
                  { populationCount: Math.round(i.population), population: a },
                ),
                onChange: (e) => c({ population: g(e) }),
              },
              {
                variable: n.formatMessage({
                  id: `learningBlock.populationDensity.control.landArea`,
                  defaultMessage: `Area`,
                }),
                variableFormat: `text`,
                unit: z,
                min: y.min,
                max: y.max,
                step: y.step,
                value: J(v(i.landAreaSquareKilometers), y.min, y.max),
                displayValue: i.landAreaSquareKilometers,
                formatValueForInput: fe,
                parseInputValue: Number.parseFloat,
                normalizeCommittedValue: (e) => J(e, x.min, x.max),
                ariaLabel: n.formatMessage({
                  id: `learningBlock.populationDensity.control.landAreaAriaLabel`,
                  defaultMessage: `Land area`,
                }),
                ariaValueText: n.formatMessage(
                  {
                    id: `learningBlock.populationDensity.control.landAreaAriaValue`,
                    defaultMessage: `{areaCount, plural, one {{area} square kilometer} other {{area} square kilometers}}`,
                  },
                  {
                    areaCount: p(i.landAreaSquareKilometers, {
                      maximumFractionDigits: B,
                    }),
                    area: s,
                  },
                ),
                onChange: (e, t) =>
                  c({ landAreaSquareKilometers: t === `input` ? e : h(e) }),
              },
            ],
          }),
        });
      }),
      (he = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, C.useDeferredValue)(e),
          a = b(i),
          o = te(a),
          s = ie(o),
          c = ne(a.population),
          l = ae(a.landAreaSquareKilometers),
          u = re(o),
          d = L.x + 5 + u * (L.width - 10),
          f = t === `thumbnail`,
          m = (0, C.useMemo)(() => de(c), [c]),
          ee = m.reduce((e, t) => e + t.visualWeight, 0),
          h = n.formatNumber(a.population, { maximumFractionDigits: 0 }),
          g = n.formatNumber(a.landAreaSquareKilometers, {
            maximumFractionDigits: B,
          }),
          _ = n.formatNumber(o, { maximumFractionDigits: +(o < 10) }),
          v = Q(n, s.key),
          y = n.formatMessage(
            {
              id: `learningBlock.populationDensity.unit.peoplePerArea`,
              defaultMessage: `people/{areaUnit}`,
            },
            { areaUnit: z },
          ),
          x = n.formatMessage(
            {
              id: `learningBlock.populationDensity.visualizationAriaLabel`,
              defaultMessage: `Population density visualization. {populationCount, plural, one {{population} person} other {{population} people}} across {areaCount, plural, one {{area} square kilometer} other {{area} square kilometers}} gives {densityCount, plural, one {{density} person per square kilometer} other {{density} people per square kilometer}}. More dots represent a larger population, a larger land plane represents more land area, and the spacing between dots shows density. Each dot is illustrative, not a fixed number of people. The closest illustrative example is {regionType}; region classifications vary.`,
            },
            {
              populationCount: Math.round(a.population),
              areaCount: p(a.landAreaSquareKilometers, {
                maximumFractionDigits: B,
              }),
              densityCount: p(o, { maximumFractionDigits: +(o < 10) }),
              population: h,
              area: g,
              density: _,
              regionType: v,
            },
          ),
          oe = Y(ue, E, l),
          K = Y(D, E, l),
          q = Y(k, T, l),
          J = Y(A, T, l),
          X = O * l;
        return (0, w.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center`,
          children: (0, w.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${se} ${f ? le : ce}`,
            role: `img`,
            "aria-label": x,
            className: `h-full w-full max-w-[384px]`,
            "data-population-density-visualization": f
              ? `thumbnail`
              : `standard`,
            "data-density-band": s.key,
            children: [
              (0, w.jsx)(`g`, {
                "data-population-density-layout": `summary`,
                children: (0, w.jsx)(G, {
                  ...P,
                  lang: n.locale,
                  dataAttribute: `summary`,
                  children: (0, w.jsxs)(`div`, {
                    className: `flex max-w-full flex-wrap items-baseline justify-center gap-x-1`,
                    children: [
                      (0, w.jsx)(`span`, {
                        className: `text-xs font-semibold`,
                        children: _,
                      }),
                      (0, w.jsx)(`span`, { className: `text-xs`, children: y }),
                    ],
                  }),
                }),
              }),
              (0, w.jsxs)(`g`, {
                "data-population-density-layout": `sample`,
                "data-population-density-dot-count": m.length,
                "data-population-density-dot-weight": ee,
                "data-population-density-land-area-scale": l,
                children: [
                  (0, w.jsx)(`polygon`, {
                    points: `${q},${E} ${T},${K} ${J},${E} ${J},${E + X} ${T},${K + X} ${q},${E + X}`,
                    fill: U,
                  }),
                  (0, w.jsx)(`polygon`, {
                    points: `${T},${oe} ${J},${E} ${T},${K} ${q},${E}`,
                    fill: H,
                  }),
                  m.map((e) => {
                    let t = T + (e.column - e.row) * M,
                      n = j + (e.row + e.column) * N,
                      r = Y(t, T, l),
                      i = Y(n, E, l);
                    return (0, w.jsx)(
                      `circle`,
                      {
                        "data-population-density-dot": !0,
                        cx: r,
                        cy: i,
                        r: R,
                        fill: V,
                        opacity: 0.9 * e.visualWeight,
                      },
                      `${e.row}-${e.column}`,
                    );
                  }),
                ],
              }),
              f
                ? null
                : (0, w.jsxs)(`g`, {
                    "data-population-density-layout": `reference`,
                    "data-population-density-reference-scale": !0,
                    children: [
                      S.map((e, t) => {
                        let r = L.width / S.length,
                          i = Q(n, e.key);
                        return (0, w.jsxs)(
                          `g`,
                          {
                            children: [
                              (0, w.jsx)(`rect`, {
                                x: L.x + r * t,
                                y: L.y,
                                width: r,
                                height: L.height,
                                fill: V,
                                opacity: 0.12 + t * 0.13,
                              }),
                              (0, w.jsx)(G, {
                                x: L.x + r * t,
                                y: F,
                                width: r,
                                height: I,
                                lang: n.locale,
                                dataAttribute: `reference-label-${e.key}`,
                                children: i,
                              }),
                            ],
                          },
                          e.key,
                        );
                      }),
                      (0, w.jsx)(`circle`, {
                        "data-population-density-reference-marker": !0,
                        cx: d,
                        cy: L.y + L.height / 2,
                        r: 3,
                        fill: W,
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  pe as PopulationDensityCaption,
  me as PopulationDensityControls,
  he as PopulationDensityVisualization,
};
//# sourceMappingURL=visualization-332dd9f895d1.js.map
