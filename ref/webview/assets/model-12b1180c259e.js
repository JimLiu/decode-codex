import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `CHI_SQUARE_INDEPENDENCE`),
      (n = `chi-square-independence-v1`),
      (r = {
        observedTopLeft: {
          kind: `integer`,
          defaultValue: 54,
          min: 20,
          max: 60,
        },
        observedTopRight: {
          kind: `integer`,
          defaultValue: 26,
          min: 20,
          max: 60,
        },
        observedBottomLeft: {
          kind: `integer`,
          defaultValue: 30,
          min: 20,
          max: 60,
        },
        observedBottomRight: {
          kind: `integer`,
          defaultValue: 30,
          min: 20,
          max: 60,
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      (o = {
        observedTopLeft: i.parameters.observedTopLeft,
        observedTopRight: i.parameters.observedTopRight,
        observedBottomLeft: i.parameters.observedBottomLeft,
        observedBottomRight: i.parameters.observedBottomRight,
      }),
      (s = (e, t, n) => Math.min(Math.max(e, t), n)),
      (c = (e, t) => {
        let n = o[e];
        return Math.round(
          s(Number.isFinite(t) ? t : n.defaultValue, n.min, n.max),
        );
      }),
      (l = (e) => {
        let t = e.observedTopLeft + e.observedTopRight,
          n = e.observedBottomLeft + e.observedBottomRight,
          r = e.observedTopLeft + e.observedBottomLeft,
          i = t + n,
          a = (t * r) / i,
          o = Math.max(0, r - n),
          s = Math.min(t, r);
        return [
          Math.min(e.observedTopLeft, Math.max(o, Math.floor(a - 14))),
          Math.max(e.observedTopLeft, Math.min(s, Math.ceil(a + 14))),
        ];
      }),
      (u = (e) => {
        let t = 1 / (1 + 0.3275911 * e);
        return (
          ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t -
            0.284496736) *
            t +
            0.254829592) *
          t *
          Math.exp(-(e * e))
        );
      }),
      (d = (e) => s(u(Math.sqrt(Math.max(0, e) / 2)), 0, 1)),
      (f = (e) => {
        let t = c(`observedTopLeft`, e.observedTopLeft),
          n = {
            observedTopLeft: t,
            observedTopRight: c(`observedTopRight`, e.observedTopRight),
            observedBottomLeft: c(`observedBottomLeft`, e.observedBottomLeft),
            observedBottomRight: c(
              `observedBottomRight`,
              e.observedBottomRight,
            ),
          },
          [r, i] = l(n),
          a = Math.round(
            s(
              Number.isFinite(e.associationShift) ? e.associationShift : 0,
              r - t,
              i - t,
            ),
          );
        return { ...n, associationShift: a };
      }),
      (p = (e) => {
        let t = f(e),
          n = [
            t.observedTopLeft + t.observedTopRight,
            t.observedBottomLeft + t.observedBottomRight,
          ],
          r = [
            t.observedTopLeft + t.observedBottomLeft,
            t.observedTopRight + t.observedBottomRight,
          ],
          i = n[0] + n[1],
          a = [
            (n[0] * r[0]) / i,
            (n[0] * r[1]) / i,
            (n[1] * r[0]) / i,
            (n[1] * r[1]) / i,
          ],
          o = [
            t.observedTopLeft + t.associationShift,
            t.observedTopRight - t.associationShift,
            t.observedBottomLeft - t.associationShift,
            t.observedBottomRight + t.associationShift,
          ],
          s = (e) => ({
            observed: o[e],
            expected: a[e],
            contribution: (o[e] - a[e]) ** 2 / a[e],
          }),
          c = [s(0), s(1), s(2), s(3)],
          u = c.reduce((e, t) => e + t.contribution, 0),
          p = d(u),
          m = a[0],
          [h, g] = l(t),
          _ = a.reduce((e, t) => e + 1 / t, 0),
          v = Math.max((h - m) ** 2 * _, (g - m) ** 2 * _);
        return {
          cells: c,
          rowTotals: n,
          columnTotals: r,
          grandTotal: i,
          statistic: u,
          pValue: p,
          rejectsIndependence: p <= 0.05,
          topLeftObserved: o[0],
          minimumTopLeft: h,
          maximumTopLeft: g,
          maximumStatistic: v,
        };
      }),
      (m = {
        observedTopLeft: i.parameters.observedTopLeft.defaultValue,
        observedTopRight: i.parameters.observedTopRight.defaultValue,
        observedBottomLeft: i.parameters.observedBottomLeft.defaultValue,
        observedBottomRight: i.parameters.observedBottomRight.defaultValue,
        associationShift: 0,
      }));
  }))();
}
export { a, f as i, p as n, i as o, h as r, m as t };
//# sourceMappingURL=model-12b1180c259e.js.map
