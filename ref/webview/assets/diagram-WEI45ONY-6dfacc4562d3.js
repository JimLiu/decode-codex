import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, t as n } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { d as r, i } from "./chunk-ICXQ74PX-2ec87746cbe8.js";
import { n as a, r as o } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import {
  D as s,
  U as c,
  W as l,
  a as u,
  b as d,
  c as f,
  f as p,
  j as m,
  q as h,
  v as g,
  w as _,
  y as v,
} from "./chunk-WYO6CB5R-403bc397be3c.js";
import { n as y, t as b } from "./chunk-VAUOI2AC-7dddaeaa53fd.js";
import { n as x, t as S } from "./chunk-JWPE2WC7-dd581fb60828.js";
import { n as C, r as w } from "./mermaid-parser.core-c50210ff603d.js";
function T(e, t, n, r, i, a, o) {
  let s = t.length,
    c = Math.min(o.width, o.height) / 2;
  n.forEach((t, n) => {
    if (t.entries.length !== s) return;
    let l = t.entries.map((e, t) => {
      let n = (2 * Math.PI * t) / s - Math.PI / 2,
        a = E(e, r, i, c);
      return { x: a * Math.cos(n), y: a * Math.sin(n) };
    });
    a === `circle`
      ? e
          .append(`path`)
          .attr(`d`, D(l, o.curveTension))
          .attr(`class`, `radarCurve-${n}`)
      : a === `polygon` &&
        e
          .append(`polygon`)
          .attr(`points`, l.map((e) => `${e.x},${e.y}`).join(` `))
          .attr(`class`, `radarCurve-${n}`);
  });
}
function E(e, t, n, r) {
  return (r * (Math.min(Math.max(e, t), n) - t)) / (n - t);
}
function D(e, t) {
  let n = e.length,
    r = `M${e[0].x},${e[0].y}`;
  for (let i = 0; i < n; i++) {
    let a = e[(i - 1 + n) % n],
      o = e[i],
      s = e[(i + 1) % n],
      c = e[(i + 2) % n],
      l = { x: o.x + (s.x - a.x) * t, y: o.y + (s.y - a.y) * t },
      u = { x: s.x - (c.x - o.x) * t, y: s.y - (c.y - o.y) * t };
    r += ` C${l.x},${l.y} ${u.x},${u.y} ${s.x},${s.y}`;
  }
  return `${r} Z`;
}
function O(e, t, n, r) {
  if (!n) return;
  let i = ((r.width / 2 + r.marginRight) * 3) / 4,
    a = (-(r.height / 2 + r.marginTop) * 3) / 4;
  t.forEach((t, n) => {
    let r = e.append(`g`).attr(`transform`, `translate(${i}, ${a + n * 20})`);
    (r
      .append(`rect`)
      .attr(`width`, 12)
      .attr(`height`, 12)
      .attr(`class`, `radarLegendBox-${n}`),
      r
        .append(`text`)
        .attr(`x`, 16)
        .attr(`y`, 0)
        .attr(`class`, `radarLegendText`)
        .text(t.label));
  });
}
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (S(),
      b(),
      r(),
      m(),
      n(),
      o(),
      C(),
      (k = {
        showLegend: !0,
        ticks: 5,
        max: null,
        min: 0,
        graticule: `circle`,
      }),
      (A = { axes: [], curves: [], options: k }),
      (j = structuredClone(A)),
      (M = p.radar),
      (N = a(() => i({ ...M, ...d().radar }), `getConfig`)),
      (P = a(() => j.axes, `getAxes`)),
      (F = a(() => j.curves, `getCurves`)),
      (I = a(() => j.options, `getOptions`)),
      (L = a((e) => {
        j.axes = e.map((e) => ({ name: e.name, label: e.label ?? e.name }));
      }, `setAxes`)),
      (R = a((e) => {
        j.curves = e.map((e) => ({
          name: e.name,
          label: e.label ?? e.name,
          entries: z(e.entries),
        }));
      }, `setCurves`)),
      (z = a((e) => {
        if (e[0].axis == null) return e.map((e) => e.value);
        let t = P();
        if (t.length === 0)
          throw Error(
            `Axes must be populated before curves for reference entries`,
          );
        return t.map((t) => {
          let n = e.find((e) => e.axis?.$refText === t.name);
          if (n === void 0) throw Error(`Missing entry for axis ` + t.label);
          return n.value;
        });
      }, `computeCurveEntries`)),
      (B = {
        getAxes: P,
        getCurves: F,
        getOptions: I,
        setAxes: L,
        setCurves: R,
        setOptions: a((e) => {
          let t = e.reduce((e, t) => ((e[t.name] = t), e), {});
          j.options = {
            showLegend: t.showLegend?.value ?? k.showLegend,
            ticks: t.ticks?.value ?? k.ticks,
            max: t.max?.value ?? k.max,
            min: t.min?.value ?? k.min,
            graticule: t.graticule?.value ?? k.graticule,
          };
        }, `setOptions`),
        getConfig: N,
        clear: a(() => {
          (u(), (j = structuredClone(A)));
        }, `clear`),
        setAccTitle: l,
        getAccTitle: v,
        setDiagramTitle: h,
        getDiagramTitle: _,
        getAccDescription: g,
        setAccDescription: c,
      }),
      (V = a((e) => {
        x(e, B);
        let { axes: t, curves: n, options: r } = e;
        (B.setAxes(t), B.setCurves(n), B.setOptions(r));
      }, `populate`)),
      (H = {
        parse: a(async (e) => {
          let n = await w(`radar`, e);
          (t.debug(n), V(n));
        }, `parse`),
      }),
      (U = a((e, t, n, r) => {
        let i = r.db,
          a = i.getAxes(),
          o = i.getCurves(),
          s = i.getOptions(),
          c = i.getConfig(),
          l = i.getDiagramTitle(),
          u = W(y(t), c),
          d = s.max ?? Math.max(...o.map((e) => Math.max(...e.entries))),
          f = s.min,
          p = Math.min(c.width, c.height) / 2;
        (G(u, a, p, s.ticks, s.graticule),
          K(u, a, p, c),
          T(u, a, o, f, d, s.graticule, c),
          O(u, o, s.showLegend, c),
          u
            .append(`text`)
            .attr(`class`, `radarTitle`)
            .text(l)
            .attr(`x`, 0)
            .attr(`y`, -c.height / 2 - c.marginTop));
      }, `draw`)),
      (W = a((e, t) => {
        let n = t.width + t.marginLeft + t.marginRight,
          r = t.height + t.marginTop + t.marginBottom,
          i = { x: t.marginLeft + t.width / 2, y: t.marginTop + t.height / 2 };
        return (
          f(e, r, n, t.useMaxWidth ?? !0),
          e.attr(`viewBox`, `0 0 ${n} ${r}`).attr(`overflow`, `visible`),
          e.append(`g`).attr(`transform`, `translate(${i.x}, ${i.y})`)
        );
      }, `drawFrame`)),
      (G = a((e, t, n, r, i) => {
        if (i === `circle`)
          for (let t = 0; t < r; t++) {
            let i = (n * (t + 1)) / r;
            e.append(`circle`).attr(`r`, i).attr(`class`, `radarGraticule`);
          }
        else if (i === `polygon`) {
          let i = t.length;
          for (let a = 0; a < r; a++) {
            let o = (n * (a + 1)) / r,
              s = t
                .map((e, t) => {
                  let n = (2 * t * Math.PI) / i - Math.PI / 2;
                  return `${o * Math.cos(n)},${o * Math.sin(n)}`;
                })
                .join(` `);
            e.append(`polygon`)
              .attr(`points`, s)
              .attr(`class`, `radarGraticule`);
          }
        }
      }, `drawGraticule`)),
      (K = a((e, t, n, r) => {
        let i = t.length;
        for (let a = 0; a < i; a++) {
          let o = t[a].label,
            s = (2 * a * Math.PI) / i - Math.PI / 2,
            c = Math.cos(s),
            l = Math.sin(s);
          e.append(`line`)
            .attr(`x1`, 0)
            .attr(`y1`, 0)
            .attr(`x2`, n * r.axisScaleFactor * c)
            .attr(`y2`, n * r.axisScaleFactor * l)
            .attr(`class`, `radarAxisLine`);
          let u = c > 0.01 ? `start` : c < -0.01 ? `end` : `middle`,
            d = l > 0.01 ? `hanging` : l < -0.01 ? `auto` : `central`;
          e.append(`text`)
            .text(o)
            .attr(`x`, n * r.axisLabelFactor * c + 4 * c)
            .attr(`y`, n * r.axisLabelFactor * l + 4 * l)
            .attr(`text-anchor`, u)
            .attr(`dominant-baseline`, d)
            .attr(`class`, `radarAxisLabel`);
        }
      }, `drawAxes`)),
      a(T, `drawCurves`),
      a(E, `relativeRadius`),
      a(D, `closedRoundCurve`),
      a(O, `drawLegend`),
      (q = { draw: U }),
      (J = a((e, t) => {
        let n = ``;
        for (let r = 0; r < e.THEME_COLOR_LIMIT; r++) {
          let i = e[`cScale${r}`];
          n += `
		.radarCurve-${r} {
			color: ${i};
			fill: ${i};
			fill-opacity: ${t.curveOpacity};
			stroke: ${i};
			stroke-width: ${t.curveStrokeWidth};
		}
		.radarLegendBox-${r} {
			fill: ${i};
			fill-opacity: ${t.curveOpacity};
			stroke: ${i};
		}
		`;
        }
        return n;
      }, `genIndexStyles`)),
      (Y = a((e) => {
        let t = s(),
          n = d(),
          r = i(t, n.themeVariables);
        return { themeVariables: r, radarOptions: i(r.radar, e) };
      }, `buildRadarStyleOptions`)),
      (X = {
        parser: H,
        db: B,
        renderer: q,
        styles: a(({ radar: e } = {}) => {
          let { themeVariables: t, radarOptions: n } = Y(e);
          return `
	.radarTitle {
		font-size: ${t.fontSize};
		color: ${t.titleColor};
		dominant-baseline: hanging;
		text-anchor: middle;
	}
	.radarAxisLine {
		stroke: ${n.axisColor};
		stroke-width: ${n.axisStrokeWidth};
	}
	.radarAxisLabel {
		font-size: ${n.axisLabelFontSize}px;
		color: ${n.axisColor};
	}
	.radarGraticule {
		fill: ${n.graticuleColor};
		fill-opacity: ${n.graticuleOpacity};
		stroke: ${n.graticuleColor};
		stroke-width: ${n.graticuleStrokeWidth};
	}
	.radarLegendText {
		text-anchor: start;
		font-size: ${n.legendFontSize}px;
		dominant-baseline: hanging;
	}
	${J(t, n)}
	`;
        }, `styles`),
      }));
  }))();
}
Z();
export { X as diagram };
//# sourceMappingURL=diagram-WEI45ONY-6dfacc4562d3.js.map
