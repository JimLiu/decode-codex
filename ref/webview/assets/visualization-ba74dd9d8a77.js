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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
var p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    ((p = { min: 0, max: 100, step: 1, defaultValue: 40 }),
      (m = {
        centerX: 180,
        myosinLeftX: 102,
        myosinRightX: 258,
        relaxedLeftZLineX: 36,
        contractedLeftZLineX: 76,
        actinLength: 106,
      }),
      (h = (e, t, n) => (Number.isFinite(e) ? Math.min(Math.max(e, t), n) : t)),
      (g = (e) => ({
        contraction: h(e.contraction ?? p.defaultValue, p.min, p.max),
      })),
      (_ = (e) => {
        let t = g(e),
          n = t.contraction / p.max,
          r =
            m.relaxedLeftZLineX +
            (m.contractedLeftZLineX - m.relaxedLeftZLineX) * n,
          i = m.centerX * 2 - r,
          a = r + m.actinLength,
          o = i - m.actinLength,
          s = Math.min(a, m.centerX),
          c = Math.max(o, m.centerX);
        return {
          safeValues: t,
          contractionRatio: n,
          leftZLineX: r,
          rightZLineX: i,
          leftActinEndX: a,
          rightActinStartX: o,
          aBandLeftX: m.myosinLeftX,
          aBandRightX: m.myosinRightX,
          leftIBandWidth: m.myosinLeftX - r,
          rightIBandWidth: i - m.myosinRightX,
          hZoneLeftX: s,
          hZoneRightX: c,
          hZoneWidth: Math.max(0, o - a),
        };
      }),
      (v = (e, t) => {
        let { safeValues: n } = _(e),
          r = Math.round(n.contraction);
        return t
          ? t.formatMessage(
              {
                id: `learningBlock.sarcomereStructure.canonicalContent.localizedPercent`,
                defaultMessage: `sarcomere contraction {contraction}`,
              },
              {
                contraction: t.formatNumber(r / 100, {
                  style: `percent`,
                  maximumFractionDigits: 0,
                }),
              },
            )
          : `sarcomere contraction ${r}%`;
      }));
  }))();
}
var b, x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (o(),
      n(),
      s(),
      d(),
      y(),
      (b = i()),
      (x = ({ values: e }) => {
        "use forget";
        let t = r();
        return (0, b.jsx)(u, { children: (0, b.jsx)(c, { content: v(e, t) }) });
      }),
      (S = { width: 360, height: 250 }),
      (C = { actinTop: 112, actinBottom: 146, myosin: 129 }),
      (w = 12),
      (T = 600),
      (E = ({ x1: e, x2: t, y: n, label: r, muted: i = !1 }) => {
        let a = e + Math.max(0, t - e) / 2;
        return (0, b.jsxs)(`g`, {
          opacity: i ? 0.58 : 1,
          children: [
            (0, b.jsx)(`line`, {
              x1: e,
              y1: n,
              x2: t,
              y2: n,
              stroke: `var(--border-heavy)`,
              strokeOpacity: i ? 0.38 : 0.62,
              strokeWidth: 1.2,
              strokeLinecap: `round`,
            }),
            (0, b.jsx)(`line`, {
              x1: e,
              y1: n - 5,
              x2: e,
              y2: n + 5,
              stroke: `var(--border-heavy)`,
              strokeOpacity: i ? 0.38 : 0.62,
              strokeWidth: 1.2,
              strokeLinecap: `round`,
            }),
            (0, b.jsx)(`line`, {
              x1: t,
              y1: n - 5,
              x2: t,
              y2: n + 5,
              stroke: `var(--border-heavy)`,
              strokeOpacity: i ? 0.38 : 0.62,
              strokeWidth: 1.2,
              strokeLinecap: `round`,
            }),
            (0, b.jsx)(`text`, {
              x: a,
              y: n - 9,
              textAnchor: `middle`,
              fill: `var(--text-secondary)`,
              fontSize: w,
              fontWeight: T,
              children: r,
            }),
          ],
        });
      }),
      (D = ({ x: e }) =>
        (0, b.jsxs)(`g`, {
          children: [
            (0, b.jsx)(`line`, {
              x1: e,
              y1: 88,
              x2: e,
              y2: 170,
              stroke: `var(--text-primary)`,
              strokeOpacity: 0.76,
              strokeWidth: 3,
              strokeLinecap: `round`,
            }),
            [96, 112, 128, 144, 160].map((t, n) =>
              (0, b.jsx)(
                `line`,
                {
                  x1: e - 4,
                  y1: t,
                  x2: e + 4,
                  y2: t,
                  stroke: `var(--text-primary)`,
                  strokeOpacity: 0.5,
                  strokeWidth: 1,
                  strokeLinecap: `round`,
                },
                `z-notch-${n}`,
              ),
            ),
          ],
        })),
      (O = ({ x1: e, x2: t, y: n }) =>
        (0, b.jsxs)(`g`, {
          children: [
            (0, b.jsx)(`line`, {
              x1: e,
              y1: n,
              x2: t,
              y2: n,
              stroke: `var(--icon-accent)`,
              strokeOpacity: 0.86,
              strokeWidth: 5,
              strokeLinecap: `round`,
            }),
            Array.from({ length: 6 }, (r, i) => {
              let a = (i + 1) / 7,
                o = e + (t - e) * a;
              return (0, b.jsx)(
                `circle`,
                {
                  cx: o,
                  cy: n,
                  r: 3.25,
                  fill: `var(--bg-primary)`,
                  stroke: `var(--icon-accent)`,
                  strokeOpacity: 0.88,
                  strokeWidth: 1.5,
                },
                `actin-bead-${n}-${i}`,
              );
            }),
          ],
        })),
      (k = ({ compact: e = !1 }) =>
        (0, b.jsxs)(`g`, {
          children: [
            (0, b.jsx)(`line`, {
              x1: m.myosinLeftX,
              y1: C.myosin,
              x2: m.myosinRightX,
              y2: C.myosin,
              stroke: `var(--text-primary)`,
              strokeOpacity: 0.74,
              strokeWidth: e ? 6 : 8,
              strokeLinecap: `round`,
            }),
            e
              ? null
              : [118, 138, 158, 202, 222, 242].map((e, t) =>
                  (0, b.jsx)(
                    `line`,
                    {
                      x1: e,
                      y1: C.myosin,
                      x2: e + (e < m.centerX ? -5 : 5),
                      y2: C.myosin + (t % 2 == 0 ? -11 : 11),
                      stroke: `var(--text-primary)`,
                      strokeOpacity: 0.58,
                      strokeWidth: 2,
                      strokeLinecap: `round`,
                    },
                    `myosin-head-${t}`,
                  ),
                ),
          ],
        })),
      (A = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = _(e);
        return (0, b.jsx)(l, {
          screenReaderContent: (0, b.jsx)(t, {
            id: `learningBlock.sarcomereStructure.contractionSliderMovesZLines`,
            defaultMessage: `The contraction slider moves Z-lines inward. As contraction increases, the I bands and H zone narrow while the A band stays fixed.`,
          }),
          children: (0, b.jsx)(f, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.sarcomereStructure.contractionControlLabel`,
                  defaultMessage: `Contraction`,
                }),
                variableFormat: `text`,
                unit: `%`,
                min: p.min,
                max: p.max,
                step: p.step,
                value: o.safeValues.contraction,
                onChange: (e) => {
                  n(
                    g({ ...o.safeValues, contraction: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = _(e),
          a = t === `thumbnail`,
          o = i.hZoneWidth > 0,
          s = i.hZoneWidth === 0,
          c = s
            ? n.formatMessage({
                id: `learningBlock.sarcomereStructure.hZoneClosedState`,
                defaultMessage: `is closed`,
              })
            : n.formatMessage({
                id: `learningBlock.sarcomereStructure.hZoneOpenState`,
                defaultMessage: `is open`,
              }),
          l = n.formatMessage({
            id: `learningBlock.sarcomereStructure.aBandLabel`,
            defaultMessage: `A band`,
          }),
          u = n.formatMessage({
            id: `learningBlock.sarcomereStructure.iBandLabel`,
            defaultMessage: `I band`,
          }),
          d = s
            ? n.formatMessage({
                id: `learningBlock.sarcomereStructure.hZoneClosedLabel`,
                defaultMessage: `H zone closed`,
              })
            : n.formatMessage({
                id: `learningBlock.sarcomereStructure.hZoneLabel`,
                defaultMessage: `H zone`,
              }),
          f = n.formatMessage({
            id: `learningBlock.sarcomereStructure.zLineLabel`,
            defaultMessage: `Z-line`,
          }),
          p = n.formatMessage({
            id: `learningBlock.sarcomereStructure.actinLabel`,
            defaultMessage: `actin`,
          }),
          h = n.formatMessage({
            id: `learningBlock.sarcomereStructure.myosinLabel`,
            defaultMessage: `myosin`,
          }),
          g = n.formatMessage(
            {
              id: `learningBlock.sarcomereStructure.sarcomereDiagramWithContraction`,
              defaultMessage: `Sarcomere at {contraction, plural, one {# percent} other {# percent}} contraction. The H zone {hZoneState}, and the A band remains fixed. As contraction increases, Z-lines move inward, actin overlaps myosin more, and I bands narrow.`,
            },
            {
              contraction: Math.round(i.safeValues.contraction),
              hZoneState: c,
            },
          );
        return a
          ? (0, b.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-1`,
              children: (0, b.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 100 100`,
                role: `img`,
                "aria-label": g,
                className: `h-full max-h-none w-full max-w-none`,
                children: [
                  (0, b.jsx)(`rect`, {
                    x: 23,
                    y: 28,
                    width: 54,
                    height: 44,
                    rx: 16,
                    fill: `var(--bg-elevated-primary)`,
                    fillOpacity: 0.78,
                  }),
                  (0, b.jsx)(`line`, {
                    x1: 18,
                    y1: 24,
                    x2: 18,
                    y2: 76,
                    stroke: `var(--text-primary)`,
                    strokeOpacity: 0.76,
                    strokeWidth: 3,
                    strokeLinecap: `round`,
                  }),
                  (0, b.jsx)(`line`, {
                    x1: 82,
                    y1: 24,
                    x2: 82,
                    y2: 76,
                    stroke: `var(--text-primary)`,
                    strokeOpacity: 0.76,
                    strokeWidth: 3,
                    strokeLinecap: `round`,
                  }),
                  (0, b.jsx)(`line`, {
                    x1: 18,
                    y1: 40,
                    x2: 49,
                    y2: 40,
                    stroke: `var(--icon-accent)`,
                    strokeOpacity: 0.86,
                    strokeWidth: 4,
                    strokeLinecap: `round`,
                  }),
                  (0, b.jsx)(`line`, {
                    x1: 51,
                    y1: 60,
                    x2: 82,
                    y2: 60,
                    stroke: `var(--icon-accent)`,
                    strokeOpacity: 0.86,
                    strokeWidth: 4,
                    strokeLinecap: `round`,
                  }),
                  (0, b.jsx)(`line`, {
                    x1: 30,
                    y1: 50,
                    x2: 70,
                    y2: 50,
                    stroke: `var(--text-primary)`,
                    strokeOpacity: 0.74,
                    strokeWidth: 7,
                    strokeLinecap: `round`,
                  }),
                ],
              }),
            })
          : (0, b.jsx)(`div`, {
              className: `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center p-3`,
              children: (0, b.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${S.width} ${S.height}`,
                role: `img`,
                "aria-label": g,
                className: `max-h-[270px] max-w-[390px]`,
                children: [
                  (0, b.jsx)(`rect`, {
                    x: i.aBandLeftX,
                    y: 72,
                    width: i.aBandRightX - i.aBandLeftX,
                    height: 118,
                    rx: 18,
                    fill: `var(--bg-elevated-primary)`,
                    fillOpacity: 0.82,
                  }),
                  (0, b.jsx)(`rect`, {
                    x: i.leftZLineX,
                    y: 78,
                    width: i.leftIBandWidth,
                    height: 106,
                    rx: 12,
                    fill: `var(--icon-accent)`,
                    fillOpacity: 0.07,
                  }),
                  (0, b.jsx)(`rect`, {
                    x: i.aBandRightX,
                    y: 78,
                    width: i.rightIBandWidth,
                    height: 106,
                    rx: 12,
                    fill: `var(--icon-accent)`,
                    fillOpacity: 0.07,
                  }),
                  o
                    ? (0, b.jsx)(`rect`, {
                        x: i.hZoneLeftX,
                        y: 84,
                        width: i.hZoneRightX - i.hZoneLeftX,
                        height: 94,
                        rx: 12,
                        fill: `var(--bg-primary)`,
                        fillOpacity: 0.62,
                        stroke: `var(--border-heavy)`,
                        strokeOpacity: 0.22,
                        strokeWidth: 1,
                      })
                    : null,
                  (0, b.jsx)(E, {
                    x1: i.aBandLeftX,
                    x2: i.aBandRightX,
                    y: 46,
                    label: l,
                  }),
                  (0, b.jsx)(E, {
                    x1: i.leftZLineX,
                    x2: m.myosinLeftX,
                    y: 210,
                    label: u,
                  }),
                  (0, b.jsx)(E, {
                    x1: i.hZoneLeftX,
                    x2: i.hZoneRightX,
                    y: 210,
                    label: d,
                    muted: !o,
                  }),
                  (0, b.jsx)(`text`, {
                    x: i.leftZLineX,
                    y: 66,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: w,
                    fontWeight: T,
                    children: f,
                  }),
                  (0, b.jsx)(`text`, {
                    x: i.rightZLineX,
                    y: 66,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: w,
                    fontWeight: T,
                    children: f,
                  }),
                  (0, b.jsx)(`text`, {
                    x: i.leftZLineX + 58,
                    y: 99,
                    textAnchor: `middle`,
                    fill: `var(--icon-accent)`,
                    fontSize: w,
                    fontWeight: T,
                    children: p,
                  }),
                  (0, b.jsx)(`text`, {
                    x: m.centerX,
                    y: 156,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: w,
                    fontWeight: T,
                    children: h,
                  }),
                  (0, b.jsx)(D, { x: i.leftZLineX }),
                  (0, b.jsx)(D, { x: i.rightZLineX }),
                  (0, b.jsx)(O, {
                    x1: i.leftZLineX,
                    x2: i.leftActinEndX,
                    y: C.actinTop,
                  }),
                  (0, b.jsx)(O, {
                    x1: i.leftZLineX,
                    x2: i.leftActinEndX,
                    y: C.actinBottom,
                  }),
                  (0, b.jsx)(O, {
                    x1: i.rightActinStartX,
                    x2: i.rightZLineX,
                    y: C.actinTop,
                  }),
                  (0, b.jsx)(O, {
                    x1: i.rightActinStartX,
                    x2: i.rightZLineX,
                    y: C.actinBottom,
                  }),
                  (0, b.jsx)(k, {}),
                ],
              }),
            });
      }));
  }))();
}
M();
export {
  x as SarcomereStructureCaption,
  A as SarcomereStructureControls,
  j as SarcomereStructureVisualization,
};
//# sourceMappingURL=visualization-ba74dd9d8a77.js.map
