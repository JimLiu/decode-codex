import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { r as l, t as u } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as d,
  i as f,
  n as p,
  o as m,
  r as h,
  s as g,
} from "./model-24e333a9c181.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (o(),
      n(),
      s(),
      l(),
      d(),
      (_ = i()),
      (v = { x: 146, y: 108 }),
      (y = 8.5),
      (b = 6.5),
      (x = 58),
      (S = 84),
      (C = { x: 50, y: 48 }),
      (w = 20),
      (T = 34),
      (E = 503),
      (D = `var(--red-500)`),
      (O = `var(--text-tertiary)`),
      (k = `var(--blue-400)`),
      (A = [
        [0, 0],
        [-18, 0],
        [18, 0],
        [0, -18],
        [0, 18],
        [-18, -18],
        [18, -18],
        [-18, 18],
        [18, 18],
        [-36, 0],
        [36, 0],
        [0, -36],
        [0, 36],
        [-36, -18],
        [36, -18],
        [-36, 18],
        [36, 18],
        [-18, -36],
        [18, -36],
        [-18, 36],
        [18, 36],
        [36, 36],
      ]),
      (j = (e, t) => t.formatNumber(Math.round(e))),
      (M = ({ center: e, count: t, index: n, radius: r }) => {
        let i = -Math.PI / 2 + (n / Math.max(1, t)) * Math.PI * 2;
        return { x: e.x + Math.cos(i) * r, y: e.y + Math.sin(i) * r };
      }),
      (N = (e, t) => {
        let n = e.protons,
          r = e.neutrons,
          i = [];
        for (let [e, a] of A) {
          if (n === 0 && r === 0) break;
          let o =
            (i.length % 2 == 0 && n > 0) || r === 0 ? `proton` : `neutron`;
          (o === `proton` ? --n : --r,
            i.push({ kind: o, x: t.x + e, y: t.y + a }));
        }
        return i;
      }),
      (P = (e, t) =>
        e === `neutral`
          ? t.formatMessage({
              id: `learningBlock.atomicComposition.charge.neutral`,
              defaultMessage: `neutral`,
            })
          : e === `positive`
            ? t.formatMessage({
                id: `learningBlock.atomicComposition.charge.positive`,
                defaultMessage: `positive`,
              })
            : t.formatMessage({
                id: `learningBlock.atomicComposition.charge.negative`,
                defaultMessage: `negative`,
              })),
      (F = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.atomicComposition.element.hydrogen`,
              defaultMessage: `Hydrogen`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.atomicComposition.element.helium`,
              defaultMessage: `Helium`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.atomicComposition.element.lithium`,
              defaultMessage: `Lithium`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.atomicComposition.element.beryllium`,
              defaultMessage: `Beryllium`,
            });
          case 5:
            return e.formatMessage({
              id: `learningBlock.atomicComposition.element.boron`,
              defaultMessage: `Boron`,
            });
          case 6:
            return e.formatMessage({
              id: `learningBlock.atomicComposition.element.carbon`,
              defaultMessage: `Carbon`,
            });
          case 7:
            return e.formatMessage({
              id: `learningBlock.atomicComposition.element.nitrogen`,
              defaultMessage: `Nitrogen`,
            });
          case 8:
            return e.formatMessage({
              id: `learningBlock.atomicComposition.element.oxygen`,
              defaultMessage: `Oxygen`,
            });
          case 9:
            return e.formatMessage({
              id: `learningBlock.atomicComposition.element.fluorine`,
              defaultMessage: `Fluorine`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.atomicComposition.element.neon`,
              defaultMessage: `Neon`,
            });
        }
      }),
      (I = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = m(e),
          s = i.formatMessage({
            id: `learningBlock.atomicComposition.control.protons`,
            defaultMessage: `Protons`,
          }),
          l = i.formatMessage({
            id: `learningBlock.atomicComposition.control.neutrons`,
            defaultMessage: `Neutrons`,
          }),
          d = i.formatMessage({
            id: `learningBlock.atomicComposition.control.electrons`,
            defaultMessage: `Electrons`,
          }),
          f = (e, t) => {
            n(g(o, e, t), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, _.jsx)(c, {
          screenReaderContent: (0, _.jsx)(t, {
            id: `learningBlock.atomicComposition.controlsDescription`,
            defaultMessage: `Change proton count to change element identity, neutron count to change mass number, and electron count to change net charge.`,
          }),
          children: (0, _.jsx)(u, {
            inputs: [
              {
                variable: s,
                variableFormat: `text`,
                min: p.protons.min,
                max: p.protons.max,
                step: p.protons.step,
                value: o.protons,
                formatValueForInput: (e) => j(e, i),
                onChange: (e) => f(`protons`, e),
              },
              {
                variable: l,
                variableFormat: `text`,
                min: p.neutrons.min,
                max: p.neutrons.max,
                step: p.neutrons.step,
                value: o.neutrons,
                formatValueForInput: (e) => j(e, i),
                onChange: (e) => f(`neutrons`, e),
              },
              {
                variable: d,
                variableFormat: `text`,
                min: p.electrons.min,
                max: p.electrons.max,
                step: p.electrons.step,
                value: o.electrons,
                formatValueForInput: (e) => j(e, i),
                onChange: (e) => f(`electrons`, e),
              },
            ],
          }),
        });
      }),
      (L = ({ x: e, y: t, color: n, mark: r, label: i }) =>
        (0, _.jsxs)(`g`, {
          "aria-hidden": `true`,
          children: [
            (0, _.jsx)(`circle`, { cx: e, cy: t, r: 7, fill: n }),
            (0, _.jsx)(`text`, {
              x: e,
              y: t + 4,
              fill: `var(--text-inverted-static)`,
              fontWeight: 700,
              textAnchor: `middle`,
              className: `text-sm`,
              children: r,
            }),
            (0, _.jsx)(`text`, {
              x: e + 12,
              y: t + 4,
              fill: `var(--text-secondary)`,
              className: `text-sm`,
              children: i,
            }),
          ],
        })),
      (R = ({ values: e, ariaLabel: t }) => {
        let n = N(e, C),
          [r, i] = f(e.electrons),
          a = [
            { count: r, radius: w },
            { count: i, radius: T },
          ];
        return (0, _.jsx)(`div`, {
          role: `img`,
          "aria-label": t,
          className: `flex h-full w-full items-center justify-center p-1`,
          children: (0, _.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `h-full w-full`,
            viewBox: `0 0 100 100`,
            children: [
              (0, _.jsx)(`circle`, {
                cx: C.x,
                cy: C.y,
                r: w,
                fill: `none`,
                stroke: `var(--border-heavy)`,
                strokeOpacity: 0.22,
                strokeWidth: 1,
              }),
              (0, _.jsx)(`circle`, {
                cx: C.x,
                cy: C.y,
                r: T,
                fill: `none`,
                stroke: `var(--border-heavy)`,
                strokeOpacity: 0.22,
                strokeWidth: 1,
              }),
              n.map((e, t) =>
                (0, _.jsx)(
                  `circle`,
                  {
                    cx: 50 + (e.x - C.x) * 0.34,
                    cy: 48 + (e.y - C.y) * 0.34,
                    r: 3.2,
                    fill: e.kind === `proton` ? D : O,
                  },
                  `${e.kind}-${t}`,
                ),
              ),
              a.flatMap((e, t) =>
                Array.from({ length: e.count }, (n, r) => {
                  let i = M({
                    center: C,
                    count: e.count,
                    index: r,
                    radius: e.radius,
                  });
                  return (0, _.jsx)(
                    `circle`,
                    { cx: i.x, cy: i.y, r: 2, fill: k },
                    `electron-` + t + `-` + r,
                  );
                }),
              ),
            ],
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = h(e),
          a = N(i.values, v),
          [o, s] = f(i.values.electrons),
          c = [
            { count: o, radius: x },
            { count: s, radius: S },
          ],
          l = P(i.chargeKind, n),
          u = F(n, i.element.atomicNumber),
          d = n.formatNumber(i.netCharge, { signDisplay: `exceptZero` }),
          p = n.formatMessage(
            {
              id: `learningBlock.atomicComposition.visualizationSummary`,
              defaultMessage: `{elementName} ({elementSymbol}) has {protons, plural, one {# proton} other {# protons}}, {neutrons, plural, one {# neutron} other {# neutrons}}, and {electrons, plural, one {# electron} other {# electrons}}. Mass number {massNumber}. Net charge {chargeValue}, {chargeDescriptor}. Electron dots are arranged schematically on two shells around the nucleus.`,
            },
            {
              elementName: u,
              elementSymbol: i.element.symbol,
              protons: i.values.protons,
              neutrons: i.values.neutrons,
              electrons: i.values.electrons,
              massNumber: i.massNumber,
              chargeValue: d,
              chargeDescriptor: l,
            },
          );
        if (t === `thumbnail`)
          return (0, _.jsx)(R, { values: i.values, ariaLabel: p });
        let m = [
          {
            label: n.formatMessage({
              id: `learningBlock.atomicComposition.elementLabel`,
              defaultMessage: `Element`,
            }),
            value: i.element.symbol,
            extra: u,
          },
          {
            label: n.formatMessage({
              id: `learningBlock.atomicComposition.massNumberLabel`,
              defaultMessage: `Mass number`,
            }),
            value: n.formatNumber(i.massNumber),
            extra: ``,
          },
          {
            label: n.formatMessage({
              id: `learningBlock.atomicComposition.netChargeLabel`,
              defaultMessage: `Net charge`,
            }),
            value: d,
            extra: l,
          },
        ];
        return (0, _.jsx)(`div`, {
          className: `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center p-2`,
          children: (0, _.jsxs)(`svg`, {
            role: `img`,
            "aria-label": p,
            className: `h-full w-full max-w-[520px]`,
            viewBox: `0 0 520 232`,
            children: [
              (0, _.jsx)(`circle`, {
                cx: v.x,
                cy: v.y,
                r: x,
                fill: `none`,
                stroke: `var(--border-heavy)`,
                strokeOpacity: 0.2,
                strokeWidth: 1.2,
              }),
              (0, _.jsx)(`circle`, {
                cx: v.x,
                cy: v.y,
                r: S,
                fill: `none`,
                stroke: `var(--border-heavy)`,
                strokeOpacity: 0.2,
                strokeWidth: 1.2,
              }),
              (0, _.jsx)(`circle`, {
                cx: v.x,
                cy: v.y,
                r: 46,
                fill: `color-mix(in srgb, var(--text-tertiary) 8%, transparent)`,
              }),
              a.map((e, t) =>
                (0, _.jsxs)(
                  `g`,
                  {
                    "aria-hidden": `true`,
                    children: [
                      (0, _.jsx)(`circle`, {
                        cx: e.x,
                        cy: e.y,
                        r: y,
                        fill: e.kind === `proton` ? D : O,
                        stroke: `var(--text-inverted-static)`,
                        strokeOpacity: 0.92,
                        strokeWidth: 1.4,
                      }),
                      (0, _.jsx)(`text`, {
                        x: e.x,
                        y: e.y + 3.2,
                        fill: `var(--text-inverted-static)`,
                        fontWeight: 700,
                        textAnchor: `middle`,
                        className: `text-sm`,
                        children: e.kind === `proton` ? `+` : `n`,
                      }),
                    ],
                  },
                  `${e.kind}-${t}`,
                ),
              ),
              c.flatMap((e, t) =>
                Array.from({ length: e.count }, (n, r) => {
                  let i = M({
                    center: v,
                    count: e.count,
                    index: r,
                    radius: e.radius,
                  });
                  return (0, _.jsxs)(
                    `g`,
                    {
                      "aria-hidden": `true`,
                      children: [
                        (0, _.jsx)(`circle`, {
                          cx: i.x,
                          cy: i.y,
                          r: b,
                          fill: k,
                        }),
                        (0, _.jsx)(`text`, {
                          x: i.x,
                          y: i.y + 2.8,
                          fill: `var(--text-inverted-static)`,
                          fontWeight: 700,
                          textAnchor: `middle`,
                          className: `text-xs`,
                          children: `-`,
                        }),
                      ],
                    },
                    `electron-` + t + `-` + r,
                  );
                }),
              ),
              (0, _.jsx)(L, {
                x: 42,
                y: 211,
                color: D,
                mark: `+`,
                label: n.formatMessage({
                  id: `learningBlock.atomicComposition.protonLegend`,
                  defaultMessage: `proton`,
                }),
              }),
              (0, _.jsx)(L, {
                x: 123,
                y: 211,
                color: O,
                mark: `n`,
                label: n.formatMessage({
                  id: `learningBlock.atomicComposition.neutronLegend`,
                  defaultMessage: `neutron`,
                }),
              }),
              (0, _.jsx)(L, {
                x: 214,
                y: 211,
                color: k,
                mark: `-`,
                label: n.formatMessage({
                  id: `learningBlock.atomicComposition.electronLegend`,
                  defaultMessage: `electron`,
                }),
              }),
              m.map((e, t) => {
                let n = 62 + t * 54,
                  r = t < m.length - 1;
                return (0, _.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, _.jsx)(`text`, {
                        x: 306,
                        y: n,
                        fill: `var(--text-secondary)`,
                        fontWeight: 600,
                        className: `text-xs`,
                        children: e.label,
                      }),
                      (0, _.jsx)(`line`, {
                        x1: 395,
                        x2: 411,
                        y1: n - 3,
                        y2: n - 3,
                        stroke: `var(--border-heavy)`,
                        strokeOpacity: 0.3,
                        strokeWidth: 1.2,
                      }),
                      (0, _.jsx)(`circle`, {
                        cx: 413,
                        cy: n - 3,
                        r: 2.1,
                        fill: `var(--border-heavy)`,
                        fillOpacity: 0.35,
                      }),
                      (0, _.jsx)(`text`, {
                        x: 426,
                        y: n + 4,
                        fill: `var(--text-primary)`,
                        fontWeight: 650,
                        className: `text-xl`,
                        children: e.value,
                      }),
                      e.extra
                        ? (0, _.jsx)(`text`, {
                            x: E,
                            y: n + 4,
                            textAnchor: `end`,
                            fill: `var(--text-secondary)`,
                            fontWeight: 500,
                            className: `text-xs`,
                            children: e.extra,
                          })
                        : null,
                      r
                        ? (0, _.jsx)(`line`, {
                            x1: 306,
                            x2: 503,
                            y1: n + 22,
                            y2: n + 22,
                            stroke: `var(--border-heavy)`,
                            strokeOpacity: 0.2,
                            strokeWidth: 1,
                          })
                        : null,
                    ],
                  },
                  e.label,
                );
              }),
            ],
          }),
        });
      }));
  }))();
}
B();
export { I as AtomicCompositionControls, z as AtomicCompositionVisualization };
//# sourceMappingURL=visualization-52bfb3b3f08b.js.map
