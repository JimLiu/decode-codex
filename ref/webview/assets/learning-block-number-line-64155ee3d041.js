import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t } from "./app-shared-122c56612a72.js";
import { i as n, r } from "./learning-block-stroke-9948196f3e51.js";
var i, a, o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      (i = t()),
      (a = {
        width: 384,
        height: 320,
        axisStartX: 32,
        axisEndX: 352,
        valueInset: 16,
        axisY: 156,
        tickHalfHeight: 4,
        tickLabelOffset: 20,
        markerLabelTopOffset: 28,
        markerLabelHeight: 96,
        markerLabelGap: 12,
        centeredMarkerLabelWidth: 96,
        markerRadius: 6,
        hopHeight: 16,
        hopBaselineOffset: 8,
      }),
      (o = `var(--text-secondary)`),
      (s = `var(--learning-block-accent)`),
      (c = ({ labelEndX: e, labelStartX: t, placement: n, x: r }) => {
        let { centeredMarkerLabelWidth: i, markerLabelGap: o } = a;
        switch (n) {
          case `before`:
            return {
              x: t,
              width: Math.max(0, r - o - t),
              justifyContent: `flex-end`,
              textAlign: `right`,
            };
          case `after`:
            return {
              x: r + o,
              width: Math.max(0, e - r - o),
              justifyContent: `flex-start`,
              textAlign: `left`,
            };
          case `center`:
            return {
              x: Math.min(e - i, Math.max(t, r - i / 2)),
              width: i,
              justifyContent: `center`,
              textAlign: `center`,
            };
        }
      }),
      (l = (e, t) => Number(e.toFixed(t))),
      (u = (e, t, n) => {
        if (
          !Number.isFinite(e) ||
          !Number.isFinite(t) ||
          t <= e ||
          !Number.isFinite(n) ||
          n <= 0
        )
          return [];
        let r = Math.min(
            12,
            Math.max(
              0,
              ...[e, t, n].map((e) => String(e).split(`.`)[1]?.length ?? 0),
            ),
          ),
          i = Math.floor((t - e) / n + 1e-9);
        return Array.from({ length: i + 1 }, (t, i) => l(e + i * n, r));
      }),
      (d = ({
        axisEndX: e,
        axisStartX: t,
        max: n,
        min: r,
        value: i,
        valueInset: a,
      }) => {
        let o = t + a,
          s = e - a;
        return n <= r ? o : l(o + ((i - r) / (n - r)) * (s - o), 6);
      }),
      (f = (e, t, n, r) => {
        let i = 1 - r;
        return {
          x: i * i * e.x + 2 * i * r * t.x + r * r * n.x,
          y: i * i * e.y + 2 * i * r * t.y + r * r * n.y,
        };
      }),
      (p = (e, t, n) => ({
        x: e.x + (t.x - e.x) * n,
        y: e.y + (t.y - e.y) * n,
      })),
      (m = ({
        color: e,
        endX: t,
        hopHeight: n,
        showArrowHead: a,
        startX: o,
        y: s,
      }) => {
        let c = { x: o, y: s },
          l = { x: t, y: s },
          u = { x: (c.x + l.x) / 2, y: s - n },
          d = 0.72,
          m = a ? f(c, u, l, d) : l,
          h = a ? p(c, u, d) : u;
        return (0, i.jsxs)(`g`, {
          "data-number-line-hop": `${c.x}-${l.x}`,
          children: [
            (0, i.jsx)(`path`, {
              d: `M ${c.x} ${c.y} Q ${h.x} ${h.y} ${m.x} ${m.y}`,
              fill: `none`,
              stroke: e,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: 2,
            }),
            a
              ? (0, i.jsx)(r, {
                  "data-number-line-hop-arrow": `true`,
                  from: m,
                  to: f(c, u, l, 0.88),
                  variant: `roundedArrowAccent`,
                  color: e,
                  strokeWidth: 2,
                  arrowHeadLength: 3,
                  arrowHeadHalfWidth: 2.5,
                })
              : null,
          ],
        });
      }),
      (h = ({
        axisEndX: e = a.axisEndX,
        axisStartX: t = a.axisStartX,
        axisY: n = a.axisY,
        formatTick: l = String,
        hopColor: f = s,
        hops: p = [],
        labelEndX: h = a.width,
        labelStartX: g = 0,
        labelStep: _ = 2,
        markers: v = [],
        max: y,
        min: b,
        showTickLabels: x = !0,
        tickStep: S = 1,
        valueInset: C = a.valueInset,
        ...w
      }) => {
        let T = u(b, y, S),
          E = (t + e) / 2,
          D = (n) =>
            d({
              axisEndX: e,
              axisStartX: t,
              max: y,
              min: b,
              value: n,
              valueInset: C,
            }),
          O = (e) => {
            if (!x || _ <= 0) return !1;
            let t = (e - b) / _;
            return Math.abs(t - Math.round(t)) < 1e-8;
          };
        return (0, i.jsxs)(`g`, {
          ...w,
          children: [
            (0, i.jsx)(r, {
              "data-number-line-axis": `left`,
              from: { x: E, y: n },
              to: { x: t, y: n },
              variant: `roundedArrowAccent`,
              color: o,
              strokeWidth: 1.5,
              opacity: 0.55,
              arrowHeadLength: 5,
              arrowHeadHalfWidth: 3,
            }),
            (0, i.jsx)(r, {
              "data-number-line-axis": `right`,
              from: { x: E, y: n },
              to: { x: e, y: n },
              variant: `roundedArrowAccent`,
              color: o,
              strokeWidth: 1.5,
              opacity: 0.55,
              arrowHeadLength: 5,
              arrowHeadHalfWidth: 3,
            }),
            T.map((e) => {
              let t = D(e);
              return (0, i.jsxs)(
                `g`,
                {
                  "data-number-line-tick": e,
                  children: [
                    (0, i.jsx)(r, {
                      from: { x: t, y: n - a.tickHalfHeight },
                      to: { x: t, y: n + a.tickHalfHeight },
                      variant: `solidNeutral`,
                      color: o,
                      strokeWidth: 1,
                      opacity: 0.55,
                    }),
                    O(e)
                      ? (0, i.jsx)(`text`, {
                          x: t,
                          y: n + a.tickLabelOffset,
                          textAnchor: `middle`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs`,
                          children: l(e),
                        })
                      : null,
                  ],
                },
                e,
              );
            }),
            p.map((e, t) =>
              (0, i.jsx)(
                m,
                {
                  startX: D(e.from),
                  endX: D(e.to),
                  y: n - a.hopBaselineOffset,
                  hopHeight: a.hopHeight,
                  color: e.color ?? f,
                  showArrowHead: t === p.length - 1,
                },
                `${e.from}-${e.to}-${t}`,
              ),
            ),
            v.map((e, t) => {
              let r = D(e.value),
                u = e.color ?? s,
                d = e.kind === `open`,
                f = e.labelPlacement ?? `center`,
                p = c({ labelEndX: h, labelStartX: g, placement: f, x: r });
              return (0, i.jsxs)(
                `g`,
                {
                  children: [
                    (0, i.jsx)(`circle`, {
                      "data-number-line-marker": e.value,
                      cx: r,
                      cy: n,
                      r: a.markerRadius,
                      fill: d ? `var(--bg-primary)` : u,
                      stroke: d ? u : `var(--bg-primary)`,
                      strokeWidth: 2,
                    }),
                    e.label
                      ? (0, i.jsx)(`foreignObject`, {
                          x: p.x,
                          y: n + a.markerLabelTopOffset,
                          width: p.width,
                          height: a.markerLabelHeight,
                          "data-number-line-label-region": f,
                          children: (0, i.jsx)(`div`, {
                            className: `flex h-full w-full items-start pt-1 text-xs [overflow-wrap:anywhere] [hyphens:auto]`,
                            style: {
                              color: e.labelColor ?? o,
                              justifyContent: p.justifyContent,
                              textAlign: p.textAlign,
                            },
                            children: (0, i.jsxs)(`div`, {
                              dir: `auto`,
                              className: `flex flex-col gap-0.5`,
                              children: [
                                (0, i.jsx)(`span`, {
                                  className: `font-semibold`,
                                  children: e.label,
                                }),
                                e.showValue
                                  ? (0, i.jsx)(`span`, {
                                      "data-number-line-marker-value": e.value,
                                      className: `font-normal`,
                                      children: l(e.value),
                                    })
                                  : null,
                              ],
                            }),
                          }),
                        })
                      : null,
                  ],
                },
                `${e.value}-${e.label ?? `marker`}-${t}`,
              );
            }),
          ],
        });
      }));
  }))();
}
export { d as i, h as n, g as r, a as t };
//# sourceMappingURL=learning-block-number-line-64155ee3d041.js.map
