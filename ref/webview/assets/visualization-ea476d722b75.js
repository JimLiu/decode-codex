import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
var v, y, b, x;
function S() {
  return (S = e(() => {
    ((v = (e) => (Number.isFinite(e) ? Math.min(90, Math.max(-90, e)) : 15)),
      (y = (e) => e === 0 || e === 1 || e === 2),
      (b = (e) => e === 0 || e === 1),
      (x = (e) => {
        let t = v(e.focus_latitude),
          n = Math.abs(t),
          r = n < 30 ? 0 : n < 60 ? 1 : 2,
          i = y(e.cell) ? e.cell : r,
          a = b(e.hemisphere) ? e.hemisphere : t >= 0 ? 0 : 1,
          o = a === 0 ? 1 : -1,
          s = i === 2 ? 90 : 30,
          c = i === 0 ? 0 : 60,
          l =
            i === 0
              ? a === 0
                ? `northeast trades`
                : `southeast trades`
              : i === 1
                ? `westerlies`
                : `polar easterlies`,
          u = i === 1 ? (a === 0 ? `↗` : `↘`) : a === 0 ? `↙` : `↖`;
        return {
          cell: i,
          hemisphere: a,
          focusLatitude: t,
          sourceLatitude: s * o,
          destinationLatitude: c === 0 ? 0 : c * o,
          cellName: i === 0 ? `Hadley` : i === 1 ? `Ferrel` : `Polar`,
          windName: l,
          meridionalDirection: i === 1 ? `poleward` : `equatorward`,
          coriolisDirection: a === 0 ? `right` : `left`,
          compassArrow: u,
        };
      }));
  }))();
}
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (a(),
      t(),
      o(),
      u(),
      f(),
      g(),
      m(),
      S(),
      (C = r()),
      (w = `var(--learning-block-accent)`),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-color-secondary)`),
      (D = d([
        { value: 0, label: `Hadley` },
        { value: 1, label: `Ferrel` },
        { value: 2, label: `Polar` },
      ])),
      (O = d([
        { value: 0, label: `Northern` },
        { value: 1, label: `Southern` },
      ])),
      (k = [42, 148, 254, 360, 466, 572, 678]),
      (A = [-90, -60, -30, 0, 30, 60, 90]),
      (j = [
        {
          cell: 2,
          hemisphere: 1,
          left: 42,
          right: 148,
          source: 42,
          destination: 148,
        },
        {
          cell: 1,
          hemisphere: 1,
          left: 148,
          right: 254,
          source: 254,
          destination: 148,
        },
        {
          cell: 0,
          hemisphere: 1,
          left: 254,
          right: 360,
          source: 254,
          destination: 360,
        },
        {
          cell: 0,
          hemisphere: 0,
          left: 360,
          right: 466,
          source: 466,
          destination: 360,
        },
        {
          cell: 1,
          hemisphere: 0,
          left: 466,
          right: 572,
          source: 466,
          destination: 572,
        },
        {
          cell: 2,
          hemisphere: 0,
          left: 572,
          right: 678,
          source: 678,
          destination: 572,
        },
      ]),
      (M = (e, t) =>
        t === 0
          ? e.formatMessage({
              id: `learningBlock.globalAtmosphericCirculation.label.hadley`,
              defaultMessage: `Hadley`,
            })
          : t === 1
            ? e.formatMessage({
                id: `learningBlock.globalAtmosphericCirculation.label.ferrel`,
                defaultMessage: `Ferrel`,
              })
            : e.formatMessage({
                id: `learningBlock.globalAtmosphericCirculation.label.polar`,
                defaultMessage: `Polar`,
              })),
      (N = (e, t) =>
        t === 0
          ? e.formatMessage({
              id: `learningBlock.globalAtmosphericCirculation.hemisphere.north`,
              defaultMessage: `Northern Hemisphere`,
            })
          : e.formatMessage({
              id: `learningBlock.globalAtmosphericCirculation.hemisphere.south`,
              defaultMessage: `Southern Hemisphere`,
            })),
      (P = (e, t) =>
        t.cell === 0 && t.hemisphere === 0
          ? e.formatMessage({
              id: `learningBlock.globalAtmosphericCirculation.wind.northeastTrades`,
              defaultMessage: `Northeast trades`,
            })
          : t.cell === 0
            ? e.formatMessage({
                id: `learningBlock.globalAtmosphericCirculation.wind.southeastTrades`,
                defaultMessage: `Southeast trades`,
              })
            : t.cell === 1
              ? e.formatMessage({
                  id: `learningBlock.globalAtmosphericCirculation.wind.westerlies`,
                  defaultMessage: `Westerlies`,
                })
              : e.formatMessage({
                  id: `learningBlock.globalAtmosphericCirculation.wind.polarEasterlies`,
                  defaultMessage: `Polar easterlies`,
                })),
      (F = (e, t) =>
        t.meridionalDirection === `equatorward`
          ? e.formatMessage({
              id: `learningBlock.globalAtmosphericCirculation.direction.equatorward`,
              defaultMessage: `equatorward`,
            })
          : e.formatMessage({
              id: `learningBlock.globalAtmosphericCirculation.direction.poleward`,
              defaultMessage: `poleward`,
            })),
      (I = (e, t) =>
        t.coriolisDirection === `right`
          ? e.formatMessage({
              id: `learningBlock.globalAtmosphericCirculation.direction.right`,
              defaultMessage: `right`,
            })
          : e.formatMessage({
              id: `learningBlock.globalAtmosphericCirculation.direction.left`,
              defaultMessage: `left`,
            })),
      (L = (e, t) => {
        let n = e.formatNumber(Math.abs(t), { maximumFractionDigits: 1 });
        return t > 0
          ? e.formatMessage(
              {
                id: `learningBlock.globalAtmosphericCirculation.latitude.north`,
                defaultMessage: `{value}°N`,
              },
              { value: n },
            )
          : t < 0
            ? e.formatMessage(
                {
                  id: `learningBlock.globalAtmosphericCirculation.latitude.south`,
                  defaultMessage: `{value}°S`,
                },
                { value: n },
              )
            : e.formatMessage(
                {
                  id: `learningBlock.globalAtmosphericCirculation.latitude.equator`,
                  defaultMessage: `{value}°`,
                },
                { value: n },
              );
      }),
      (R = (e, t) => {
        let n = e.formatNumber(t.cell * 30),
          r = e.formatNumber((t.cell + 1) * 30);
        return t.hemisphere === 0
          ? e.formatMessage(
              {
                id: `learningBlock.globalAtmosphericCirculation.range.north`,
                defaultMessage: `≈{low}–{high}°N`,
              },
              { low: n, high: r },
            )
          : e.formatMessage(
              {
                id: `learningBlock.globalAtmosphericCirculation.range.south`,
                defaultMessage: `≈{low}–{high}°S`,
              },
              { low: n, high: r },
            );
      }),
      (z = ({ path: e, from: t, to: n, active: r }) =>
        (0, C.jsx)(_, {
          path: e,
          endTangent: { from: t, to: n },
          color: r ? w : E,
          opacity: r ? 1 : 0.58,
          strokeWidth: r ? 4.2 : 2.6,
          arrowHeadLength: r ? 10 : 7.5,
          arrowHeadHalfWidth: r ? 5 : 3.8,
          variant: `roundedArrowAccent`,
        })),
      (B = (e) =>
        e === `↙`
          ? { x: 12, y: 38 }
          : e === `↖`
            ? { x: 12, y: 8 }
            : e === `↗`
              ? { x: 56, y: 8 }
              : { x: 56, y: 38 }),
      (V = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = x(e),
          a = t === `thumbnail`,
          o = M(r, i.cell),
          s = N(r, i.hemisphere),
          c = P(r, i),
          l = F(r, i),
          u = I(r, i),
          d = L(r, i.sourceLatitude),
          f = L(r, i.destinationLatitude),
          p = r.formatMessage(
            {
              id: `learningBlock.globalAtmosphericCirculation.visualizationAria`,
              defaultMessage: `Idealized global atmospheric circulation cross-section. Hadley cells span the equator to about 30 degrees, Ferrel cells about 30 to 60 degrees, and Polar cells about 60 degrees to the poles in both hemispheres. Air rises at equatorial and subpolar lows and sinks at subtropical and polar highs; the belts shift seasonally. The highlighted {hemisphere} {cell} cell has {wind} flowing {direction} from the {source} high toward the {destination} low and deflected to the {deflection} by Coriolis.`,
            },
            {
              hemisphere: s,
              cell: o,
              wind: c,
              direction: l,
              source: d,
              destination: f,
              deflection: u,
            },
          ),
          m = i.destinationLatitude > i.sourceLatitude,
          g = B(i.compassArrow);
        return (0, C.jsx)(`div`, {
          className: `text-token-text-primary mx-auto w-full max-w-[760px]`,
          "data-learning-block-time-loop": a ? void 0 : ``,
          role: `img`,
          "aria-label": p,
          children: (0, C.jsxs)(`div`, {
            className: a
              ? `relative h-[120px] w-full`
              : `flex h-[276px] w-full flex-col px-6 pb-4`,
            children: [
              !a &&
                (0, C.jsx)(`div`, {
                  className: `flex min-h-5 items-baseline text-xs`,
                  children: (0, C.jsx)(`span`, {
                    className: `font-semibold`,
                    style: { color: w },
                    children: r.formatMessage(
                      {
                        id: `learningBlock.globalAtmosphericCirculation.selectedCell`,
                        defaultMessage: `{cell} · {range}`,
                      },
                      { cell: o, range: R(r, i) },
                    ),
                  }),
                }),
              (0, C.jsxs)(`div`, {
                className: a
                  ? `relative h-full w-full`
                  : `relative h-40 w-full shrink-0`,
                children: [
                  (0, C.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `h-full w-full`,
                    preserveAspectRatio: `none`,
                    viewBox: `0 0 720 190`,
                    children: [
                      (0, C.jsx)(`path`, {
                        d: `M42 116 Q360 134 678 116 L678 133 Q360 151 42 133 Z`,
                        fill: E,
                        opacity: `0.1`,
                      }),
                      (0, C.jsx)(`path`, {
                        d: `M42 116 Q360 134 678 116`,
                        fill: `none`,
                        stroke: E,
                        strokeWidth: `2`,
                        opacity: `0.8`,
                      }),
                      k.map((e, t) =>
                        (0, C.jsx)(
                          h,
                          {
                            from: { x: e, y: 24 },
                            to: { x: e, y: 136 },
                            variant: `guideDashed`,
                            color: t === 3 ? w : void 0,
                            opacity: t === 3 ? 0.55 : 0.3,
                          },
                          e,
                        ),
                      ),
                      j.map((e) => {
                        let t =
                            e.cell === i.cell && e.hemisphere === i.hemisphere,
                          n = e.cell === 0 ? 28 : e.cell === 1 ? 46 : 64,
                          r =
                            e.source < e.destination
                              ? e.source + 10
                              : e.source - 10,
                          a =
                            e.destination < e.source
                              ? e.destination + 10
                              : e.destination - 10;
                        return (0, C.jsxs)(
                          `g`,
                          {
                            children: [
                              (0, C.jsx)(z, {
                                path: `M${r} 108 L${a} 108`,
                                from: { x: r, y: 108 },
                                to: { x: a, y: 108 },
                                active: t,
                              }),
                              (0, C.jsx)(z, {
                                path: `M${e.destination} 101 Q${e.destination} ${n + 34} ${e.destination + (e.source > e.destination ? 10 : -10)} ${n + 12}`,
                                from: { x: e.destination, y: n + 25 },
                                to: {
                                  x:
                                    e.destination +
                                    (e.source > e.destination ? 10 : -10),
                                  y: n + 12,
                                },
                                active: t,
                              }),
                              (0, C.jsx)(z, {
                                path: `M${e.destination + (e.source > e.destination ? 17 : -17)} ${n + 8} Q${(e.left + e.right) / 2} ${n - 5} ${e.source + (e.destination > e.source ? 17 : -17)} ${n + 8}`,
                                from: {
                                  x:
                                    e.source +
                                    (e.destination > e.source ? 28 : -28),
                                  y: n + 5,
                                },
                                to: {
                                  x:
                                    e.source +
                                    (e.destination > e.source ? 17 : -17),
                                  y: n + 8,
                                },
                                active: t,
                              }),
                              (0, C.jsx)(z, {
                                path: `M${e.source + (e.destination > e.source ? 10 : -10)} ${n + 14} Q${e.source} ${n + 40} ${e.source} 101`,
                                from: { x: e.source, y: 85 },
                                to: { x: e.source, y: 101 },
                                active: t,
                              }),
                            ],
                          },
                          `${e.cell}-${e.hemisphere}`,
                        );
                      }),
                    ],
                  }),
                  !a &&
                    (0, C.jsx)(`div`, {
                      className: `pointer-events-none absolute inset-x-0 bottom-0 text-xs`,
                      children: A.map((e, t) => {
                        let n = Math.abs(e) % 60 == 0,
                          i =
                            e === 0
                              ? r.formatMessage({
                                  id: `learningBlock.globalAtmosphericCirculation.pressure.itcz`,
                                  defaultMessage: `L · ITCZ`,
                                })
                              : n
                                ? r.formatMessage({
                                    id: `learningBlock.globalAtmosphericCirculation.pressure.low`,
                                    defaultMessage: `L ↑`,
                                  })
                                : r.formatMessage({
                                    id: `learningBlock.globalAtmosphericCirculation.pressure.high`,
                                    defaultMessage: `H ↓`,
                                  });
                        return (0, C.jsxs)(
                          `div`,
                          {
                            className: `absolute bottom-0 -translate-x-1/2 text-center font-semibold`,
                            style: { left: `${(k[t] / 720) * 100}%` },
                            children: [
                              (0, C.jsx)(`div`, {
                                style: { color: n ? T : E },
                                children: i,
                              }),
                              (0, C.jsx)(`div`, {
                                className: `text-token-text-secondary whitespace-nowrap`,
                                children: L(r, e),
                              }),
                            ],
                          },
                          e,
                        );
                      }),
                    }),
                ],
              }),
              !a &&
                (0, C.jsxs)(`div`, {
                  className: `mt-1 grid min-h-[46px] items-center gap-x-2 text-xs`,
                  style: { gridTemplateColumns: `68px minmax(0, 1fr)` },
                  children: [
                    (0, C.jsxs)(`svg`, {
                      "aria-hidden": `true`,
                      className: `h-[44px] w-[68px]`,
                      viewBox: `0 0 68 46`,
                      children: [
                        (0, C.jsx)(h, {
                          from: { x: 34, y: 23 },
                          to: { x: 34, y: m ? 6 : 40 },
                          variant: `roundedArrowAccent`,
                          color: E,
                          opacity: 0.9,
                          strokeWidth: 2.2,
                          arrowHeadLength: 5,
                          arrowHeadHalfWidth: 3,
                        }),
                        (0, C.jsx)(h, {
                          from: { x: 34, y: 23 },
                          to: g,
                          variant: `roundedArrowAccent`,
                          color: w,
                          strokeWidth: 3,
                          arrowHeadLength: 6,
                          arrowHeadHalfWidth: 3.5,
                        }),
                      ],
                    }),
                    (0, C.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, C.jsx)(`div`, {
                          className: `font-semibold`,
                          style: { color: w },
                          children: r.formatMessage(
                            {
                              id: `learningBlock.globalAtmosphericCirculation.selectedWind`,
                              defaultMessage: `{wind} {arrow}`,
                            },
                            { wind: c, arrow: i.compassArrow },
                          ),
                        }),
                        (0, C.jsx)(`div`, {
                          className: `text-token-text-secondary`,
                          children: r.formatMessage(
                            {
                              id: `learningBlock.globalAtmosphericCirculation.surfaceFlow`,
                              defaultMessage: `{source} H → {destination} L · {direction} · turns {deflection}`,
                            },
                            {
                              source: d,
                              destination: f,
                              direction: l,
                              deflection: u,
                            },
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
            ],
          }),
        });
      }),
      (H = ({ values: e, setValues: t }) => {
        let r = n(),
          a = x(e),
          o = D.map((e) => ({ ...e, label: M(r, e.value) })),
          s = O.map((e) => ({
            ...e,
            label:
              e.value === 0
                ? r.formatMessage({
                    id: `learningBlock.globalAtmosphericCirculation.control.hemisphere.northern`,
                    defaultMessage: `Northern`,
                  })
                : r.formatMessage({
                    id: `learningBlock.globalAtmosphericCirculation.control.hemisphere.southern`,
                    defaultMessage: `Southern`,
                  }),
          }));
        return (0, C.jsx)(c, {
          children: (0, C.jsx)(p, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                value: a.cell,
                options: o,
                variable: r.formatMessage({
                  id: `learningBlock.globalAtmosphericCirculation.control.cell`,
                  defaultMessage: `Cell`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.globalAtmosphericCirculation.control.cellAria`,
                  defaultMessage: `Circulation cell`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, cell: Math.round(e) }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: a.hemisphere,
                options: s,
                variable: r.formatMessage({
                  id: `learningBlock.globalAtmosphericCirculation.control.hemisphere`,
                  defaultMessage: `Hemi.`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.globalAtmosphericCirculation.control.hemisphereAria`,
                  defaultMessage: `Hemisphere`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, hemisphere: Math.round(e) }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (U = ({ values: e }) => {
        let t = n(),
          r = x(e),
          i = L(t, r.sourceLatitude),
          a = L(t, r.destinationLatitude);
        return (0, C.jsx)(l, {
          reserveLines: 2,
          children: (0, C.jsx)(s, {
            content: t.formatMessage(
              {
                id: `learningBlock.globalAtmosphericCirculation.caption`,
                defaultMessage: `{source} sinking high → drier · {destination} rising low → wetter`,
              },
              { source: i, destination: a },
            ),
          }),
        });
      }));
  }))();
}
W();
export { U as Caption, H as Controls, V as Visualization };
//# sourceMappingURL=visualization-ea476d722b75.js.map
