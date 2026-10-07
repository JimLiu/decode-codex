import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { r as t } from "./ordinal-654830f58ee1.js";
import { t as n } from "./src-f675cd36b3cb.js";
import { n as r, o as i, t as a } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { t as o } from "./defaultLocale-1a6eeada7f42.js";
import { l as s, n as c } from "./treemap-4d58692b5de2.js";
import { d as l, i as u } from "./chunk-ICXQ74PX-2ec87746cbe8.js";
import { n as d, r as f } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import {
  D as p,
  U as m,
  W as h,
  a as g,
  b as _,
  c as v,
  f as y,
  j as b,
  q as x,
  v as S,
  w as C,
  y as w,
} from "./chunk-WYO6CB5R-403bc397be3c.js";
import { n as T, t as E } from "./chunk-VAUOI2AC-7dddaeaa53fd.js";
import { n as D, t as O } from "./chunk-JWPE2WC7-dd581fb60828.js";
import { n as k, r as A } from "./mermaid-parser.core-c50210ff603d.js";
import { n as j, t as M } from "./chunk-VR4S4FIN-34143c589935.js";
import { a as N, n as P, r as F } from "./chunk-C7G6YPKG-7a25e25c572e.js";
function I(e) {
  if (!e.length) return [];
  let t = [],
    n = [];
  return (
    e.forEach((e) => {
      let r = { name: e.name, children: e.type === `Leaf` ? void 0 : [] };
      for (
        r.classSelector = e?.classSelector,
          e?.cssCompiledStyles && (r.cssCompiledStyles = e.cssCompiledStyles),
          e.type === `Leaf` && e.value !== void 0 && (r.value = e.value);
        n.length > 0 && n[n.length - 1].level >= e.level;

      )
        n.pop();
      if (n.length === 0) t.push(r);
      else {
        let e = n[n.length - 1].node;
        e.children ? e.children.push(r) : (e.children = [r]);
      }
      e.type !== `Leaf` && n.push({ node: r, level: e.level });
    }),
    t
  );
}
var L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (O(),
      E(),
      M(),
      P(),
      l(),
      b(),
      a(),
      f(),
      k(),
      n(),
      (L = class {
        constructor() {
          ((this.nodes = []),
            (this.levels = new Map()),
            (this.outerNodes = []),
            (this.classes = new Map()),
            (this.setAccTitle = h),
            (this.getAccTitle = w),
            (this.setDiagramTitle = x),
            (this.getDiagramTitle = C),
            (this.getAccDescription = S),
            (this.setAccDescription = m));
        }
        static {
          d(this, `TreeMapDB`);
        }
        getNodes() {
          return this.nodes;
        }
        getConfig() {
          let e = y,
            t = _();
          return u({ ...e.treemap, ...(t.treemap ?? {}) });
        }
        addNode(e, t) {
          (this.nodes.push(e),
            this.levels.set(e, t),
            t === 0 && (this.outerNodes.push(e), (this.root ??= e)));
        }
        getRoot() {
          return { name: ``, children: this.outerNodes };
        }
        addClass(e, t) {
          let n = this.classes.get(e) ?? { id: e, styles: [], textStyles: [] },
            r = t
              .replace(/\\,/g, `§§§`)
              .replace(/,/g, `;`)
              .replace(/§§§/g, `,`)
              .split(`;`);
          (r &&
            r.forEach((e) => {
              (F(e) &&
                (n?.textStyles ? n.textStyles.push(e) : (n.textStyles = [e])),
                n?.styles ? n.styles.push(e) : (n.styles = [e]));
            }),
            this.classes.set(e, n));
        }
        getClasses() {
          return this.classes;
        }
        getStylesForClass(e) {
          return this.classes.get(e)?.styles ?? [];
        }
        clear() {
          (g(),
            (this.nodes = []),
            (this.levels = new Map()),
            (this.outerNodes = []),
            (this.classes = new Map()),
            (this.root = void 0));
        }
      }),
      d(I, `buildHierarchy`),
      (R = d((e, t) => {
        D(e, t);
        let n = [];
        for (let n of e.TreemapRows ?? [])
          n.$type === `ClassDefStatement` &&
            t.addClass(n.className ?? ``, n.styleText ?? ``);
        for (let r of e.TreemapRows ?? []) {
          let e = r.item;
          if (!e) continue;
          let i = r.indent ? parseInt(r.indent) : 0,
            a = z(e),
            o = e.classSelector ? t.getStylesForClass(e.classSelector) : [],
            s = o.length > 0 ? o : void 0,
            c = {
              level: i,
              name: a,
              type: e.$type,
              value: e.value,
              classSelector: e.classSelector,
              cssCompiledStyles: s,
            };
          n.push(c);
        }
        let r = I(n),
          i = d((e, n) => {
            for (let r of e)
              (t.addNode(r, n),
                r.children && r.children.length > 0 && i(r.children, n + 1));
          }, `addNodesRecursively`);
        i(r, 0);
      }, `populate`)),
      (z = d((e) => (e.name ? String(e.name) : ``), `getItemName`)),
      (B = {
        parser: { yy: void 0 },
        parse: d(async (e) => {
          try {
            let t = await A(`treemap`, e);
            r.debug(`Treemap AST:`, t);
            let n = B.parser?.yy;
            if (!(n instanceof L))
              throw Error(
                `parser.parser?.yy was not a TreemapDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.`,
              );
            R(t, n);
          } catch (e) {
            throw (r.error(`Error parsing treemap:`, e), e);
          }
        }, `parse`),
      }),
      (V = 10),
      (H = 10),
      (U = 25),
      (W = {
        draw: d((e, n, a, l) => {
          let u = l.db,
            f = u.getConfig(),
            p = f.padding ?? V,
            m = u.getDiagramTitle(),
            h = u.getRoot(),
            { themeVariables: g } = _();
          if (!h) return;
          let y = m ? 30 : 0,
            b = T(n),
            x = f.nodeWidth ? f.nodeWidth * H : 960,
            S = f.nodeHeight ? f.nodeHeight * H : 500,
            C = x,
            w = S + y;
          (b.attr(`viewBox`, `0 0 ${C} ${w}`), v(b, w, C, f.useMaxWidth));
          let E;
          try {
            let e = f.valueFormat || `,`;
            if (e === `$0,0`) E = d((e) => `$` + o(`,`)(e), `valueFormat`);
            else if (e.startsWith(`$`) && e.includes(`,`)) {
              let t = /\.\d+/.exec(e),
                n = t ? t[0] : ``;
              E = d((e) => `$` + o(`,` + n)(e), `valueFormat`);
            } else if (e.startsWith(`$`)) {
              let t = e.substring(1);
              E = d((e) => `$` + o(t || ``)(e), `valueFormat`);
            } else E = o(e);
          } catch (e) {
            (r.error(`Error creating format function:`, e), (E = o(`,`)));
          }
          let D = t().range([
              `transparent`,
              g.cScale0,
              g.cScale1,
              g.cScale2,
              g.cScale3,
              g.cScale4,
              g.cScale5,
              g.cScale6,
              g.cScale7,
              g.cScale8,
              g.cScale9,
              g.cScale10,
              g.cScale11,
            ]),
            O = t().range([
              `transparent`,
              g.cScalePeer0,
              g.cScalePeer1,
              g.cScalePeer2,
              g.cScalePeer3,
              g.cScalePeer4,
              g.cScalePeer5,
              g.cScalePeer6,
              g.cScalePeer7,
              g.cScalePeer8,
              g.cScalePeer9,
              g.cScalePeer10,
              g.cScalePeer11,
            ]),
            k = t().range([
              g.cScaleLabel0,
              g.cScaleLabel1,
              g.cScaleLabel2,
              g.cScaleLabel3,
              g.cScaleLabel4,
              g.cScaleLabel5,
              g.cScaleLabel6,
              g.cScaleLabel7,
              g.cScaleLabel8,
              g.cScaleLabel9,
              g.cScaleLabel10,
              g.cScaleLabel11,
            ]);
          m &&
            b
              .append(`text`)
              .attr(`x`, C / 2)
              .attr(`y`, y / 2)
              .attr(`class`, `treemapTitle`)
              .attr(`text-anchor`, `middle`)
              .attr(`dominant-baseline`, `middle`)
              .text(m);
          let A = b
              .append(`g`)
              .attr(`transform`, `translate(0, ${y})`)
              .attr(`class`, `treemapContainer`),
            M = s(h)
              .sum((e) => e.value ?? 0)
              .sort((e, t) => (t.value ?? 0) - (e.value ?? 0)),
            P = c()
              .size([x, S])
              .paddingTop((e) =>
                e.children && e.children.length > 0 ? U + H : 0,
              )
              .paddingInner(p)
              .paddingLeft((e) => (e.children && e.children.length > 0 ? H : 0))
              .paddingRight((e) =>
                e.children && e.children.length > 0 ? H : 0,
              )
              .paddingBottom((e) =>
                e.children && e.children.length > 0 ? H : 0,
              )
              .round(!0)(M),
            F = P.descendants().filter(
              (e) => e.children && e.children.length > 0,
            ),
            I = A.selectAll(`.treemapSection`)
              .data(F)
              .enter()
              .append(`g`)
              .attr(`class`, `treemapSection`)
              .attr(`transform`, (e) => `translate(${e.x0},${e.y0})`);
          (I.append(`rect`)
            .attr(`width`, (e) => e.x1 - e.x0)
            .attr(`height`, U)
            .attr(`class`, `treemapSectionHeader`)
            .attr(`fill`, `none`)
            .attr(`fill-opacity`, 0.6)
            .attr(`stroke-width`, 0.6)
            .attr(`style`, (e) => (e.depth === 0 ? `display: none;` : ``)),
            I.append(`clipPath`)
              .attr(`id`, (e, t) => `clip-section-${n}-${t}`)
              .append(`rect`)
              .attr(`width`, (e) => Math.max(0, e.x1 - e.x0 - 12))
              .attr(`height`, U),
            I.append(`rect`)
              .attr(`width`, (e) => e.x1 - e.x0)
              .attr(`height`, (e) => e.y1 - e.y0)
              .attr(`class`, (e, t) => `treemapSection section${t}`)
              .attr(`fill`, (e) => D(e.data.name))
              .attr(`fill-opacity`, 0.6)
              .attr(`stroke`, (e) => O(e.data.name))
              .attr(`stroke-width`, 2)
              .attr(`stroke-opacity`, 0.4)
              .attr(`style`, (e) => {
                if (e.depth === 0) return `display: none;`;
                let t = N({ cssCompiledStyles: e.data.cssCompiledStyles });
                return t.nodeStyles + `;` + t.borderStyles.join(`;`);
              }),
            I.append(`text`)
              .attr(`class`, `treemapSectionLabel`)
              .attr(`x`, 6)
              .attr(`y`, U / 2)
              .attr(`dominant-baseline`, `middle`)
              .text((e) => (e.depth === 0 ? `` : e.data.name))
              .attr(`font-weight`, `bold`)
              .attr(`clip-path`, (e, t) => `url(#clip-section-${n}-${t})`)
              .attr(`style`, (e) =>
                e.depth === 0
                  ? `display: none;`
                  : `dominant-baseline: middle; font-size: 12px; fill:` +
                    k(e.data.name) +
                    `; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;` +
                    N({
                      cssCompiledStyles: e.data.cssCompiledStyles,
                    }).labelStyles.replace(`color:`, `fill:`),
              )
              .each(function (e) {
                if (e.depth === 0) return;
                let t = i(this),
                  n = e.data.name;
                t.text(n);
                let r = e.x1 - e.x0,
                  a;
                a =
                  f.showValues !== !1 && e.value
                    ? r - 10 - 30 - 10 - 6
                    : r - 6 - 6;
                let o = Math.max(15, a),
                  s = t.node();
                if (s.getComputedTextLength() > o) {
                  let e = n;
                  for (; e.length > 0; ) {
                    if (((e = n.substring(0, e.length - 1)), e.length === 0)) {
                      (t.text(`...`),
                        s.getComputedTextLength() > o && t.text(``));
                      break;
                    }
                    if ((t.text(e + `...`), s.getComputedTextLength() <= o))
                      break;
                  }
                }
              }),
            f.showValues !== !1 &&
              I.append(`text`)
                .attr(`class`, `treemapSectionValue`)
                .attr(`x`, (e) => e.x1 - e.x0 - 10)
                .attr(`y`, U / 2)
                .attr(`text-anchor`, `end`)
                .attr(`dominant-baseline`, `middle`)
                .text((e) => (e.value ? E(e.value) : ``))
                .attr(`font-style`, `italic`)
                .attr(`style`, (e) =>
                  e.depth === 0
                    ? `display: none;`
                    : `text-anchor: end; dominant-baseline: middle; font-size: 10px; fill:` +
                      k(e.data.name) +
                      `; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;` +
                      N({
                        cssCompiledStyles: e.data.cssCompiledStyles,
                      }).labelStyles.replace(`color:`, `fill:`),
                ));
          let L = P.leaves(),
            R = L.length > 20,
            z = R ? 16 : 38,
            B = R ? 14 : 28,
            W = R ? 4 : 8,
            G = R ? 4 : 6,
            K = R ? 2 : 4,
            q = R ? 8 : 10,
            J = R ? 1 : 2,
            Y = A.selectAll(`.treemapLeafGroup`)
              .data(L)
              .enter()
              .append(`g`)
              .attr(
                `class`,
                (e, t) =>
                  `treemapNode treemapLeafGroup leaf${t}${e.data.classSelector ? ` ${e.data.classSelector}` : ``}x`,
              )
              .attr(`transform`, (e) => `translate(${e.x0},${e.y0})`);
          (Y.append(`rect`)
            .attr(`width`, (e) => e.x1 - e.x0)
            .attr(`height`, (e) => e.y1 - e.y0)
            .attr(`class`, `treemapLeaf`)
            .attr(`fill`, (e) =>
              e.parent ? D(e.parent.data.name) : D(e.data.name),
            )
            .attr(
              `style`,
              (e) =>
                N({ cssCompiledStyles: e.data.cssCompiledStyles }).nodeStyles,
            )
            .attr(`fill-opacity`, 0.3)
            .attr(`stroke`, (e) =>
              e.parent ? D(e.parent.data.name) : D(e.data.name),
            )
            .attr(`stroke-width`, 3),
            Y.append(`clipPath`)
              .attr(`id`, (e, t) => `clip-${n}-${t}`)
              .append(`rect`)
              .attr(`width`, (e) => Math.max(0, e.x1 - e.x0 - 4))
              .attr(`height`, (e) => Math.max(0, e.y1 - e.y0 - 4)),
            Y.append(`text`)
              .attr(`class`, `treemapLabel`)
              .attr(`x`, (e) => (e.x1 - e.x0) / 2)
              .attr(`y`, (e) => (e.y1 - e.y0) / 2)
              .attr(
                `style`,
                (e) =>
                  `text-anchor: middle; dominant-baseline: middle; font-size: ${z}px;fill:` +
                  k(e.data.name) +
                  `;` +
                  N({
                    cssCompiledStyles: e.data.cssCompiledStyles,
                  }).labelStyles.replace(`color:`, `fill:`),
              )
              .attr(`clip-path`, (e, t) => `url(#clip-${n}-${t})`)
              .text((e) => e.data.name)
              .each(function (e) {
                let t = i(this),
                  n = e.x1 - e.x0,
                  r = e.y1 - e.y0,
                  a = t.node(),
                  o = n - 2 * K,
                  s = r - 2 * K;
                if (o < q || s < q) {
                  t.style(`display`, `none`);
                  return;
                }
                let c = parseInt(t.style(`font-size`), 10),
                  l = 0.6;
                for (; a.getComputedTextLength() > o && c > W; )
                  (c--, t.style(`font-size`, `${c}px`));
                let u = Math.max(G, Math.min(B, Math.round(c * l))),
                  d = c + J + u;
                for (
                  ;
                  d > s &&
                  c > W &&
                  (c--,
                  (u = Math.max(G, Math.min(B, Math.round(c * l)))),
                  !(u < G && c === W));

                )
                  (t.style(`font-size`, `${c}px`), (d = c + J + u));
                (t.style(`font-size`, `${c}px`),
                  R
                    ? (c < W || s < W) && t.style(`display`, `none`)
                    : (a.getComputedTextLength() > o || c < W || s < c) &&
                      t.style(`display`, `none`));
              }),
            f.showValues !== !1 &&
              Y.append(`text`)
                .attr(`class`, `treemapValue`)
                .attr(`x`, (e) => (e.x1 - e.x0) / 2)
                .attr(`y`, function (e) {
                  return (e.y1 - e.y0) / 2;
                })
                .attr(
                  `style`,
                  (e) =>
                    `text-anchor: middle; dominant-baseline: hanging; font-size: ${B}px;fill:` +
                    k(e.data.name) +
                    `;` +
                    N({
                      cssCompiledStyles: e.data.cssCompiledStyles,
                    }).labelStyles.replace(`color:`, `fill:`),
                )
                .attr(`clip-path`, (e, t) => `url(#clip-${n}-${t})`)
                .text((e) => (e.value ? E(e.value) : ``))
                .each(function (e) {
                  let t = i(this),
                    n = this.parentNode;
                  if (!n) {
                    t.style(`display`, `none`);
                    return;
                  }
                  let r = i(n).select(`.treemapLabel`);
                  if (r.empty() || r.style(`display`) === `none`) {
                    t.style(`display`, `none`);
                    return;
                  }
                  let a = parseFloat(r.style(`font-size`)),
                    o = Math.max(G, Math.min(B, Math.round(a * 0.6)));
                  t.style(`font-size`, `${o}px`);
                  let s = (e.y1 - e.y0) / 2 + a / 2 + J;
                  t.attr(`y`, s);
                  let c = e.x1 - e.x0,
                    l = e.y1 - e.y0 - 4,
                    u = c - 2 * K;
                  t.node().getComputedTextLength() > u || s + o > l || o < G
                    ? t.style(`display`, `none`)
                    : t.style(`display`, null);
                }));
          let X = f.diagramPadding ?? 8;
          j(b, X, `flowchart`, f?.useMaxWidth || !1);
        }, `draw`),
        getClasses: d(function (e, t) {
          return t.db.getClasses();
        }, `getClasses`),
      }),
      (G = {
        sectionStrokeColor: `black`,
        sectionStrokeWidth: `1`,
        sectionFillColor: `#efefef`,
        leafStrokeColor: `black`,
        leafStrokeWidth: `1`,
        leafFillColor: `#efefef`,
        labelFontSize: `12px`,
        valueFontSize: `10px`,
        titleFontSize: `14px`,
      }),
      (K = {
        parser: B,
        get db() {
          return new L();
        },
        renderer: W,
        styles: d(({ treemap: e } = {}) => {
          let t = p(),
            n = _(),
            r = u(t, n.themeVariables),
            i = u(G, e),
            a = i.titleColor ?? r.titleColor,
            o = i.labelColor ?? r.textColor,
            s = i.valueColor ?? r.textColor;
          return `
  .treemapNode.section {
    stroke: ${i.sectionStrokeColor};
    stroke-width: ${i.sectionStrokeWidth};
    fill: ${i.sectionFillColor};
  }
  .treemapNode.leaf {
    stroke: ${i.leafStrokeColor};
    stroke-width: ${i.leafStrokeWidth};
    fill: ${i.leafFillColor};
  }
  .treemapLabel {
    fill: ${o};
    font-size: ${i.labelFontSize};
  }
  .treemapValue {
    fill: ${s};
    font-size: ${i.valueFontSize};
  }
  .treemapTitle {
    fill: ${a};
    font-size: ${i.titleFontSize};
  }
  `;
        }, `getStyles`),
      }));
  }))();
}
q();
export { K as diagram };
//# sourceMappingURL=diagram-G47NLZAW-2214e7a24722.js.map
